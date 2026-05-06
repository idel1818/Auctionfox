"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Eye,
  Search,
  FileText,
  Gavel,
  Trophy,
  XCircle,
  SkipForward,
  Loader2,
  Calendar,
} from "lucide-react";
import {
  cn,
  formatPrice,
  getDaysUntil,
  getScoreBgColor,
} from "@/lib/utils";
import type { UserPipeline, PipelineStage } from "@/types";

const stages: {
  value: PipelineStage;
  label: string;
  icon: React.ElementType;
  color: string;
}[] = [
  { value: "watching", label: "Watching", icon: Eye, color: "text-fox-blue" },
  { value: "researching", label: "Researching", icon: Search, color: "text-fox-amber" },
  { value: "legal_review", label: "Legal Review", icon: FileText, color: "text-fox-amber-muted" },
  { value: "bidding", label: "Bidding", icon: Gavel, color: "text-fox-green" },
  { value: "won", label: "Won", icon: Trophy, color: "text-fox-green" },
  { value: "lost", label: "Lost", icon: XCircle, color: "text-fox-red" },
  { value: "passed", label: "Passed", icon: SkipForward, color: "text-fox-text-muted" },
];

export default function PipelinePage() {
  const [pipeline, setPipeline] = useState<UserPipeline[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPipeline() {
      try {
        const res = await fetch("/api/pipeline");
        const data = await res.json();
        setPipeline(data);
      } catch (err) {
        console.error("Failed to fetch pipeline:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchPipeline();
  }, []);

  const getStageItems = (stage: PipelineStage) =>
    pipeline.filter((p) => p.stage === stage);

  const totalTracked = pipeline.length;
  const totalPotentialSpend = pipeline.reduce(
    (acc, p) => acc + (p.max_bid || p.lot?.guide_price_low || 0),
    0
  );
  const avgDealScore =
    pipeline.length > 0
      ? Math.round(
          pipeline.reduce(
            (acc, p) => acc + (p.lot_ai_analysis?.deal_score ?? 0),
            0
          ) / pipeline.length
        )
      : 0;
  const wonCount = getStageItems("won").length;
  const concludedCount =
    wonCount + getStageItems("lost").length + getStageItems("passed").length;
  const winRate =
    concludedCount > 0
      ? ((wonCount / concludedCount) * 100).toFixed(0)
      : "—";

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-fox-amber" />
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-6 max-w-[1600px] mx-auto">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold">Deal Pipeline</h1>
        <p className="text-sm text-fox-text-secondary mt-1">
          Track your auction lot progress
        </p>
      </div>

      {/* Pipeline Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div className="p-3 rounded-xl border border-fox-border bg-fox-bg-card">
          <p className="font-mono text-lg font-bold">{totalTracked}</p>
          <p className="text-[10px] text-fox-text-muted uppercase tracking-wider">
            Lots Tracked
          </p>
        </div>
        <div className="p-3 rounded-xl border border-fox-border bg-fox-bg-card">
          <p className="font-mono text-lg font-bold text-fox-amber">
            {formatPrice(totalPotentialSpend)}
          </p>
          <p className="text-[10px] text-fox-text-muted uppercase tracking-wider">
            Potential Spend
          </p>
        </div>
        <div className="p-3 rounded-xl border border-fox-border bg-fox-bg-card">
          <p className="font-mono text-lg font-bold text-fox-green">
            {avgDealScore}
          </p>
          <p className="text-[10px] text-fox-text-muted uppercase tracking-wider">
            Avg Deal Score
          </p>
        </div>
        <div className="p-3 rounded-xl border border-fox-border bg-fox-bg-card">
          <p className="font-mono text-lg font-bold">{winRate}%</p>
          <p className="text-[10px] text-fox-text-muted uppercase tracking-wider">
            Win Rate
          </p>
        </div>
      </div>

      {pipeline.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Gavel className="h-12 w-12 text-fox-text-muted mb-4" />
          <p className="font-display text-lg text-fox-text-secondary">
            Your pipeline is empty
          </p>
          <p className="text-sm text-fox-text-muted mt-1">
            Add lots from the{" "}
            <Link href="/dashboard" className="text-fox-amber hover:underline">
              dashboard
            </Link>{" "}
            to start tracking deals
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3">
          {stages.map((stage) => {
            const Icon = stage.icon;
            const items = getStageItems(stage.value);
            return (
              <div key={stage.value} className="space-y-2">
                <div className="flex items-center gap-2 px-2 py-1.5">
                  <Icon className={cn("h-4 w-4", stage.color)} />
                  <span className="text-xs font-medium text-fox-text-secondary">
                    {stage.label}
                  </span>
                  <span className="text-[10px] text-fox-text-muted">
                    ({items.length})
                  </span>
                </div>
                <div className="space-y-2 min-h-[100px]">
                  {items.map((item) => {
                    const lot = item.lot;
                    if (!lot) return null;
                    const daysUntil = getDaysUntil(lot.auction_date);
                    return (
                      <Link key={item.id} href={`/lots/${lot.id}`}>
                        <Card className="hover:shadow-fox-card-hover hover:border-fox-amber/30 transition-all cursor-pointer">
                          <CardContent className="p-3 space-y-2">
                            <p className="text-xs font-medium text-fox-text-primary line-clamp-2">
                              {lot.title}
                            </p>
                            <p className="font-mono text-sm font-bold text-fox-amber">
                              {formatPrice(lot.guide_price_low)}
                            </p>
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] text-fox-text-muted flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {daysUntil > 0
                                  ? `${daysUntil}d`
                                  : "Passed"}
                              </span>
                              {item.lot_ai_analysis && (
                                <Badge
                                  className={cn(
                                    "text-[10px]",
                                    getScoreBgColor(
                                      item.lot_ai_analysis.deal_score
                                    )
                                  )}
                                >
                                  {item.lot_ai_analysis.deal_score}
                                </Badge>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
