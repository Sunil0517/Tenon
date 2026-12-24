"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BarChart3, Calendar, Layers, LayoutDashboard, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface HotspotItem {
  id: string;
  label: string;
  title: string;
  description: string;
  metric: string;
  /** Horizontal position as percentage (0–100) relative to preview frame */
  xPct: number;
  /** Vertical position as percentage (0–100) relative to preview frame */
  yPct: number;
  icon: LucideIcon;
}

export interface FeatureHotspotExplorerProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  image?: string;
  imageAlt?: string;
  hotspots?: HotspotItem[];
  className?: string;
}

const DEFAULT_HOTSPOTS: HotspotItem[] = [
  {
    id: "workspace-nav",
    label: "Workspace Views",
    title: "Switch cohorts, funnels, and saved views",
    description:
      "Pin recurring financial lenses to the left rail so leadership opens the exact same breakdown on every review.",
    metric: "1-click views",
    xPct: 16.3,
    yPct: 24.3,
    icon: LayoutDashboard,
  },
  {
    id: "timeframe",
    label: "Window Switcher",
    title: "Compare 7D, 30D, and 12M instantaneously",
    description:
      "Pre-aggregated warehouse rollups re-slice every KPI card and chart series without reloading the dashboard.",
    metric: "< 80 ms query",
    xPct: 77.2,
    yPct: 12.8,
    icon: Calendar,
  },
  {
    id: "net-revenue",
    label: "Net Revenue KPI",
    title: "Live delta badges against prior period",
    description:
      "Track net expansion alongside prior-window baselines so momentum shifts stand out immediately at a glance.",
    metric: "+18.4% MoM",
    xPct: 36.3,
    yPct: 31.8,
    icon: TrendingUp,
  },
  {
    id: "spline-tooltip",
    label: "Expansion Curve",
    title: "Point-in-time anomaly crosshair",
    description:
      "Hover any date on the expansion spline to inspect daily MRR, baseline variance, and linked release notes.",
    metric: "$28,440 peak",
    xPct: 68.7,
    yPct: 49.8,
    icon: BarChart3,
  },
  {
    id: "segments",
    label: "Segment Mix",
    title: "Revenue attribution by customer tier",
    description:
      "Monitor how Enterprise, Pro Team, and Self-Serve plans contribute to total recurring growth each quarter.",
    metric: "68% Enterprise",
    xPct: 42.5,
    yPct: 79.4,
    icon: Layers,
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function FeatureHotspotExplorer({
  eyebrow = "Interactive Preview",
  heading = "Inspect every corner of the dashboard",
  subheading = "Hover or select any pulsing pin directly on the interface to reveal how teams monitor revenue health in real time.",
  image = "/media/features/analytics-dashboard.svg",
  imageAlt = "Annotated revenue analytics dashboard preview with interactive hotspot pins",
  hotspots = DEFAULT_HOTSPOTS,
  className = "",
}: FeatureHotspotExplorerProps) {
  const prefersReducedMotion = useReducedMotion();
  const safeHotspots = hotspots.length > 0 ? hotspots : DEFAULT_HOTSPOTS;
  const [activeId, setActiveId] = React.useState<string>(safeHotspots[3]?.id ?? safeHotspots[0].id);

  const activeSpot = safeHotspots.find((spot) => spot.id === activeId) ?? safeHotspots[0];
  const ActiveIcon = activeSpot.icon;

  // Smart horizontal/vertical anchor to prevent popover clipping
  const alignRight = activeSpot.xPct > 55;
  const alignAbove = activeSpot.yPct > 62;

  return (
    <section
      className={`w-full bg-background py-20 text-foreground md:py-28 ${className}`.trim()}
      aria-label={heading}
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 font-mono text-xs font-medium tracking-wider text-brand uppercase">
            {eyebrow}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {subheading}
          </p>
        </div>

        {/* Annotated Preview Frame */}
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-sm sm:p-3">
          <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl border border-border bg-muted/40">
            <img
              src={image}
              alt={imageAlt}
              className="h-full w-full object-cover select-none"
            />

            {/* Hotspot Pins */}
            {safeHotspots.map((spot, idx) => {
              const isActive = spot.id === activeId;
              return (
                <div
                  key={spot.id}
                  style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
                  className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(spot.id)}
                    onFocus={() => setActiveId(spot.id)}
                    onClick={() => setActiveId(spot.id)}
                    aria-pressed={isActive}
                    aria-label={`Inspect hotspot ${idx + 1}: ${spot.label}`}
                    className={`relative flex h-7 w-7 items-center justify-center rounded-full border-2 text-[11px] font-semibold transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:h-8 sm:w-8 ${
                      isActive
                        ? "scale-110 border-background bg-brand text-brand-foreground shadow-md"
                        : "border-background bg-primary text-primary-foreground hover:scale-105"
                    }`}
                  >
                    {!prefersReducedMotion && (
                      <motion.span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-full border-2 border-brand"
                        initial={{ scale: 1, opacity: 0.65 }}
                        animate={{ scale: isActive ? 1.9 : 1.55, opacity: 0 }}
                        transition={{
                          duration: isActive ? 1.6 : 2.2,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                      />
                    )}
                    <span className="relative z-10 font-mono tabular-nums">{idx + 1}</span>
                  </button>
                </div>
              );
            })}

            {/* Desktop Floating Callout Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpot.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.97 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.2, ease: EASE_OUT }
                }
                style={{
                  left: alignRight ? undefined : `min(calc(${activeSpot.xPct}% + 24px), calc(100% - 296px))`,
                  right: alignRight ? `min(calc(${100 - activeSpot.xPct}% + 24px), calc(100% - 296px))` : undefined,
                  top: alignAbove ? undefined : `clamp(12px, calc(${activeSpot.yPct}% - 12px), calc(100% - 170px))`,
                  bottom: alignAbove ? `clamp(12px, calc(${100 - activeSpot.yPct}% - 12px), calc(100% - 170px))` : undefined,
                }}
                className="pointer-events-none absolute z-30 hidden w-[272px] rounded-xl border border-border bg-popover/95 p-4 text-left shadow-lg backdrop-blur-md md:block"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-accent text-brand">
                      <ActiveIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                      {activeSpot.label}
                    </span>
                  </div>
                  <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-[10px] font-semibold text-brand">
                    {activeSpot.metric}
                  </span>
                </div>
                <h3 className="mt-2.5 text-sm font-semibold text-popover-foreground">
                  {activeSpot.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {activeSpot.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Synchronized Selector Bar + Mobile Detail Panel */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {safeHotspots.map((spot, idx) => {
            const isActive = spot.id === activeId;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveId(spot.id)}
                aria-pressed={isActive}
                className={`rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isActive
                    ? "border-brand bg-card shadow-sm"
                    : "border-border bg-card/60 hover:border-foreground/25 hover:bg-card"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full font-mono text-[10px] font-semibold tabular-nums ${
                      isActive
                        ? "bg-brand text-brand-foreground"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {spot.metric}
                  </span>
                </div>
                <p className="mt-2 text-xs font-semibold text-foreground">{spot.label}</p>
                <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-muted-foreground md:hidden">
                  {spot.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeatureHotspotExplorer;
