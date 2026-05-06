import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();

  return NextResponse.json({
    id: `outreach-${Date.now()}`,
    lot_id: body.lot_id,
    template: body.template,
    recipient: body.recipient,
    status: "sent",
    sent_at: new Date().toISOString(),
  });
}
