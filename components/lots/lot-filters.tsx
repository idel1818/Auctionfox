"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { SlidersHorizontal } from "lucide-react";
import { cn, UK_REGIONS } from "@/lib/utils";
import type { LotFilters } from "@/types";

interface LotFiltersProps {
  filters: LotFilters;
  onChange: (filters: LotFilters) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const propertyTypeOptions = [
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "land", label: "Land" },
  { value: "mixed", label: "Mixed Use" },
  { value: "other", label: "Other" },
];

const tenureOptions = [
  { value: "freehold", label: "Freehold" },
  { value: "leasehold", label: "Leasehold" },
  { value: "share_of_freehold", label: "Share of Freehold" },
];

const riskOptions = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

const epcOptions = ["A", "B", "C", "D", "E", "F", "G"];

export function LotFiltersPanel({
  filters,
  onChange,
  isOpen,
  onToggle,
}: LotFiltersProps) {
  const updateFilter = <K extends keyof LotFilters>(
    key: K,
    value: LotFilters[K]
  ) => {
    onChange({ ...filters, [key]: value, page: 1 });
  };

  const toggleArrayFilter = <K extends keyof LotFilters>(
    key: K,
    value: string
  ) => {
    const current = (filters[key] as string[] | undefined) || [];
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onChange({ ...filters, [key]: next, page: 1 });
  };

  const clearFilters = () => {
    onChange({ sort_by: filters.sort_by, page: 1, per_page: 12 });
  };

  const hasFilters =
    (filters.regions?.length ?? 0) > 0 ||
    (filters.property_types?.length ?? 0) > 0 ||
    (filters.tenure_types?.length ?? 0) > 0 ||
    filters.min_price !== undefined ||
    filters.max_price !== undefined ||
    filters.min_deal_score !== undefined ||
    filters.max_risk_level !== undefined ||
    filters.keyword !== undefined;

  return (
    <>
      <button
        onClick={onToggle}
        className="lg:hidden flex items-center gap-2 px-3 py-2 rounded-lg border border-fox-border bg-fox-bg-card text-sm text-fox-text-secondary hover:text-fox-text-primary transition-colors"
      >
        <SlidersHorizontal className="h-4 w-4" />
        Filters
        {hasFilters && (
          <span className="h-5 w-5 rounded-full bg-fox-amber text-fox-bg-primary text-xs flex items-center justify-center font-bold">
            !
          </span>
        )}
      </button>

      <div
        className={cn(
          "lg:block",
          isOpen ? "block" : "hidden",
          "w-full lg:w-72 flex-shrink-0"
        )}
      >
        <div className="sticky top-20 space-y-5 p-4 rounded-xl border border-fox-border bg-fox-bg-card">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-semibold text-sm">Filters</h3>
            {hasFilters && (
              <button
                onClick={clearFilters}
                className="text-xs text-fox-amber hover:underline"
              >
                Clear all
              </button>
            )}
          </div>

          <div>
            <Input
              placeholder="Search address, postcode..."
              value={filters.keyword || ""}
              onChange={(e) =>
                updateFilter("keyword", e.target.value || undefined)
              }
              className="h-9 text-xs"
            />
          </div>

          <Separator />

          <div>
            <label className="text-xs font-medium text-fox-text-secondary uppercase tracking-wider">
              Region
            </label>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {UK_REGIONS.map((region) => (
                <button
                  key={region}
                  onClick={() => toggleArrayFilter("regions", region)}
                  className={cn(
                    "px-2 py-1 rounded-md text-[10px] font-medium border transition-colors",
                    filters.regions?.includes(region)
                      ? "bg-fox-amber/20 border-fox-amber/40 text-fox-amber"
                      : "bg-fox-bg-secondary border-fox-border text-fox-text-secondary hover:border-fox-text-muted"
                  )}
                >
                  {region}
                </button>
              ))}
            </div>
          </div>

          <Separator />

          <div>
            <label className="text-xs font-medium text-fox-text-secondary uppercase tracking-wider">
              Property Type
            </label>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {propertyTypeOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() =>
                    toggleArrayFilter("property_types", opt.value)
                  }
                  className={cn(
                    "px-2 py-1 rounded-md text-[10px] font-medium border transition-colors",
                    filters.property_types?.includes(opt.value as never)
                      ? "bg-fox-amber/20 border-fox-amber/40 text-fox-amber"
                      : "bg-fox-bg-secondary border-fox-border text-fox-text-secondary hover:border-fox-text-muted"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <Separator />

          <div>
            <label className="text-xs font-medium text-fox-text-secondary uppercase tracking-wider">
              Tenure
            </label>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {tenureOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => toggleArrayFilter("tenure_types", opt.value)}
                  className={cn(
                    "px-2 py-1 rounded-md text-[10px] font-medium border transition-colors",
                    filters.tenure_types?.includes(opt.value as never)
                      ? "bg-fox-amber/20 border-fox-amber/40 text-fox-amber"
                      : "bg-fox-bg-secondary border-fox-border text-fox-text-secondary hover:border-fox-text-muted"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <Separator />

          <div>
            <label className="text-xs font-medium text-fox-text-secondary uppercase tracking-wider">
              Guide Price
            </label>
            <div className="mt-3">
              <Slider
                defaultValue={[0, 1000000]}
                min={0}
                max={1000000}
                step={10000}
                value={[
                  filters.min_price || 0,
                  filters.max_price || 1000000,
                ]}
                onValueChange={([min, max]) => {
                  onChange({
                    ...filters,
                    min_price: min > 0 ? min : undefined,
                    max_price: max < 1000000 ? max : undefined,
                    page: 1,
                  });
                }}
              />
              <div className="flex justify-between mt-1.5 text-[10px] font-mono text-fox-text-muted">
                <span>
                  {filters.min_price
                    ? `£${(filters.min_price / 1000).toFixed(0)}k`
                    : "£0"}
                </span>
                <span>
                  {filters.max_price
                    ? `£${(filters.max_price / 1000).toFixed(0)}k`
                    : "£1M+"}
                </span>
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <label className="text-xs font-medium text-fox-text-secondary uppercase tracking-wider">
              Min Deal Score
            </label>
            <div className="mt-3">
              <Slider
                defaultValue={[0]}
                min={0}
                max={100}
                step={5}
                value={[filters.min_deal_score || 0]}
                onValueChange={([val]) => {
                  updateFilter(
                    "min_deal_score",
                    val > 0 ? val : undefined
                  );
                }}
              />
              <div className="mt-1.5 text-[10px] font-mono text-fox-text-muted text-center">
                {filters.min_deal_score || 0}+
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <label className="text-xs font-medium text-fox-text-secondary uppercase tracking-wider">
              Max Risk Level
            </label>
            <div className="flex gap-1.5 mt-2">
              {riskOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() =>
                    updateFilter(
                      "max_risk_level",
                      filters.max_risk_level === opt.value
                        ? undefined
                        : (opt.value as never)
                    )
                  }
                  className={cn(
                    "flex-1 px-2 py-1.5 rounded-md text-[10px] font-medium border text-center transition-colors",
                    filters.max_risk_level === opt.value
                      ? "bg-fox-amber/20 border-fox-amber/40 text-fox-amber"
                      : "bg-fox-bg-secondary border-fox-border text-fox-text-secondary hover:border-fox-text-muted"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <Separator />

          <div>
            <label className="text-xs font-medium text-fox-text-secondary uppercase tracking-wider">
              EPC Rating
            </label>
            <div className="flex flex-wrap gap-1 mt-2">
              {epcOptions.map((epc) => (
                <button
                  key={epc}
                  onClick={() => toggleArrayFilter("epc_rating", epc)}
                  className={cn(
                    "h-7 w-7 rounded text-[10px] font-bold border text-center transition-colors",
                    filters.epc_rating?.includes(epc)
                      ? "bg-fox-amber/20 border-fox-amber/40 text-fox-amber"
                      : "bg-fox-bg-secondary border-fox-border text-fox-text-secondary hover:border-fox-text-muted"
                  )}
                >
                  {epc}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
