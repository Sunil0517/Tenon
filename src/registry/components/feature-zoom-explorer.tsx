"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ZoomIn, ZoomOut } from "lucide-react";

export interface ZoomRegion {
  id: string;
  label: string;
  note: string;
  origin: string;
  scale: number;
}

export interface FeatureZoomExplorerProps {
  eyebrow?: string;
  heading?: string;
  imageSrc?: string;
  imageAlt?: string;
  regions?: ZoomRegion[];
  className?: string;
}

const DEFAULT_REGIONS: ZoomRegion[] = [
  { id: "overview", label: "Full View", note: "Complete dashboard layout showing balanced sidebar, KPI strip, and trend area.", origin: "50% 50%", scale: 1 },
  { id: "kpis", label: "KPI Header", note: "Tabular-numeral headline metrics aligned with signed percentage deltas.", origin: "45% 22%", scale: 1.85 },
  { id: "chart", label: "Signal Chart", note: "Smooth primary curve overlaid against soft grid hairlines for instant trend scanning.", origin: "55% 60%", scale: 1.95 },
  { id: "sidebar", label: "Navigation", note: "Compact monochrome rail with clear active-state pill hierarchy.", origin: "12% 38%", scale: 2.0 },
];

export function FeatureZoomExplorer({
  eyebrow = "Interactive Inspection",
  heading = "Inspect every pixel up close",
  imageSrc = "/media/features/analytics-dashboard.svg",
  imageAlt = "Detailed analytics dashboard plate for zoom inspection",
  regions = DEFAULT_REGIONS,
  className = "",
}: FeatureZoomExplorerProps) {
  const [activeId, setActiveId] = useState(regions[0]?.id ?? "");
  const prefersReduced = useReducedMotion() ?? false;
  const active = regions.find((r) => r.id === activeId) ?? regions[0];

  if (!active) return null;

  return (
    <section className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {heading}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Zoom regions">
            {regions.map((region) => {
              const selected = region.id === active.id;
              return (
                <button
                  key={region.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(region.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    selected
                      ? "border-brand bg-brand text-brand-foreground"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {region.scale > 1 ? (
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {region.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="relative aspect-[3/2] w-full overflow-hidden bg-muted/40">
            <motion.img
              src={imageSrc}
              alt={imageAlt}
              animate={{ scale: active.scale }}
              style={{ transformOrigin: active.origin }}
              transition={
                prefersReduced
                  ? { duration: 0.01 }
                  : { type: "spring", stiffness: 180, damping: 26 }
              }
              className="h-full w-full object-cover will-change-transform"
            />
          </div>
          <div className="flex flex-col gap-2 border-t border-border px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand">
                {active.label} · {active.scale.toFixed(1)}×
              </span>
              <p className="mt-0.5 text-sm text-muted-foreground">{active.note}</p>
            </div>
            {active.scale > 1 && (
              <button
                type="button"
                onClick={() => setActiveId(regions[0]?.id ?? "")}
                className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-md border border-border bg-muted px-3 py-1.5 text-xs font-medium text-foreground hover:bg-accent cursor-pointer"
              >
                <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                Reset zoom
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeatureZoomExplorer;
