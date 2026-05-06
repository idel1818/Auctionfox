import { NextRequest, NextResponse } from "next/server";
import { getLots } from "@/lib/db/mock-db";
import type { LotFilters, RiskLevel, PropertyType, Tenure, FloodRisk } from "@/types";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const filters: LotFilters = {};

  const keyword = searchParams.get("keyword");
  if (keyword) filters.keyword = keyword;

  const regions = searchParams.get("regions");
  if (regions) filters.regions = regions.split(",");

  const propertyTypes = searchParams.get("property_types");
  if (propertyTypes)
    filters.property_types = propertyTypes.split(",") as PropertyType[];

  const tenureTypes = searchParams.get("tenure_types");
  if (tenureTypes) filters.tenure_types = tenureTypes.split(",") as Tenure[];

  const minPrice = searchParams.get("min_price");
  if (minPrice) filters.min_price = Number(minPrice);

  const maxPrice = searchParams.get("max_price");
  if (maxPrice) filters.max_price = Number(maxPrice);

  const minDealScore = searchParams.get("min_deal_score");
  if (minDealScore) filters.min_deal_score = Number(minDealScore);

  const maxRiskLevel = searchParams.get("max_risk_level");
  if (maxRiskLevel) filters.max_risk_level = maxRiskLevel as RiskLevel;

  const floodRisk = searchParams.get("flood_risk");
  if (floodRisk) filters.flood_risk = floodRisk.split(",") as FloodRisk[];

  const epcRating = searchParams.get("epc_rating");
  if (epcRating) filters.epc_rating = epcRating.split(",");

  const auctionDateFrom = searchParams.get("auction_date_from");
  if (auctionDateFrom) filters.auction_date_from = auctionDateFrom;

  const auctionDateTo = searchParams.get("auction_date_to");
  if (auctionDateTo) filters.auction_date_to = auctionDateTo;

  const sortBy = searchParams.get("sort_by");
  if (sortBy) filters.sort_by = sortBy as LotFilters["sort_by"];

  const page = searchParams.get("page");
  if (page) filters.page = Number(page);

  const perPage = searchParams.get("per_page");
  if (perPage) filters.per_page = Number(perPage);

  const result = getLots(filters);

  return NextResponse.json(result);
}
