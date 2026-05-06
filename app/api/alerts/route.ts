import { NextRequest, NextResponse } from "next/server";

const mockAlerts = [
  {
    id: "alert-1",
    user_id: "user-001",
    name: "South London flats <£300k yield >6%",
    regions: ["London"],
    property_types: ["residential"],
    tenure_types: [],
    min_price: null,
    max_price: 300000,
    min_yield: 6,
    max_yield: null,
    max_risk_level: null,
    keywords: [],
    is_active: true,
    last_triggered_at: null,
  },
];

export async function GET() {
  return NextResponse.json(mockAlerts);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const alert = {
    id: `alert-${Date.now()}`,
    user_id: "user-001",
    ...body,
    is_active: true,
    last_triggered_at: null,
  };
  return NextResponse.json(alert, { status: 201 });
}
