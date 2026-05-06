"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  ExternalLink,
  Download,
  FileText,
  MapPin,
  Bed,
  Bath,
  Ruler,
  Calendar,
  AlertTriangle,
  TrendingUp,
  Shield,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Zap,
  Home,
  Droplets,
} from "lucide-react";
import {
  cn,
  formatPrice,
  formatPriceRange,
  getDaysUntil,
  getScoreColor,
  getRiskBgColor,
  getRiskColor,
} from "@/lib/utils";
import type { LotWithAnalysis, PipelineStage } from "@/types";

const pipelineStages: { value: PipelineStage; label: string }[] = [
  { value: "watching", label: "Watching" },
  { value: "researching", label: "Researching" },
  { value: "legal_review", label: "Legal Review" },
  { value: "bidding", label: "Bidding" },
  { value: "won", label: "Won" },
  { value: "lost", label: "Lost" },
  { value: "passed", label: "Passed" },
];

export default function LotDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [lot, setLot] = useState<LotWithAnalysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [imgIdx, setImgIdx] = useState(0);
  const [pipelineStage, setPipelineStage] = useState<PipelineStage | null>(null);
  const [requestingPack, setRequestingPack] = useState(false);

  useEffect(() => {
    async function fetchLot() {
      try {
        const res = await fetch(`/api/lots/${params.id}`);
        if (!res.ok) throw new Error("Not found");
        const data = await res.json();
        setLot(data);
      } catch {
        router.push("/dashboard");
      } finally {
        setLoading(false);
      }
    }
    fetchLot();
  }, [params.id, router]);

  const handlePipelineChange = async (stage: PipelineStage) => {
    if (!lot) return;
    setPipelineStage(stage);
    await fetch(`/api/lots/${lot.id}/pipeline`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stage }),
    });
  };

  const handleRequestPack = async () => {
    if (!lot) return;
    setRequestingPack(true);
    await fetch(`/api/lots/${lot.id}/request-pack`, { method: "POST" });
    setRequestingPack(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-fox-amber" />
      </div>
    );
  }

  if (!lot) return null;

  const analysis = lot.lot_ai_analysis;
  const daysUntil = getDaysUntil(lot.auction_date);

  return (
    <div className="p-4 lg:p-6 max-w-[1400px] mx-auto">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-1.5 text-sm text-fox-text-secondary hover:text-fox-text-primary mb-4 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to listings
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Images + Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Hero Image Gallery */}
          <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-fox-bg-secondary">
            {lot.images.length > 0 && (
              <Image
                src={lot.images[imgIdx]}
                alt={lot.title}
                fill
                className="object-cover"
                unoptimized
              />
            )}
            {lot.images.length > 1 && (
              <>
                <button
                  onClick={() =>
                    setImgIdx(
                      (i) => (i - 1 + lot.images.length) % lot.images.length
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-black/80 transition"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() =>
                    setImgIdx((i) => (i + 1) % lot.images.length)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-black/80 transition"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
            <div className="absolute bottom-3 left-3 flex gap-1.5">
              {lot.images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setImgIdx(i)}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    i === imgIdx
                      ? "w-6 bg-fox-amber"
                      : "w-2 bg-white/50 hover:bg-white/80"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Title + Key Info */}
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="font-display text-2xl font-bold">
                  {lot.title}
                </h1>
                <p className="flex items-center gap-1.5 text-fox-text-secondary mt-1">
                  <MapPin className="h-4 w-4" />
                  {lot.address}, {lot.postcode}
                </p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="font-mono text-2xl font-bold text-fox-amber">
                  {formatPriceRange(lot.guide_price_low, lot.guide_price_high)}
                </p>
                <p className="text-xs text-fox-text-muted mt-0.5">
                  Guide Price
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-3 flex-wrap">
              <Badge variant="secondary">{lot.property_type}</Badge>
              <Badge variant="secondary">{lot.tenure}</Badge>
              <Badge variant="outline">
                <Calendar className="h-3 w-3 mr-1" />
                {new Date(lot.auction_date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </Badge>
              {daysUntil <= 7 && daysUntil > 0 && (
                <Badge variant="warning">{daysUntil} days left</Badge>
              )}
              <Badge variant="outline">
                Lot {lot.lot_number} · {lot.auction_house_name}
              </Badge>
            </div>
          </div>

          {/* Property Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Home className="h-5 w-5 text-fox-amber" />
                Property Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {lot.bedrooms !== null && (
                  <div className="flex items-center gap-2">
                    <Bed className="h-4 w-4 text-fox-text-muted" />
                    <div>
                      <p className="font-mono font-semibold">
                        {lot.bedrooms}
                      </p>
                      <p className="text-xs text-fox-text-muted">Bedrooms</p>
                    </div>
                  </div>
                )}
                {lot.bathrooms !== null && (
                  <div className="flex items-center gap-2">
                    <Bath className="h-4 w-4 text-fox-text-muted" />
                    <div>
                      <p className="font-mono font-semibold">
                        {lot.bathrooms}
                      </p>
                      <p className="text-xs text-fox-text-muted">Bathrooms</p>
                    </div>
                  </div>
                )}
                {lot.sqft !== null && (
                  <div className="flex items-center gap-2">
                    <Ruler className="h-4 w-4 text-fox-text-muted" />
                    <div>
                      <p className="font-mono font-semibold">
                        {lot.sqft.toLocaleString()}
                      </p>
                      <p className="text-xs text-fox-text-muted">sq ft</p>
                    </div>
                  </div>
                )}
                {lot.epc_rating && (
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-fox-text-muted" />
                    <div>
                      <p className="font-mono font-semibold">
                        {lot.epc_rating}
                      </p>
                      <p className="text-xs text-fox-text-muted">EPC</p>
                    </div>
                  </div>
                )}
              </div>

              <Separator className="my-4" />

              <p className="text-sm text-fox-text-secondary leading-relaxed">
                {lot.description}
              </p>

              {lot.reserve_estimate && (
                <div className="mt-4 p-3 rounded-lg bg-fox-bg-secondary border border-fox-border">
                  <p className="text-xs text-fox-text-muted">Reserve Estimate</p>
                  <p className="font-mono font-bold text-fox-amber">
                    {formatPrice(lot.reserve_estimate)}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Comparables */}
          {lot.comparables && lot.comparables.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-fox-amber" />
                  Comparable Sales
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-fox-border">
                        <th className="text-left py-2 text-fox-text-muted font-medium text-xs">
                          Address
                        </th>
                        <th className="text-right py-2 text-fox-text-muted font-medium text-xs">
                          Price
                        </th>
                        <th className="text-right py-2 text-fox-text-muted font-medium text-xs">
                          £/sqft
                        </th>
                        <th className="text-right py-2 text-fox-text-muted font-medium text-xs">
                          Date
                        </th>
                        <th className="text-right py-2 text-fox-text-muted font-medium text-xs">
                          Distance
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {lot.comparables.map((comp) => (
                        <tr
                          key={comp.id}
                          className="border-b border-fox-border/50"
                        >
                          <td className="py-2 text-fox-text-primary">
                            {comp.address}
                          </td>
                          <td className="py-2 text-right font-mono text-fox-text-primary">
                            {formatPrice(comp.sold_price)}
                          </td>
                          <td className="py-2 text-right font-mono text-fox-text-secondary">
                            {comp.price_per_sqft
                              ? `£${comp.price_per_sqft}`
                              : "—"}
                          </td>
                          <td className="py-2 text-right text-fox-text-secondary">
                            {new Date(comp.sold_date).toLocaleDateString(
                              "en-GB",
                              { month: "short", year: "numeric" }
                            )}
                          </td>
                          <td className="py-2 text-right text-fox-text-secondary">
                            {comp.distance_miles.toFixed(1)} mi
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {analysis?.comparable_avg_price && (
                  <div className="mt-4 p-3 rounded-lg bg-fox-bg-secondary border border-fox-border">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-fox-text-muted">
                        Avg comparable price
                      </span>
                      <span className="font-mono font-bold">
                        {formatPrice(analysis.comparable_avg_price)}
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* EPC + Flood */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Zap className="h-4 w-4 text-fox-amber" />
                  EPC Rating
                </CardTitle>
              </CardHeader>
              <CardContent>
                {lot.epc_rating ? (
                  <div className="flex items-center gap-3">
                    <div className="h-16 w-16 rounded-lg bg-fox-amber/20 border border-fox-amber/30 flex items-center justify-center font-mono text-2xl font-bold text-fox-amber">
                      {lot.epc_rating}
                    </div>
                    <div>
                      <p className="text-sm text-fox-text-primary">
                        Energy Rating {lot.epc_rating}
                      </p>
                      {lot.epc_expiry && (
                        <p className="text-xs text-fox-text-muted mt-0.5">
                          Expires{" "}
                          {new Date(lot.epc_expiry).toLocaleDateString(
                            "en-GB"
                          )}
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-fox-text-muted">
                    EPC data not available
                  </p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-fox-blue" />
                  Flood Risk
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "h-16 w-16 rounded-lg border flex items-center justify-center",
                      lot.flood_risk === "low"
                        ? "bg-fox-green/10 border-fox-green/30"
                        : lot.flood_risk === "medium"
                          ? "bg-fox-orange/10 border-fox-orange/30"
                          : lot.flood_risk === "high" ||
                              lot.flood_risk === "very_high"
                            ? "bg-fox-red/10 border-fox-red/30"
                            : "bg-fox-bg-secondary border-fox-border"
                    )}
                  >
                    <Droplets
                      className={cn(
                        "h-6 w-6",
                        getRiskColor(lot.flood_risk)
                      )}
                    />
                  </div>
                  <div>
                    <p className={cn("text-sm font-semibold capitalize", getRiskColor(lot.flood_risk))}>
                      {lot.flood_risk.replace("_", " ")} Risk
                    </p>
                    <p className="text-xs text-fox-text-muted mt-0.5">
                      Environment Agency data
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Disclaimer */}
          <div className="p-3 rounded-lg bg-fox-bg-secondary border border-fox-border text-xs text-fox-text-muted">
            <strong>Disclaimer:</strong> All financial figures, yield estimates,
            and valuations shown are estimates only and should not be relied upon
            for investment decisions. Always conduct independent due diligence
            and seek professional advice before bidding at auction.
          </div>
        </div>

        {/* Right Column - AI Panel + CRM */}
        <div className="space-y-6">
          {/* AI Intelligence Panel */}
          {analysis && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="border-fox-amber/30 shadow-fox-glow ring-1 ring-fox-amber/10">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-fox-amber">
                    <Shield className="h-5 w-5" />
                    AI Intelligence
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                  {/* Deal Score */}
                  <div className="text-center">
                    <div className="relative inline-flex items-center justify-center">
                      <svg
                        className="h-28 w-28 transform -rotate-90"
                        viewBox="0 0 100 100"
                      >
                        <circle
                          cx="50"
                          cy="50"
                          r="42"
                          fill="none"
                          stroke="#E2E5EF"
                          strokeWidth="8"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="42"
                          fill="none"
                          stroke={
                            analysis.deal_score >= 70
                              ? "#10B981"
                              : analysis.deal_score >= 40
                                ? "#F59E0B"
                                : "#EF4444"
                          }
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray={`${(analysis.deal_score / 100) * 264} 264`}
                        />
                      </svg>
                      <div className="absolute">
                        <p
                          className={cn(
                            "font-mono text-3xl font-bold",
                            getScoreColor(analysis.deal_score)
                          )}
                        >
                          {analysis.deal_score}
                        </p>
                        <p className="text-[10px] text-fox-text-muted -mt-0.5">
                          DEAL SCORE
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Risk Level */}
                  <div className="flex items-center justify-between p-3 rounded-lg bg-fox-bg-secondary">
                    <span className="text-sm text-fox-text-secondary">
                      Risk Level
                    </span>
                    <Badge className={getRiskBgColor(analysis.risk_level)}>
                      {analysis.risk_level}
                    </Badge>
                  </div>

                  {/* Yield / GDV */}
                  <div className="grid grid-cols-2 gap-3">
                    {analysis.yield_estimate !== null && (
                      <div className="p-3 rounded-lg bg-fox-bg-secondary text-center">
                        <p className="font-mono text-lg font-bold text-fox-green">
                          {analysis.yield_estimate.toFixed(1)}%
                        </p>
                        <p className="text-[10px] text-fox-text-muted">
                          Est. Yield
                        </p>
                      </div>
                    )}
                    {analysis.gdv_estimate !== null && (
                      <div className="p-3 rounded-lg bg-fox-bg-secondary text-center">
                        <p className="font-mono text-lg font-bold text-fox-blue">
                          {formatPrice(analysis.gdv_estimate)}
                        </p>
                        <p className="text-[10px] text-fox-text-muted">
                          Est. GDV
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Risk Flags */}
                  {analysis.risk_flags.length > 0 && (
                    <div>
                      <p className="text-xs font-medium text-fox-text-secondary uppercase tracking-wider mb-2">
                        Risk Flags
                      </p>
                      <div className="space-y-2">
                        {analysis.risk_flags.map((flag, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2 p-2 rounded-lg bg-fox-bg-secondary"
                          >
                            <AlertTriangle
                              className={cn(
                                "h-3.5 w-3.5 mt-0.5 flex-shrink-0",
                                getRiskColor(flag.severity)
                              )}
                            />
                            <div>
                              <p className="text-xs font-medium text-fox-text-primary">
                                {flag.type.replace(/_/g, " ")}
                              </p>
                              <p className="text-[10px] text-fox-text-muted mt-0.5">
                                {flag.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Recommendation */}
                  {analysis.recommendation && (
                    <div>
                      <p className="text-xs font-medium text-fox-text-secondary uppercase tracking-wider mb-2">
                        Recommendation
                      </p>
                      <p className="text-sm text-fox-text-primary leading-relaxed">
                        {analysis.recommendation}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Legal Pack Panel */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm">
                <FileText className="h-4 w-4 text-fox-amber" />
                Legal Pack
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-fox-text-secondary">Status</span>
                <Badge
                  variant={
                    lot.legal_pack_status === "received" ||
                    lot.legal_pack_status === "parsed"
                      ? "success"
                      : lot.legal_pack_status === "requested"
                        ? "warning"
                        : "secondary"
                  }
                >
                  {lot.legal_pack_status}
                </Badge>
              </div>

              {analysis?.legal_summary && (
                <div className="p-3 rounded-lg bg-fox-bg-secondary">
                  <p className="text-xs font-medium text-fox-text-secondary mb-1">
                    AI Summary
                  </p>
                  <p className="text-sm text-fox-text-primary leading-relaxed">
                    {analysis.legal_summary}
                  </p>
                </div>
              )}

              {analysis?.lease_years_remaining !== null &&
                analysis?.lease_years_remaining !== undefined && (
                  <div className="flex items-center justify-between p-3 rounded-lg bg-fox-bg-secondary">
                    <span className="text-xs text-fox-text-muted">
                      Lease Remaining
                    </span>
                    <span
                      className={cn(
                        "font-mono font-bold",
                        analysis.lease_years_remaining < 80
                          ? "text-fox-red"
                          : "text-fox-text-primary"
                      )}
                    >
                      {analysis.lease_years_remaining} years
                    </span>
                  </div>
                )}

              <div className="flex gap-2">
                {lot.legal_pack_url && (
                  <Button variant="secondary" size="sm" className="flex-1" asChild>
                    <a
                      href={lot.legal_pack_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Download className="h-3 w-3 mr-1" />
                      Download
                    </a>
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={handleRequestPack}
                  disabled={requestingPack}
                >
                  {requestingPack ? (
                    <Loader2 className="h-3 w-3 animate-spin mr-1" />
                  ) : (
                    <FileText className="h-3 w-3 mr-1" />
                  )}
                  Request Pack
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Pipeline CRM Widget */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Deal Pipeline</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                {pipelineStages.map((stage) => (
                  <button
                    key={stage.value}
                    onClick={() => handlePipelineChange(stage.value)}
                    className={cn(
                      "px-3 py-2 rounded-lg text-xs font-medium border text-center transition-all",
                      pipelineStage === stage.value
                        ? "bg-fox-amber/20 border-fox-amber/40 text-fox-amber"
                        : "bg-fox-bg-secondary border-fox-border text-fox-text-secondary hover:border-fox-text-muted"
                    )}
                  >
                    {stage.label}
                  </button>
                ))}
              </div>

              <textarea
                placeholder="Add notes about this lot..."
                rows={3}
                className="w-full rounded-lg border border-fox-border bg-fox-bg-secondary px-3 py-2 text-sm text-fox-text-primary placeholder:text-fox-text-muted focus:outline-none focus:ring-2 focus:ring-fox-amber resize-none"
              />

              <div>
                <label className="text-xs text-fox-text-muted">Max Bid</label>
                <input
                  type="text"
                  placeholder="£0"
                  className="w-full mt-1 rounded-lg border border-fox-border bg-fox-bg-secondary px-3 py-2 text-sm font-mono text-fox-text-primary placeholder:text-fox-text-muted focus:outline-none focus:ring-2 focus:ring-fox-amber"
                />
              </div>
            </CardContent>
          </Card>

          {/* Auction House */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Auction House</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="font-semibold text-fox-text-primary">
                {lot.auction_house_name}
              </p>
              <Button variant="outline" size="sm" className="w-full" asChild>
                <a
                  href={lot.auction_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-3 w-3 mr-1" />
                  View Full Catalogue
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
