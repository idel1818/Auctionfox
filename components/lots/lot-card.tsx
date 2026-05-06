"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Heart,
  Plus,
  Clock,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn, formatPriceRange, getDaysUntil, getScoreBgColor, getRiskBgColor } from "@/lib/utils";
import type { LotWithAnalysis } from "@/types";

interface LotCardProps {
  lot: LotWithAnalysis;
  onAddToPipeline?: (lotId: string) => void;
  variant?: "grid" | "list";
}

export function LotCard({ lot, onAddToPipeline, variant = "grid" }: LotCardProps) {
  const [imgIdx, setImgIdx] = useState(0);
  const [saved, setSaved] = useState(false);
  const analysis = lot.lot_ai_analysis;
  const daysUntil = getDaysUntil(lot.auction_date);

  if (variant === "list") {
    return (
      <Link href={`/lots/${lot.id}`}>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex gap-4 p-4 rounded-xl border border-fox-border bg-fox-bg-card shadow-fox-card hover:shadow-fox-card-hover hover:border-fox-amber/30 transition-all duration-200 cursor-pointer"
        >
          <div className="relative w-48 h-32 flex-shrink-0 rounded-lg overflow-hidden bg-fox-bg-secondary">
            {lot.images[0] && (
              <Image
                src={lot.images[0]}
                alt={lot.title}
                fill
                className="object-cover"
                unoptimized
              />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display font-semibold text-fox-text-primary truncate">
                  {lot.title}
                </h3>
                <p className="flex items-center gap-1 text-sm text-fox-text-secondary mt-0.5">
                  <MapPin className="h-3 w-3" />
                  {lot.address}, {lot.postcode}
                </p>
              </div>
              <p className="font-mono text-lg font-bold text-fox-amber whitespace-nowrap">
                {formatPriceRange(lot.guide_price_low, lot.guide_price_high)}
              </p>
            </div>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <Badge variant="secondary">{lot.property_type}</Badge>
              <Badge variant="secondary">{lot.tenure}</Badge>
              {analysis && (
                <>
                  <Badge className={getScoreBgColor(analysis.deal_score)}>
                    Score: {analysis.deal_score}
                  </Badge>
                  <Badge className={getRiskBgColor(analysis.risk_level)}>
                    {analysis.risk_level} risk
                  </Badge>
                </>
              )}
              {daysUntil <= 7 && daysUntil > 0 && (
                <Badge variant="warning">
                  <Clock className="h-3 w-3 mr-1" />
                  {daysUntil}d left
                </Badge>
              )}
            </div>
          </div>
        </motion.div>
      </Link>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative flex flex-col rounded-xl border border-fox-border bg-fox-bg-card shadow-fox-card hover:shadow-fox-card-hover hover:border-fox-amber/30 transition-all duration-200 overflow-hidden"
    >
      <div className="relative aspect-[4/3] bg-fox-bg-secondary overflow-hidden">
        {lot.images.length > 0 && (
          <Image
            src={lot.images[imgIdx]}
            alt={lot.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            unoptimized
          />
        )}

        {lot.images.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.preventDefault();
                setImgIdx((i) => (i - 1 + lot.images.length) % lot.images.length);
              }}
              className="absolute left-2 top-1/2 -translate-y-1/2 h-7 w-7 rounded-full bg-black/50 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                setImgIdx((i) => (i + 1) % lot.images.length);
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 h-7 w-7 rounded-full bg-black/50 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}

        <button
          onClick={(e) => {
            e.preventDefault();
            setSaved(!saved);
          }}
          className="absolute top-2 right-2 h-8 w-8 rounded-full bg-black/50 flex items-center justify-center transition-colors hover:bg-black/70"
        >
          <Heart
            className={cn(
              "h-4 w-4 transition-colors",
              saved ? "fill-fox-red text-fox-red" : "text-white"
            )}
          />
        </button>

        {daysUntil <= 7 && daysUntil > 0 && (
          <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 rounded-md bg-fox-orange text-white text-xs font-bold">
            <Clock className="h-3 w-3" />
            {daysUntil} day{daysUntil !== 1 ? "s" : ""} left
          </div>
        )}

        {analysis && (
          <div
            className={cn(
              "absolute bottom-2 left-2 px-2 py-1 rounded-md text-xs font-bold",
              getScoreBgColor(analysis.deal_score)
            )}
          >
            {analysis.deal_score}/100
          </div>
        )}
      </div>

      <Link href={`/lots/${lot.id}`} className="flex flex-col flex-1 p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex gap-1.5 flex-wrap">
            <Badge variant="secondary" className="text-[10px]">
              {lot.property_type}
            </Badge>
            <Badge variant="secondary" className="text-[10px]">
              {lot.tenure}
            </Badge>
          </div>
          {analysis && (
            <Badge className={cn("text-[10px]", getRiskBgColor(analysis.risk_level))}>
              {analysis.risk_level}
            </Badge>
          )}
        </div>

        <h3 className="mt-2 font-display font-semibold text-sm text-fox-text-primary line-clamp-1">
          {lot.title}
        </h3>
        <p className="flex items-center gap-1 text-xs text-fox-text-secondary mt-1">
          <MapPin className="h-3 w-3 flex-shrink-0" />
          <span className="truncate">{lot.address}</span>
        </p>

        <div className="mt-3 font-mono text-xl font-bold text-fox-amber">
          {formatPriceRange(lot.guide_price_low, lot.guide_price_high)}
        </div>

        <div className="flex items-center justify-between mt-1 text-xs text-fox-text-secondary">
          <span>
            {new Date(lot.auction_date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
            })}
            {" · "}
            {lot.auction_house_name}
          </span>
          {analysis?.yield_estimate && (
            <span className="font-mono text-fox-green">
              {analysis.yield_estimate.toFixed(1)}% yield
            </span>
          )}
        </div>

        {analysis && analysis.risk_flags.length > 0 && (
          <div className="flex gap-1 mt-2 flex-wrap">
            {analysis.risk_flags.slice(0, 2).map((flag, i) => (
              <span
                key={i}
                className="text-[10px] px-1.5 py-0.5 rounded bg-fox-red/10 text-fox-red/80"
              >
                {flag.type.replace(/_/g, " ")}
              </span>
            ))}
          </div>
        )}
      </Link>

      <div className="px-4 pb-4">
        <Button
          variant="secondary"
          size="sm"
          className="w-full"
          onClick={(e) => {
            e.preventDefault();
            onAddToPipeline?.(lot.id);
          }}
        >
          <Plus className="h-3 w-3 mr-1" />
          Add to Pipeline
        </Button>
      </div>
    </motion.div>
  );
}
