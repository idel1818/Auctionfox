"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Trophy,
  TrendingUp,
  DollarSign,
  Target,
  Loader2,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";

interface PortfolioStats {
  total_acquired: number;
  total_spend: number;
  estimated_portfolio_value: number;
  avg_yield: number;
  win_rate: number | string;
}

export default function PortfolioPage() {
  const [stats, setStats] = useState<PortfolioStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPortfolio() {
      try {
        const res = await fetch("/api/portfolio");
        const data = await res.json();
        setStats(data);
      } catch (err) {
        console.error("Failed to fetch portfolio:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchPortfolio();
  }, []);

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
        <h1 className="font-display text-2xl font-bold">Portfolio</h1>
        <p className="text-sm text-fox-text-secondary mt-1">
          Your auction property portfolio overview
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-fox-amber/10">
                <Trophy className="h-5 w-5 text-fox-amber" />
              </div>
              <div>
                <p className="font-mono text-2xl font-bold">
                  {stats?.total_acquired || 0}
                </p>
                <p className="text-xs text-fox-text-muted">
                  Properties Acquired
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-fox-green/10">
                <DollarSign className="h-5 w-5 text-fox-green" />
              </div>
              <div>
                <p className="font-mono text-2xl font-bold">
                  {formatPrice(stats?.total_spend || 0)}
                </p>
                <p className="text-xs text-fox-text-muted">Total Spend</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-fox-blue/10">
                <TrendingUp className="h-5 w-5 text-fox-blue" />
              </div>
              <div>
                <p className="font-mono text-2xl font-bold">
                  {stats?.avg_yield || 0}%
                </p>
                <p className="text-xs text-fox-text-muted">Avg Yield</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-fox-red/10">
                <Target className="h-5 w-5 text-fox-red" />
              </div>
              <div>
                <p className="font-mono text-2xl font-bold">
                  {stats?.win_rate || 0}%
                </p>
                <p className="text-xs text-fox-text-muted">Win Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-12 text-center">
          <Trophy className="h-16 w-16 text-fox-text-muted mx-auto mb-4" />
          <h2 className="font-display text-xl font-bold text-fox-text-secondary mb-2">
            Start Building Your Portfolio
          </h2>
          <p className="text-sm text-fox-text-muted max-w-md mx-auto">
            Win lots at auction to see your portfolio grow. Track your
            properties, monitor yields, and analyse your auction performance
            over time.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
