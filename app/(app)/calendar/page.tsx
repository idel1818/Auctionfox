"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Loader2,
  MapPin,
} from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import type { LotWithAnalysis } from "@/types";

interface CalendarEvent {
  date: string;
  auction_house: string;
  lot_count: number;
  lots: LotWithAnalysis[];
}

export default function CalendarPage() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);

  useEffect(() => {
    async function fetchEvents() {
      try {
        const res = await fetch("/api/calendar");
        const data = await res.json();
        setEvents(data);
      } catch (err) {
        console.error("Failed to fetch calendar events:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, []);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startPad = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;

  const days: (number | null)[] = [];
  for (let i = 0; i < startPad; i++) days.push(null);
  for (let d = 1; d <= lastDay.getDate(); d++) days.push(d);

  const getEventsForDay = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return events.filter((e) => e.date === dateStr);
  };

  const prevMonth = () =>
    setCurrentMonth(new Date(year, month - 1, 1));
  const nextMonth = () =>
    setCurrentMonth(new Date(year, month + 1, 1));

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-fox-amber" />
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-6 max-w-[1200px] mx-auto">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold">Auction Calendar</h1>
        <p className="text-sm text-fox-text-secondary mt-1">
          Upcoming auction dates across the UK
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={prevMonth}
                  className="p-2 rounded-lg hover:bg-fox-bg-secondary text-fox-text-secondary"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <h2 className="font-display font-semibold">
                  {currentMonth.toLocaleDateString("en-GB", {
                    month: "long",
                    year: "numeric",
                  })}
                </h2>
                <button
                  onClick={nextMonth}
                  className="p-2 rounded-lg hover:bg-fox-bg-secondary text-fox-text-secondary"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-px">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                  (day) => (
                    <div
                      key={day}
                      className="text-center text-[10px] font-medium text-fox-text-muted py-2"
                    >
                      {day}
                    </div>
                  )
                )}
                {days.map((day, i) => {
                  const dayEvents = day ? getEventsForDay(day) : [];
                  const isToday =
                    day === new Date().getDate() &&
                    month === new Date().getMonth() &&
                    year === new Date().getFullYear();

                  return (
                    <div
                      key={i}
                      onClick={() =>
                        dayEvents.length > 0 &&
                        setSelectedEvent(dayEvents[0])
                      }
                      className={cn(
                        "min-h-[80px] p-1.5 border border-fox-border/30 rounded-md",
                        day ? "cursor-pointer hover:bg-fox-bg-secondary/50" : "",
                        isToday && "bg-fox-amber/5 border-fox-amber/30"
                      )}
                    >
                      {day && (
                        <>
                          <span
                            className={cn(
                              "text-xs",
                              isToday
                                ? "text-fox-amber font-bold"
                                : "text-fox-text-secondary"
                            )}
                          >
                            {day}
                          </span>
                          {dayEvents.map((evt, j) => (
                            <div
                              key={j}
                              className="mt-1 px-1 py-0.5 rounded text-[9px] font-medium bg-fox-amber/15 text-fox-amber truncate"
                            >
                              {evt.auction_house} ({evt.lot_count})
                            </div>
                          ))}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Event Detail Panel */}
        <div>
          {selectedEvent ? (
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <CalendarDays className="h-4 w-4 text-fox-amber" />
                  <h3 className="font-display font-semibold text-sm">
                    {selectedEvent.auction_house}
                  </h3>
                </div>
                <p className="text-xs text-fox-text-secondary mb-3">
                  {new Date(selectedEvent.date).toLocaleDateString("en-GB", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                  {" · "}
                  {selectedEvent.lot_count} lots
                </p>

                <div className="space-y-2 max-h-[500px] overflow-y-auto">
                  {selectedEvent.lots.map((lot) => (
                    <Link key={lot.id} href={`/lots/${lot.id}`}>
                      <div className="p-2.5 rounded-lg border border-fox-border hover:border-fox-amber/30 hover:shadow-fox-card-hover transition-all">
                        <p className="text-xs font-medium text-fox-text-primary line-clamp-1">
                          {lot.title}
                        </p>
                        <p className="text-[10px] text-fox-text-muted flex items-center gap-1 mt-0.5">
                          <MapPin className="h-2.5 w-2.5" />
                          {lot.postcode}
                        </p>
                        <p className="font-mono text-sm font-bold text-fox-amber mt-1">
                          {formatPrice(lot.guide_price_low)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <CalendarDays className="h-10 w-10 text-fox-text-muted mx-auto mb-3" />
                <p className="text-sm text-fox-text-secondary">
                  Click on an auction date to see lots
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
