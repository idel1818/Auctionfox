import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    scrapers: [
      {
        name: "Allsop",
        status: "healthy",
        last_run: new Date().toISOString(),
        lots_scraped: 120,
        next_run: new Date(Date.now() + 6 * 3600000).toISOString(),
      },
      {
        name: "iamsold",
        status: "healthy",
        last_run: new Date().toISOString(),
        lots_scraped: 85,
        next_run: new Date(Date.now() + 6 * 3600000).toISOString(),
      },
      {
        name: "SDL Property Auctions",
        status: "healthy",
        last_run: new Date().toISOString(),
        lots_scraped: 95,
        next_run: new Date(Date.now() + 6 * 3600000).toISOString(),
      },
    ],
  });
}
