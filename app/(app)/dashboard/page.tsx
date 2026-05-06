"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { LotCard } from "@/components/lots/lot-card";
import { LotFiltersPanel } from "@/components/lots/lot-filters";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LayoutGrid, List, Loader2, TrendingUp, Clock, AlertTriangle, Home } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LotFilters, LotWithAnalysis } from "@/types";

export default function DashboardPage() {
  const [lots, setLots] = useState<LotWithAnalysis[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<LotFilters>({
    sort_by: "deal_score",
    page: 1,
    per_page: 12,
  });
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const isLoadingMore = useRef(false);

  const fetchLots = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            if (value.length > 0) params.set(key, value.join(","));
          } else {
            params.set(key, String(value));
          }
        }
      });
      const res = await fetch(`/api/lots?${params.toString()}`);
      const data = await res.json();
      if (isLoadingMore.current) {
        setLots((prev) => [...prev, ...data.lots]);
        isLoadingMore.current = false;
      } else {
        setLots(data.lots);
      }
      setTotal(data.total);
    } catch (err) {
      console.error("Failed to fetch lots:", err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchLots();
  }, [fetchLots]);

  const handleFilterChange = useCallback((newFilters: LotFilters) => {
    isLoadingMore.current = false;
    setFilters(newFilters);
  }, []);

  const handleAddToPipeline = async (lotId: string) => {
    try {
      await fetch(`/api/lots/${lotId}/pipeline`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stage: "watching" }),
      });
    } catch (err) {
      console.error("Failed to add to pipeline:", err);
    }
  };

  const loadMore = () => {
    isLoadingMore.current = true;
    setFilters((f) => ({ ...f, page: (f.page || 1) + 1 }));
  };

  const stats = [
    {
      label: "Active Lots",
      value: total,
      icon: Home,
      color: "text-fox-amber",
    },
    {
      label: "Avg Deal Score",
      value: lots.length > 0
        ? Math.round(
            lots.reduce(
              (acc, l) => acc + (l.lot_ai_analysis?.deal_score ?? 0),
              0
            ) / lots.length
          )
        : 0,
      icon: TrendingUp,
      color: "text-fox-green",
    },
    {
      label: "Auctions This Week",
      value: lots.filter((l) => {
        const d = new Date(l.auction_date);
        const now = new Date();
        const weekEnd = new Date(now.getTime() + 7 * 86400000);
        return d >= now && d <= weekEnd;
      }).length,
      icon: Clock,
      color: "text-fox-blue",
    },
    {
      label: "High Risk",
      value: lots.filter(
        (l) =>
          l.lot_ai_analysis?.risk_level === "high" ||
          l.lot_ai_analysis?.risk_level === "critical"
      ).length,
      icon: AlertTriangle,
      color: "text-fox-red",
    },
  ];

  return (
    <div className="p-4 lg:p-6 max-w-[1600px] mx-auto">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold">Lot Discovery</h1>
        <p className="text-sm text-fox-text-secondary mt-1">
          {total} active auction lots across the UK
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="flex items-center gap-3 p-3 rounded-xl border border-fox-border bg-fox-bg-card shadow-fox-card"
            >
              <div className={cn("p-2 rounded-lg bg-fox-bg-secondary", stat.color)}>
                <Icon className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono text-lg font-bold text-fox-text-primary">
                  {stat.value}
                </p>
                <p className="text-[10px] text-fox-text-secondary uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-3 mb-4">
        {/* Mobile filter toggle */}
        <div className="lg:hidden">
          <LotFiltersPanel
            filters={filters}
            onChange={handleFilterChange}
            isOpen={filtersOpen}
            onToggle={() => setFiltersOpen(!filtersOpen)}
            mobileOnly
          />
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <Select
            value={filters.sort_by || "deal_score"}
            onValueChange={(v) =>
              handleFilterChange({
                ...filters,
                sort_by: v as LotFilters["sort_by"],
                page: 1,
              })
            }
          >
            <SelectTrigger className="w-40 h-9 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="deal_score">Deal Score</SelectItem>
              <SelectItem value="price_asc">Price: Low → High</SelectItem>
              <SelectItem value="price_desc">Price: High → Low</SelectItem>
              <SelectItem value="auction_date">Auction Date</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex rounded-lg border border-fox-border overflow-hidden">
            <button
              onClick={() => setViewMode("grid")}
              className={cn(
                "p-2 transition-colors",
                viewMode === "grid"
                  ? "bg-fox-amber/10 text-fox-amber"
                  : "text-fox-text-muted hover:text-fox-text-secondary"
              )}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={cn(
                "p-2 transition-colors",
                viewMode === "list"
                  ? "bg-fox-amber/10 text-fox-amber"
                  : "text-fox-text-muted hover:text-fox-text-secondary"
              )}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Desktop filter sidebar */}
        <div className="hidden lg:block">
          <LotFiltersPanel
            filters={filters}
            onChange={handleFilterChange}
            isOpen={true}
            onToggle={() => {}}
          />
        </div>

        <div className="flex-1 min-w-0">
          {loading && lots.length === 0 ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-fox-amber" />
            </div>
          ) : lots.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <p className="font-display text-lg text-fox-text-secondary">
                No lots match your filters
              </p>
              <p className="text-sm text-fox-text-muted mt-1">
                Try adjusting your criteria
              </p>
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {lots.map((lot) => (
                <LotCard
                  key={lot.id}
                  lot={lot}
                  onAddToPipeline={handleAddToPipeline}
                  variant="grid"
                />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {lots.map((lot) => (
                <LotCard
                  key={lot.id}
                  lot={lot}
                  onAddToPipeline={handleAddToPipeline}
                  variant="list"
                />
              ))}
            </div>
          )}

          {lots.length < total && (
            <div className="flex justify-center mt-8">
              <Button
                variant="secondary"
                onClick={loadMore}
                disabled={loading}
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : null}
                Load More ({total - lots.length} remaining)
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
