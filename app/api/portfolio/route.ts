import { NextResponse } from "next/server";
import { getPipeline } from "@/lib/db/mock-db";

export async function GET() {
  const pipeline = getPipeline();
  const won = pipeline.filter((p) => p.stage === "won");
  const lost = pipeline.filter((p) => p.stage === "lost");

  return NextResponse.json({
    total_acquired: won.length,
    total_spend: won.reduce((acc, p) => acc + (p.outcome_price || 0), 0),
    estimated_portfolio_value: won.reduce(
      (acc, p) => acc + (p.outcome_price || 0) * 1.15,
      0
    ),
    avg_yield: 6.5,
    win_rate:
      won.length + lost.length > 0
        ? ((won.length / (won.length + lost.length)) * 100).toFixed(1)
        : 0,
    monthly_spend: [],
  });
}
