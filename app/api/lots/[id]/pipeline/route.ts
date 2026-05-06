import { NextRequest, NextResponse } from "next/server";
import { addToPipeline, updatePipelineStage } from "@/lib/db/mock-db";
import type { PipelineStage } from "@/types";

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await request.json();
  const stage: PipelineStage = body.stage || "watching";

  const entry = addToPipeline(params.id, stage);
  return NextResponse.json(entry);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await request.json();
  const stage: PipelineStage = body.stage;

  const entry = updatePipelineStage(params.id, stage);
  if (!entry) {
    return NextResponse.json(
      { error: "Pipeline entry not found" },
      { status: 404 }
    );
  }
  return NextResponse.json(entry);
}
