import type {
  Lot,
  LotAiAnalysis,
  LotWithAnalysis,
  LotFilters,
  Comparable,
  UserPipeline,
  PipelineStage,
} from "@/types";
import { generateMockLots } from "./seed-data";

interface MockDatabase {
  lots: (Lot & { lot_ai_analysis?: LotAiAnalysis; comparables?: Comparable[] })[];
  pipeline: UserPipeline[];
}

let db: MockDatabase | null = null;

function getDb(): MockDatabase {
  if (db) return db;

  const { lots, analyses, comparables } = generateMockLots();

  const lotsWithIds = lots.map((lot, i) => ({
    ...lot,
    id: `lot-${String(i + 1).padStart(3, "0")}`,
  }));

  const analysesWithIds = analyses.map((analysis, i) => ({
    ...analysis,
    id: `analysis-${String(i + 1).padStart(3, "0")}`,
    lot_id: `lot-${String(i + 1).padStart(3, "0")}`,
  }));

  const comparablesWithIds: Comparable[] = [];
  let compIdx = 0;
  let lotCompIdx = 0;
  for (const comp of comparables) {
    comparablesWithIds.push({
      ...comp,
      id: `comp-${String(compIdx + 1).padStart(4, "0")}`,
      lot_id: `lot-${String(lotCompIdx + 1).padStart(3, "0")}`,
    });
    compIdx++;
    if (compIdx % 3 === 0) lotCompIdx++;
    if (lotCompIdx >= 50) lotCompIdx = 0;
  }

  db = {
    lots: lotsWithIds.map((lot) => ({
      ...lot,
      lot_ai_analysis: analysesWithIds.find((a) => a.lot_id === lot.id),
      comparables: comparablesWithIds.filter((c) => c.lot_id === lot.id),
    })),
    pipeline: [],
  };

  return db;
}

export function getLots(filters: LotFilters = {}): {
  lots: LotWithAnalysis[];
  total: number;
} {
  const database = getDb();
  let filtered = [...database.lots];

  if (filters.keyword) {
    const kw = filters.keyword.toLowerCase();
    filtered = filtered.filter(
      (l) =>
        l.title.toLowerCase().includes(kw) ||
        l.address.toLowerCase().includes(kw) ||
        l.description.toLowerCase().includes(kw) ||
        l.postcode.toLowerCase().includes(kw)
    );
  }

  if (filters.regions && filters.regions.length > 0) {
    filtered = filtered.filter((l) => filters.regions!.includes(l.region));
  }

  if (filters.property_types && filters.property_types.length > 0) {
    filtered = filtered.filter((l) =>
      filters.property_types!.includes(l.property_type)
    );
  }

  if (filters.tenure_types && filters.tenure_types.length > 0) {
    filtered = filtered.filter((l) =>
      filters.tenure_types!.includes(l.tenure)
    );
  }

  if (filters.min_price !== undefined) {
    filtered = filtered.filter((l) => l.guide_price_low >= filters.min_price!);
  }

  if (filters.max_price !== undefined) {
    filtered = filtered.filter(
      (l) => l.guide_price_high <= filters.max_price!
    );
  }

  if (filters.min_deal_score !== undefined) {
    filtered = filtered.filter(
      (l) =>
        l.lot_ai_analysis &&
        l.lot_ai_analysis.deal_score >= filters.min_deal_score!
    );
  }

  if (filters.max_risk_level) {
    const riskOrder = { low: 1, medium: 2, high: 3, critical: 4 };
    const maxRisk = riskOrder[filters.max_risk_level];
    filtered = filtered.filter(
      (l) =>
        l.lot_ai_analysis &&
        riskOrder[l.lot_ai_analysis.risk_level] <= maxRisk
    );
  }

  if (filters.flood_risk && filters.flood_risk.length > 0) {
    filtered = filtered.filter((l) =>
      filters.flood_risk!.includes(l.flood_risk)
    );
  }

  if (filters.epc_rating && filters.epc_rating.length > 0) {
    filtered = filtered.filter(
      (l) => l.epc_rating && filters.epc_rating!.includes(l.epc_rating)
    );
  }

  if (filters.auction_date_from) {
    filtered = filtered.filter(
      (l) => l.auction_date >= filters.auction_date_from!
    );
  }

  if (filters.auction_date_to) {
    filtered = filtered.filter(
      (l) => l.auction_date <= filters.auction_date_to!
    );
  }

  const sortBy = filters.sort_by || "deal_score";
  filtered.sort((a, b) => {
    switch (sortBy) {
      case "deal_score":
        return (
          (b.lot_ai_analysis?.deal_score ?? 0) -
          (a.lot_ai_analysis?.deal_score ?? 0)
        );
      case "price_asc":
        return a.guide_price_low - b.guide_price_low;
      case "price_desc":
        return b.guide_price_low - a.guide_price_low;
      case "auction_date":
        return (
          new Date(a.auction_date).getTime() -
          new Date(b.auction_date).getTime()
        );
      case "newest":
        return (
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
      default:
        return 0;
    }
  });

  const total = filtered.length;
  const page = filters.page || 1;
  const perPage = filters.per_page || 12;
  const start = (page - 1) * perPage;
  const paged = filtered.slice(start, start + perPage);

  return { lots: paged, total };
}

export function getLotById(id: string): LotWithAnalysis | null {
  const database = getDb();
  return database.lots.find((l) => l.id === id) || null;
}

export function getPipeline(): UserPipeline[] {
  const database = getDb();
  return database.pipeline.map((p) => ({
    ...p,
    lot: database.lots.find((l) => l.id === p.lot_id),
    lot_ai_analysis: database.lots.find((l) => l.id === p.lot_id)
      ?.lot_ai_analysis,
  }));
}

export function addToPipeline(
  lotId: string,
  stage: PipelineStage = "watching"
): UserPipeline {
  const database = getDb();
  const existing = database.pipeline.find((p) => p.lot_id === lotId);
  if (existing) {
    existing.stage = stage;
    existing.updated_at = new Date().toISOString();
    return existing;
  }

  const entry: UserPipeline = {
    id: `pipe-${Date.now()}`,
    user_id: "user-001",
    lot_id: lotId,
    stage,
    notes: null,
    max_bid: null,
    bid_submitted: false,
    outcome_price: null,
    outcome_date: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  database.pipeline.push(entry);
  return entry;
}

export function updatePipelineStage(
  lotId: string,
  stage: PipelineStage
): UserPipeline | null {
  const database = getDb();
  const entry = database.pipeline.find((p) => p.lot_id === lotId);
  if (!entry) return null;
  entry.stage = stage;
  entry.updated_at = new Date().toISOString();
  return entry;
}

export function getCalendarEvents(): {
  date: string;
  auction_house: string;
  lot_count: number;
  lots: LotWithAnalysis[];
}[] {
  const database = getDb();
  const grouped: Record<string, { house: string; lots: LotWithAnalysis[] }> = {};

  for (const lot of database.lots) {
    const key = `${lot.auction_date}-${lot.auction_house_name}`;
    if (!grouped[key]) {
      grouped[key] = { house: lot.auction_house_name, lots: [] };
    }
    grouped[key].lots.push(lot);
  }

  return Object.entries(grouped).map(([key, val]) => ({
    date: key.split("-").slice(0, 3).join("-"),
    auction_house: val.house,
    lot_count: val.lots.length,
    lots: val.lots,
  }));
}
