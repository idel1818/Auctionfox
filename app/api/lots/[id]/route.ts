import { NextRequest, NextResponse } from "next/server";
import { getLotById } from "@/lib/db/mock-db";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const lot = getLotById(params.id);

  if (!lot) {
    return NextResponse.json({ error: "Lot not found" }, { status: 404 });
  }

  return NextResponse.json(lot);
}
