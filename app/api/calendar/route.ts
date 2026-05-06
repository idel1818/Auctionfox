import { NextResponse } from "next/server";
import { getCalendarEvents } from "@/lib/db/mock-db";

export async function GET() {
  const events = getCalendarEvents();
  return NextResponse.json(events);
}
