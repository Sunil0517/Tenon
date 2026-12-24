"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RotateCcw, SearchX } from "lucide-react";
import type {
  ComponentCategorySlug,
  ComponentFamily,
  MotionLevel,
  RegistryIndexEntry,
} from "@/registry/types";
import { filterAndSortComponents, type FilterState, type SortOption } from "@/lib/search";
import { FilterBar } from "./FilterBar";
import { ComponentCard } from "./ComponentCard";
import { buttonClassName } from "@/components/ui/button";

interface ExplorerClientProps {
  items: RegistryIndexEntry[];
}

function readFiltersFromParams(params: URLSearchParams): FilterState {
  return {
    query: params.get("q") ?? "",
    category: (params.get("category") as ComponentCategorySlug | "all") || "all",
    family: (params.get("family") as ComponentFamily | "all") || "all",
    motion: (params.get("motion") as MotionLevel | "all") || "all",
    dependency: params.get("dep") || "all",
    sort: (params.get("sort") as SortOption) || "featured",
  };
}

export function ExplorerClient({ items }: ExplorerClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters = React.useMemo(
    () => readFiltersFromParams(new URLSearchParams(searchParams.toString())),
    [searchParams]
  );

  const setFilters = React.useCallback(
    (next: FilterState) => {
      const params = new URLSearchParams();
      if (next.query?.trim()) params.set("q", next.query.trim());
      if (next.category && next.category !== "all") params.set("category", next.category);
      if (next.family && next.family !== "all") params.set("family", next.family);
      if (next.motion && next.motion !== "all") params.set("motion", next.motion);
      if (next.dependency && next.dependency !== "all") params.set("dep", next.dependency);
      if (next.sort && next.sort !== "featured") params.set("sort", next.sort);
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router]
  );

  const updateUrl = setFilters;

  const handleChange = React.useCallback(
    (patch: Partial<FilterState>) => {
      updateUrl({ ...filters, ...patch });
    },
    [filters, updateUrl]
  );

  const handleReset = React.useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [pathname, router]);

  const categoryCounts = React.useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of items) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, [items]);

  const filtered = React.useMemo(
    () => filterAndSortComponents(items, filters),
    [items, filters]
  );

  return (
    <div>
      <FilterBar
        filters={filters}
        onChange={handleChange}
        onReset={handleReset}
        totalCount={items.length}
        filteredCount={filtered.length}
        categoryCounts={categoryCounts}
      />

      {filtered.length === 0 ? (
        <div className="my-16 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/60 px-6 py-20 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-muted text-muted-foreground">
            <SearchX className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
            {items.length === 0
              ? "Registry compiling"
              : "No components match your filters"}
          </h2>
          <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
            {items.length === 0
              ? "Component modules are being compiled into the registry. Run bun run registry:compile to refresh the index."
              : "Try loosening your search terms, switching categories, or resetting all active filters."}
          </p>
          {items.length > 0 ? (
            <button
              type="button"
              onClick={handleReset}
              className={buttonClassName({ variant: "outline", size: "md", className: "mt-6" })}
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset filters
            </button>
          ) : null}
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((entry) => (
            <ComponentCard key={entry.slug} entry={entry} />
          ))}
        </div>
      )}
    </div>
  );
}
