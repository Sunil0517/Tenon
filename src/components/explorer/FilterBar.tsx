"use client";

import * as React from "react";
import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import type {
  ComponentCategorySlug,
  ComponentFamily,
  MotionLevel,
} from "@/registry/types";
import { CATEGORIES, FAMILIES } from "@/registry/categories";
import type { FilterState, SortOption } from "@/lib/search";
import { cn } from "@/lib/utils";

interface FilterBarProps {
  filters: FilterState;
  onChange: (patch: Partial<FilterState>) => void;
  onReset: () => void;
  totalCount: number;
  filteredCount: number;
  categoryCounts: Record<string, number>;
}

const MOTION_OPTIONS: Array<{ value: MotionLevel | "all"; label: string }> = [
  { value: "all", label: "All motion" },
  { value: "static", label: "Static" },
  { value: "subtle", label: "Subtle" },
  { value: "animated", label: "Animated" },
  { value: "interactive", label: "Interactive" },
  { value: "webgl", label: "WebGL" },
];

const DEP_OPTIONS: Array<{ value: string; label: string }> = [
  { value: "all", label: "Any dependency" },
  { value: "framer-motion", label: "framer-motion" },
  { value: "lucide-react", label: "lucide-react" },
  { value: "ogl", label: "ogl (WebGL)" },
  { value: "matter-js", label: "matter-js" },
];

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "animated", label: "Most animated" },
  { value: "az", label: "A–Z" },
];

export function countActiveFilters(filters: FilterState): number {
  let count = 0;
  if (filters.query?.trim()) count += 1;
  if (filters.category && filters.category !== "all") count += 1;
  if (filters.family && filters.family !== "all") count += 1;
  if (filters.motion && filters.motion !== "all") count += 1;
  if (filters.dependency && filters.dependency !== "all") count += 1;
  return count;
}

export function FilterBar({
  filters,
  onChange,
  onReset,
  totalCount,
  filteredCount,
  categoryCounts,
}: FilterBarProps) {
  const activeCount = countActiveFilters(filters);

  return (
    <div className="sticky top-14 z-30 -mx-4 border-b border-border bg-background/92 px-4 py-3.5 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={filters.query}
              onChange={(e) => onChange({ query: e.target.value })}
              placeholder="Search by name, tag, pattern, or description…"
              aria-label="Search components"
              className="h-9 w-full rounded-md border border-border bg-card pr-9 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
            />
            {filters.query ? (
              <button
                type="button"
                onClick={() => onChange({ query: "" })}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
            <select
              value={filters.category}
              onChange={(e) =>
                onChange({
                  category: e.target.value as ComponentCategorySlug | "all",
                })
              }
              aria-label="Filter by category"
              className="h-9 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-foreground focus:border-ring focus:outline-none"
            >
              <option value="all">All categories ({totalCount})</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.shortName} ({categoryCounts[cat.slug] ?? 0})
                </option>
              ))}
            </select>

            <select
              value={filters.family}
              onChange={(e) =>
                onChange({
                  family: e.target.value as ComponentFamily | "all",
                })
              }
              aria-label="Filter by family"
              className="h-9 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-foreground focus:border-ring focus:outline-none"
            >
              <option value="all">All families</option>
              {FAMILIES.map((fam) => (
                <option key={fam} value={fam}>
                  {fam}
                </option>
              ))}
            </select>

            <select
              value={filters.motion}
              onChange={(e) =>
                onChange({ motion: e.target.value as MotionLevel | "all" })
              }
              aria-label="Filter by motion level"
              className="h-9 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-foreground focus:border-ring focus:outline-none"
            >
              {MOTION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <select
              value={filters.dependency ?? "all"}
              onChange={(e) => onChange({ dependency: e.target.value })}
              aria-label="Filter by dependency"
              className="h-9 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-foreground focus:border-ring focus:outline-none"
            >
              {DEP_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <select
              value={filters.sort}
              onChange={(e) => onChange({ sort: e.target.value as SortOption })}
              aria-label="Sort components"
              className="h-9 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-foreground focus:border-ring focus:outline-none"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  Sort: {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => onChange({ motion: "all" })}
              className={cn(
                "rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors cursor-pointer",
                filters.motion === "all"
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              )}
            >
              All
            </button>
            {(["static", "subtle", "animated", "interactive", "webgl"] as MotionLevel[]).map(
              (level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() =>
                    onChange({ motion: filters.motion === level ? "all" : level })
                  }
                  className={cn(
                    "rounded-full border px-2.5 py-0.5 text-[11px] font-medium capitalize transition-colors cursor-pointer",
                    filters.motion === level
                      ? "border-brand bg-brand/10 text-brand"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                  )}
                >
                  {level}
                </button>
              )
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground tabular-nums">
              <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
              {filteredCount} of {totalCount}
              {activeCount > 0 ? (
                <span className="ml-1 rounded-full bg-brand/10 px-1.5 py-0.5 text-[10px] font-semibold text-brand">
                  {activeCount} active
                </span>
              ) : null}
            </span>

            {activeCount > 0 ? (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1 font-medium text-brand hover:underline cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
