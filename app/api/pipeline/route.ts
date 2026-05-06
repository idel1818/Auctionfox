import { NextResponse } from "next/server";
import { getPipeline } from "@/lib/db/mock-db";

export async function GET() {
  const pipeline = getPipeline();
  return NextResponse.json(pipeline);
}
