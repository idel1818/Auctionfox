-- Auction Fox v1.0 - Initial Database Schema

-- Enums
CREATE TYPE property_type AS ENUM ('residential', 'commercial', 'land', 'mixed', 'other');
CREATE TYPE tenure_type AS ENUM ('freehold', 'leasehold', 'share_of_freehold', 'unknown');
CREATE TYPE legal_pack_status AS ENUM ('pending', 'requested', 'received', 'parsed');
CREATE TYPE flood_risk_level AS ENUM ('low', 'medium', 'high', 'very_high', 'unknown');
CREATE TYPE risk_level AS ENUM ('low', 'medium', 'high', 'critical');
CREATE TYPE pipeline_stage AS ENUM ('watching', 'researching', 'legal_review', 'bidding', 'won', 'lost', 'passed');
CREATE TYPE outreach_method AS ENUM ('email', 'form', 'phone');
CREATE TYPE outreach_status AS ENUM ('pending', 'sent', 'received', 'failed');
CREATE TYPE comparable_source AS ENUM ('land_registry', 'rightmove_est', 'zoopla_est');
CREATE TYPE plan_tier AS ENUM ('starter', 'pro', 'firm');

-- Auction Houses
CREATE TABLE auction_houses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  base_url TEXT NOT NULL,
  scraper_config JSONB DEFAULT '{}',
  last_scraped_at TIMESTAMPTZ,
  total_lots_scraped INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Lots
CREATE TABLE lots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auction_house_id UUID REFERENCES auction_houses(id) ON DELETE CASCADE,
  lot_number TEXT NOT NULL,
  title TEXT NOT NULL,
  address TEXT NOT NULL,
  postcode TEXT,
  region TEXT,
  property_type property_type DEFAULT 'other',
  tenure tenure_type DEFAULT 'unknown',
  guide_price_low NUMERIC(12,2),
  guide_price_high NUMERIC(12,2),
  reserve_estimate NUMERIC(12,2),
  bedrooms INTEGER,
  bathrooms INTEGER,
  sqft INTEGER,
  sqm INTEGER,
  epc_rating TEXT,
  epc_expiry DATE,
  auction_date DATE NOT NULL,
  auction_house_name TEXT,
  auction_url TEXT,
  lot_url TEXT,
  legal_pack_url TEXT,
  legal_pack_status legal_pack_status DEFAULT 'pending',
  images JSONB DEFAULT '[]',
  description TEXT,
  raw_html TEXT,
  flood_risk flood_risk_level DEFAULT 'unknown',
  planning_flags JSONB,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(auction_house_id, lot_number)
);

-- Lot AI Analysis
CREATE TABLE lot_ai_analysis (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lot_id UUID UNIQUE REFERENCES lots(id) ON DELETE CASCADE,
  deal_score INTEGER CHECK (deal_score >= 0 AND deal_score <= 100),
  yield_estimate NUMERIC(5,2),
  gdv_estimate NUMERIC(12,2),
  risk_level risk_level DEFAULT 'medium',
  risk_flags JSONB DEFAULT '[]',
  legal_summary TEXT,
  title_issues JSONB DEFAULT '[]',
  covenant_flags JSONB,
  lease_years_remaining INTEGER,
  comparable_avg_price NUMERIC(12,2),
  comparable_avg_yield NUMERIC(5,2),
  recommendation TEXT,
  raw_claude_response TEXT,
  model_version TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Comparables
CREATE TABLE comparables (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lot_id UUID REFERENCES lots(id) ON DELETE CASCADE,
  address TEXT NOT NULL,
  postcode TEXT,
  sold_price NUMERIC(12,2) NOT NULL,
  sold_date DATE,
  property_type property_type,
  sqft INTEGER,
  price_per_sqft NUMERIC(8,2),
  source comparable_source DEFAULT 'land_registry',
  distance_miles NUMERIC(4,2),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- User Alerts
CREATE TABLE user_alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  name TEXT NOT NULL,
  regions TEXT[] DEFAULT '{}',
  property_types TEXT[] DEFAULT '{}',
  tenure_types TEXT[] DEFAULT '{}',
  min_price NUMERIC(12,2),
  max_price NUMERIC(12,2),
  min_yield NUMERIC(5,2),
  max_yield NUMERIC(5,2),
  max_risk_level risk_level,
  keywords TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  last_triggered_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- User Pipeline
CREATE TABLE user_pipeline (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  lot_id UUID REFERENCES lots(id) ON DELETE CASCADE,
  stage pipeline_stage DEFAULT 'watching',
  notes TEXT,
  max_bid NUMERIC(12,2),
  bid_submitted BOOLEAN DEFAULT false,
  outcome_price NUMERIC(12,2),
  outcome_date DATE,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, lot_id)
);

-- Legal Pack Requests
CREATE TABLE legal_pack_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lot_id UUID REFERENCES lots(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL,
  requested_at TIMESTAMPTZ DEFAULT now(),
  method outreach_method DEFAULT 'email',
  status outreach_status DEFAULT 'pending',
  response_received_at TIMESTAMPTZ,
  email_thread_id TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Organisations
CREATE TABLE organisations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clerk_org_id TEXT UNIQUE,
  name TEXT NOT NULL,
  plan_tier plan_tier DEFAULT 'starter',
  seat_count INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Indexes
CREATE INDEX idx_lots_auction_date ON lots(auction_date);
CREATE INDEX idx_lots_region ON lots(region);
CREATE INDEX idx_lots_property_type ON lots(property_type);
CREATE INDEX idx_lots_guide_price ON lots(guide_price_low, guide_price_high);
CREATE INDEX idx_lots_is_active ON lots(is_active);
CREATE INDEX idx_lots_postcode ON lots(postcode);
CREATE INDEX idx_lot_ai_deal_score ON lot_ai_analysis(deal_score);
CREATE INDEX idx_lot_ai_risk_level ON lot_ai_analysis(risk_level);
CREATE INDEX idx_comparables_lot_id ON comparables(lot_id);
CREATE INDEX idx_user_alerts_user_id ON user_alerts(user_id);
CREATE INDEX idx_user_pipeline_user_id ON user_pipeline(user_id);
CREATE INDEX idx_user_pipeline_lot_id ON user_pipeline(lot_id);
CREATE INDEX idx_legal_pack_requests_lot_id ON legal_pack_requests(lot_id);

-- Full text search
ALTER TABLE lots ADD COLUMN fts tsvector
  GENERATED ALWAYS AS (
    to_tsvector('english', coalesce(title, '') || ' ' || coalesce(address, '') || ' ' || coalesce(description, '') || ' ' || coalesce(postcode, ''))
  ) STORED;
CREATE INDEX idx_lots_fts ON lots USING gin(fts);

-- Updated at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_lots_updated_at BEFORE UPDATE ON lots FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_lot_ai_updated_at BEFORE UPDATE ON lot_ai_analysis FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_user_alerts_updated_at BEFORE UPDATE ON user_alerts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_user_pipeline_updated_at BEFORE UPDATE ON user_pipeline FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_organisations_updated_at BEFORE UPDATE ON organisations FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
