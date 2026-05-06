/**
 * Claude AI Integration for Auction Fox
 *
 * Uses Anthropic's Claude API for:
 * - Deal scoring (0-100)
 * - Risk flag identification
 * - Legal pack summarisation
 * - Yield and GDV estimation
 * - Deal recommendations
 *
 * All calls use structured JSON output prompting.
 * Hard timeout: 30 seconds.
 */

export interface ClaudeAnalysisInput {
  lot: {
    title: string;
    address: string;
    postcode: string;
    property_type: string;
    tenure: string;
    guide_price_low: number;
    guide_price_high: number;
    bedrooms: number | null;
    bathrooms: number | null;
    sqft: number | null;
    epc_rating: string | null;
    flood_risk: string;
    description: string;
  };
  comparables: {
    address: string;
    sold_price: number;
    sold_date: string;
    sqft: number | null;
  }[];
  legal_pack_text?: string;
}

export interface ClaudeAnalysisOutput {
  deal_score: number;
  risk_level: "low" | "medium" | "high" | "critical";
  risk_flags: {
    type: string;
    severity: "low" | "medium" | "high" | "critical";
    description: string;
  }[];
  yield_estimate: number | null;
  gdv_estimate: number | null;
  legal_summary: string | null;
  title_issues: {
    type: string;
    description: string;
    severity: "low" | "medium" | "high" | "critical";
  }[];
  covenant_flags: Record<string, unknown> | null;
  lease_years_remaining: number | null;
  recommendation: string;
}

const SYSTEM_PROMPT = `You are an expert UK property auction analyst. Analyse the provided auction lot data and return a structured JSON assessment.

Your analysis must:
1. Assign a deal_score from 0-100 based on value, risk, and opportunity
2. Identify risk_flags: short lease (<80 years), restrictive covenants, missing searches, title defects, flying freeholds, unknown tenure, Japanese knotweed, cladding issues, section 20 notices
3. Estimate gross yield if it's a rental property
4. Estimate GDV if it's a development opportunity
5. If legal pack text is provided, summarise it in plain English (max 300 words)
6. Provide a one-paragraph recommendation

Return ONLY valid JSON matching the specified schema. No markdown.`;

/**
 * Analyse a lot using Claude API.
 *
 * In production:
 * - Uses ANTHROPIC_API_KEY from environment
 * - 30 second timeout
 * - Graceful fallback on timeout/error
 */
export async function analyseLot(
  input: ClaudeAnalysisInput
): Promise<ClaudeAnalysisOutput | null> {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    console.warn("[Claude] No API key configured, skipping analysis");
    return null;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    const userPrompt = buildPrompt(input);

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 2000,
        system: SYSTEM_PROMPT,
        messages: [{ role: "user", content: userPrompt }],
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!response.ok) {
      console.error("[Claude] API error:", response.status);
      return null;
    }

    const data = await response.json();
    const text = data.content?.[0]?.text;
    if (!text) return null;

    return JSON.parse(text) as ClaudeAnalysisOutput;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      console.error("[Claude] Request timed out (30s limit)");
    } else {
      console.error("[Claude] Analysis failed:", error);
    }
    return null;
  }
}

function buildPrompt(input: ClaudeAnalysisInput): string {
  let prompt = `Analyse this UK auction lot:\n\n`;
  prompt += `Title: ${input.lot.title}\n`;
  prompt += `Address: ${input.lot.address}, ${input.lot.postcode}\n`;
  prompt += `Type: ${input.lot.property_type} | Tenure: ${input.lot.tenure}\n`;
  prompt += `Guide Price: £${input.lot.guide_price_low.toLocaleString()}`;
  if (input.lot.guide_price_high !== input.lot.guide_price_low) {
    prompt += ` - £${input.lot.guide_price_high.toLocaleString()}`;
  }
  prompt += `\n`;

  if (input.lot.bedrooms) prompt += `Bedrooms: ${input.lot.bedrooms}\n`;
  if (input.lot.sqft) prompt += `Size: ${input.lot.sqft} sqft\n`;
  if (input.lot.epc_rating) prompt += `EPC: ${input.lot.epc_rating}\n`;
  prompt += `Flood Risk: ${input.lot.flood_risk}\n`;
  prompt += `\nDescription: ${input.lot.description}\n`;

  if (input.comparables.length > 0) {
    prompt += `\nComparable Sales:\n`;
    for (const comp of input.comparables) {
      prompt += `- ${comp.address}: £${comp.sold_price.toLocaleString()} (${comp.sold_date})`;
      if (comp.sqft) prompt += ` [${comp.sqft} sqft]`;
      prompt += `\n`;
    }
  }

  if (input.legal_pack_text) {
    prompt += `\nLegal Pack Extract (first 15,000 chars):\n${input.legal_pack_text.slice(0, 15000)}\n`;
  }

  prompt += `\nReturn your analysis as JSON.`;
  return prompt;
}
