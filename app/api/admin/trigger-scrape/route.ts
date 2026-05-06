import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const auctionHouse = body.auction_house || "all";

  return NextResponse.json({
    message: `Scrape triggered for: ${auctionHouse}`,
    job_id: `job-${Date.now()}`,
    status: "queued",
  });
}
