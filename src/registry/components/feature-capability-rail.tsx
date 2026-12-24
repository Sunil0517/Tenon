"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BarChart3,
  Globe,
  Pause,
  Play,
  Smartphone,
  TerminalSquare,
} from "lucide-react";

export interface CapabilityRailItem {
  id: string;
  label: string;
  title: string;
  description: string;
  stat: string;
  statLabel: string;
  icon: "chart" | "api" | "globe" | "mobile";
  imageSrc: string;
  imageAlt: string;
}

export interface FeatureCapabilityRailProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  items?: CapabilityRailItem[];
  autoAdvanceMs?: number;
  className?: string;
}

const ICON_MAP: Record<CapabilityRailItem["icon"], ReactNode> = {
  chart: <BarChart3 className="h-4 w-4" aria-hidden="true" />,
  api: <TerminalSquare className="h-4 w-4" aria-hidden="true" />,
  globe: <Globe className="h-4 w-4" aria-hidden="true" />,
  mobile: <Smartphone className="h-4 w-4" aria-hidden="true" />,
};

const DEFAULT_ITEMS: CapabilityRailItem[] = [
  {
    id: "analytics",
    label: "Live Revenue Telemetry",
    title: "Track growth signals without waiting on nightly warehouse jobs",
    description:
      "Stream expansion events, plan upgrades, and trial conversions directly into crisp executive views that refresh as transactions settle.",
    stat: "1.2s",
    statLabel: "Median ingest lag",
    icon: "chart",
    imageSrc: "/media/features/analytics-dashboard.svg",
    imageAlt:
      "Analytics dashboard UI showing revenue KPIs, expansion chart, and segment breakdown",
  },
  {
    id: "api-health",
    label: "Endpoint Observability",
    title: "Spot tail-latency regressions across every critical API route",
    description:
      "Compare p50, p95, and p99 response histograms side by side and trace slow payloads straight down to offending database spans.",
    stat: "99.98%",
    statLabel: "Healthy request ratio",
    icon: "api",
    imageSrc: "/media/features/api-metrics.svg",
    imageAlt:
      "API observability console displaying latency percentile sparklines and endpoint health table",
  },
  {
    id: "edge-mesh",
    label: "Global Edge Routing",
    title: "Serve regional customers from the closest healthy node",
    description:
      "Intelligent anycast routing shifts traffic automatically around regional congestion while preserving strict data-residency boundaries.",
    stat: "32 PoPs",
    statLabel: "Active edge regions",
    icon: "globe",
    imageSrc: "/media/features/global-latency.svg",
    imageAlt:
      "Isometric global edge network lattice showing routing arcs between regions",
  },
  {
    id: "mobile-shell",
    label: "Native Mobile Approvals",
    title: "Review deploys and triage incidents comfortably on the move",
    description:
      "Purpose-built mobile views put deployment approvals, live sprint health, and on-call escalations inside a clean thumb-friendly shell.",
    stat: "<14s",
    statLabel: "Median alert triage",
    icon: "mobile",
    imageSrc: "/media/features/mobile-app-shell.svg",
    imageAlt:
      "Dual mobile screen composition showing daily overview and sprint deployment metrics",
  },
];

export function FeatureCapabilityRail({
  eyebrow = "Interactive Tour",
  title = "One connected system viewed from every angle",
  description = "Select any capability on the rail to preview its live visual surface, or let the tour advance automatically.",
  items = DEFAULT_ITEMS,
  autoAdvanceMs = 6000,
  className = "",
}: FeatureCapabilityRailProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const shouldCycle = isPlaying && !isHovered && !shouldReduceMotion && autoAdvanceMs > 0;
  const activeItem = items[activeIndex] ?? items[0];

  useEffect(() => {
    if (!shouldCycle || items.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, autoAdvanceMs);
    return () => window.clearInterval(timer);
  }, [shouldCycle, autoAdvanceMs, items.length]);

  if (!activeItem) return null;

  return (
    <section
      className={`bg-background text-foreground w-full py-20 sm:py-28 ${className}`}
      aria-labelledby="feature-capability-rail-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-brand mb-3 text-xs font-semibold tracking-[0.14em] uppercase">
              {eyebrow}
            </p>
            <h2
              id="feature-capability-rail-heading"
              className="text-foreground text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              {title}
            </h2>
            <p className="text-muted-foreground mt-3 text-base leading-relaxed text-pretty">
              {description}
            </p>
          </div>

          {!shouldReduceMotion ? (
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="border-border bg-card text-foreground hover:bg-accent inline-flex cursor-pointer items-center gap-2 self-start rounded-full border px-3.5 py-2 text-xs font-medium transition-colors sm:self-end"
              aria-label={
                isPlaying ? "Pause automatic tour" : "Resume automatic tour"
              }
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Auto-play on</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Paused</span>
                </>
              )}
            </button>
          ) : null}
        </div>

        <div
          className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Vertical tab rail */}
          <div
            className="flex flex-col gap-2 lg:col-span-5"
            role="tablist"
            aria-orientation="vertical"
            aria-label={title}
          >
            {items.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`relative cursor-pointer overflow-hidden rounded-xl border p-5 text-left transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none ${
                    isActive
                      ? "border-brand/40 bg-card shadow-sm"
                      : "border-border bg-background hover:bg-muted/50"
                  }`}
                >
                  {/* Active left indicator */}
                  {isActive ? (
                    <motion.span
                      layoutId="capability-rail-indicator"
                      aria-hidden="true"
                      className="bg-brand absolute inset-y-0 left-0 w-0.5"
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  ) : null}

                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                        isActive
                          ? "border-brand/30 bg-brand/10 text-brand"
                          : "border-border bg-muted text-muted-foreground"
                      }`}
                    >
                      {ICON_MAP[item.icon]}
                    </span>
                    <span
                      className={`text-sm font-semibold tracking-tight ${
                        isActive ? "text-foreground" : "text-foreground/80"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="text-muted-foreground ml-auto font-mono text-[11px] tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  {isActive ? (
                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.24 }}
                      className="mt-3 pl-11"
                    >
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {item.description}
                      </p>
                      <div className="mt-3 flex items-baseline gap-2">
                        <span className="text-foreground text-lg font-semibold tabular-nums">
                          {item.stat}
                        </span>
                        <span className="text-muted-foreground text-xs">
                          {item.statLabel}
                        </span>
                      </div>
                    </motion.div>
                  ) : null}

                  {/* Progress bar for active tab */}
                  {isActive && shouldCycle ? (
                    <motion.span
                      key={`progress-${activeItem.id}-${autoAdvanceMs}`}
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: autoAdvanceMs / 1000,
                        ease: "linear",
                      }}
                      style={{ transformOrigin: "0% 50%" }}
                      className="bg-brand/70 absolute inset-x-0 bottom-0 h-0.5"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Animated visual plate switcher */}
          <div className="lg:col-span-7">
            <div className="border-border bg-muted/40 overflow-hidden rounded-2xl border p-3 sm:p-4">
              <div className="border-border bg-card overflow-hidden rounded-xl border">
                <div className="border-border bg-muted/40 flex items-center justify-between border-b px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="bg-border h-2.5 w-2.5 rounded-full" />
                    <span className="bg-border h-2.5 w-2.5 rounded-full" />
                    <span className="bg-border h-2.5 w-2.5 rounded-full" />
                  </div>
                  <span className="text-muted-foreground font-mono text-[11px] tracking-wide">
                    {activeItem.label}
                  </span>
                  <span className="text-muted-foreground font-mono text-[11px] tabular-nums">
                    {activeIndex + 1}/{items.length}
                  </span>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/20">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeItem.id}
                      src={activeItem.imageSrc}
                      alt={activeItem.imageAlt}
                      initial={
                        shouldReduceMotion
                          ? false
                          : { opacity: 0, scale: 0.985, y: 8 }
                      }
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.99, y: -8 }
                      }
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>

                <div className="border-border flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4">
                  <p className="text-foreground text-sm font-medium">
                    {activeItem.title}
                  </p>
                  <span className="bg-brand/10 text-brand rounded-full px-2.5 py-1 font-mono text-xs font-medium tabular-nums">
                    {activeItem.stat}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeatureCapabilityRail;
