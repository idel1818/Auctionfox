export type PropertyType =
  | "residential"
  | "commercial"
  | "land"
  | "mixed"
  | "other";
export type Tenure =
  | "freehold"
  | "leasehold"
  | "share_of_freehold"
  | "unknown";
export type LegalPackStatus = "pending" | "requested" | "received" | "parsed";
export type FloodRisk = "low" | "medium" | "high" | "very_high" | "unknown";
export type RiskLevel = "low" | "medium" | "high" | "critical";
export type PipelineStage =
  | "watching"
  | "researching"
  | "legal_review"
  | "bidding"
  | "won"
  | "lost"
  | "passed";
export type OutreachMethod = "email" | "form" | "phone";
export type OutreachStatus = "pending" | "sent" | "received" | "failed";
export type ComparableSource =
  | "land_registry"
  | "rightmove_est"
  | "zoopla_est";
export type PlanTier = "starter" | "pro" | "firm";

export interface Lot {
  id: string;
  auction_house_id: string;
  lot_number: string;
  title: string;
  address: string;
  postcode: string;
  region: string;
  property_type: PropertyType;
  tenure: Tenure;
  guide_price_low: number;
  guide_price_high: number;
  reserve_estimate: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  sqft: number | null;
  sqm: number | null;
  epc_rating: string | null;
  epc_expiry: string | null;
  auction_date: string;
  auction_house_name: string;
  auction_url: string;
  lot_url: string;
  legal_pack_url: string | null;
  legal_pack_status: LegalPackStatus;
  images: string[];
  description: string;
  raw_html: string | null;
  flood_risk: FloodRisk;
  planning_flags: Record<string, unknown> | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface LotAiAnalysis {
  id: string;
  lot_id: string;
  deal_score: number;
  yield_estimate: number | null;
  gdv_estimate: number | null;
  risk_level: RiskLevel;
  risk_flags: RiskFlag[];
  legal_summary: string | null;
  title_issues: TitleIssue[];
  covenant_flags: Record<string, unknown> | null;
  lease_years_remaining: number | null;
  comparable_avg_price: number | null;
  comparable_avg_yield: number | null;
  recommendation: string | null;
  raw_claude_response: string | null;
  model_version: string;
  created_at: string;
  updated_at: string;
}

export interface RiskFlag {
  type: string;
  severity: RiskLevel;
  description: string;
}

export interface TitleIssue {
  type: string;
  description: string;
  severity: RiskLevel;
}

export interface AuctionHouse {
  id: string;
  name: string;
  slug: string;
  base_url: string;
  scraper_config: Record<string, unknown>;
  last_scraped_at: string | null;
  total_lots_scraped: number;
  is_active: boolean;
}

export interface Comparable {
  id: string;
  lot_id: string;
  address: string;
  postcode: string;
  sold_price: number;
  sold_date: string;
  property_type: PropertyType;
  sqft: number | null;
  price_per_sqft: number | null;
  source: ComparableSource;
  distance_miles: number;
  created_at: string;
}

export interface UserAlert {
  id: string;
  user_id: string;
  name: string;
  regions: string[];
  property_types: PropertyType[];
  tenure_types: Tenure[];
  min_price: number | null;
  max_price: number | null;
  min_yield: number | null;
  max_yield: number | null;
  max_risk_level: RiskLevel | null;
  keywords: string[];
  is_active: boolean;
  last_triggered_at: string | null;
}

export interface UserPipeline {
  id: string;
  user_id: string;
  lot_id: string;
  stage: PipelineStage;
  notes: string | null;
  max_bid: number | null;
  bid_submitted: boolean;
  outcome_price: number | null;
  outcome_date: string | null;
  created_at: string;
  updated_at: string;
  lot?: Lot;
  lot_ai_analysis?: LotAiAnalysis;
}

export interface LotWithAnalysis extends Lot {
  lot_ai_analysis?: LotAiAnalysis;
  comparables?: Comparable[];
}

export interface LotFilters {
  regions?: string[];
  property_types?: PropertyType[];
  tenure_types?: Tenure[];
  min_price?: number;
  max_price?: number;
  min_deal_score?: number;
  max_risk_level?: RiskLevel;
  flood_risk?: FloodRisk[];
  epc_rating?: string[];
  auction_date_from?: string;
  auction_date_to?: string;
  keyword?: string;
  sort_by?: "deal_score" | "price_asc" | "price_desc" | "auction_date" | "newest";
  page?: number;
  per_page?: number;
}
