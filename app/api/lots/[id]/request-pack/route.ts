import { NextRequest, NextResponse } from "next/server";

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return NextResponse.json({
    id: `lpr-${Date.now()}`,
    lot_id: params.id,
    user_id: "user-001",
    requested_at: new Date().toISOString(),
    method: "email",
    status: "pending",
    notes: "Legal pack request submitted. You'll be notified when received.",
  });
}
