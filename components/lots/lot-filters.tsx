"use client";

import React, { useState, useEffect, useRef } from "react";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { SlidersHorizontal, Search, X } from "lucide-react";
import { cn, UK_REGIONS } from "@/lib/utils";
import type { LotFilters } from "@/types";

interface LotFiltersProps {
  filters: LotFilters;
  onChange: (filters: LotFilters) => void;
  isOpen: boolean;
  onToggle: () => void;
  mobileOnly?: boolean;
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
  mobileOnly = false,
}: LotFiltersProps) {
  const [keywordInput, setKeywordInput] = useState(filters.keyword || "");
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!filters.keyword && keywordInput) {
      setKeywordInput("");
    }
  }, [filters.keyword]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleKeywordChange = (value: string) => {
    setKeywordInput(value);
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      onChange({ ...filters, keyword: value || undefined, page: 1 });
    }, 300);
  };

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
    setKeywordInput("");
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

  if (mobileOnly) {
    return (
      <>
        <button
          onClick={onToggle}
          className="flex items-center gap-2 px-3 py-2 rounded-lg border border-fox-border bg-fox-bg-card text-sm text-fox-text-secondary hover:text-fox-text-primary transition-colors shadow-fox-card"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
          {hasFilters && (
            <span className="h-5 w-5 rounded-full bg-fox-amber text-white text-xs flex items-center justify-center font-bold">
              !
            </span>
          )}
        </button>
        {isOpen && (
          <div className="fixed inset-0 z-40">
            <div className="absolute inset-0 bg-black/30" onClick={onToggle} />
            <div className="absolute top-16 left-0 right-0 bg-fox-bg-primary border-b border-fox-border p-4 max-h-[80vh] overflow-y-auto shadow-lg">
              <FilterContent
                filters={filters}
                onChange={onChange}
                keywordInput={keywordInput}
                onKeywordChange={handleKeywordChange}
                toggleArrayFilter={toggleArrayFilter}
                updateFilter={updateFilter}
                clearFilters={clearFilters}
                hasFilters={hasFilters}
              />
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="w-full lg:w-72 flex-shrink-0">
      <div className="sticky top-20">
        <FilterContent
          filters={filters}
          onChange={onChange}
          keywordInput={keywordInput}
          onKeywordChange={handleKeywordChange}
          toggleArrayFilter={toggleArrayFilter}
          updateFilter={updateFilter}
          clearFilters={clearFilters}
          hasFilters={hasFilters}
        />
      </div>
    </div>
  );
}

function FilterContent({
  filters,
  onChange,
  keywordInput,
  onKeywordChange,
  toggleArrayFilter,
  updateFilter,
  clearFilters,
  hasFilters,
}: {
  filters: LotFilters;
  onChange: (filters: LotFilters) => void;
  keywordInput: string;
  onKeywordChange: (value: string) => void;
  toggleArrayFilter: <K extends keyof LotFilters>(key: K, value: string) => void;
  updateFilter: <K extends keyof LotFilters>(key: K, value: LotFilters[K]) => void;
  clearFilters: () => void;
  hasFilters: boolean;
}) {
  return (
    <div className="space-y-5 p-4 rounded-xl border border-fox-border bg-fox-bg-card shadow-fox-card">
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

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-fox-text-muted" />
        <input
          placeholder="Search address, postcode, keyword..."
          value={keywordInput}
          onChange={(e) => onKeywordChange(e.target.value)}
          className="flex h-9 w-full rounded-lg border border-fox-border bg-fox-bg-secondary pl-9 pr-8 py-2 text-xs text-fox-text-primary placeholder:text-fox-text-muted ring-offset-fox-bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fox-amber focus-visible:ring-offset-2 transition-colors"
        />
        {keywordInput && (
          <button
            onClick={() => onKeywordChange("")}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-fox-text-muted hover:text-fox-text-secondary"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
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
                  ? "bg-fox-amber/10 border-fox-amber/40 text-fox-amber"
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
                  ? "bg-fox-amber/10 border-fox-amber/40 text-fox-amber"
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
                  ? "bg-fox-amber/10 border-fox-amber/40 text-fox-amber"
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
                  ? "bg-fox-amber/10 border-fox-amber/40 text-fox-amber"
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
                  ? "bg-fox-amber/10 border-fox-amber/40 text-fox-amber"
                  : "bg-fox-bg-secondary border-fox-border text-fox-text-secondary hover:border-fox-text-muted"
              )}
            >
              {epc}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
