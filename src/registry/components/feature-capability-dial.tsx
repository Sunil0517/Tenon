"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Cpu,
  Globe,
  Layers,
  Lock,
  Radio,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface CapabilityDialItem {
  id: string;
  label: string;
  shortLabel: string;
  metric: string;
  metricLabel: string;
  description: string;
  highlights: string[];
  icon: LucideIcon;
}

export interface FeatureCapabilityDialProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  items?: CapabilityDialItem[];
  defaultActiveId?: string;
  className?: string;
}

const DEFAULT_ITEMS: CapabilityDialItem[] = [
  {
    id: "compute",
    label: "Adaptive Compute",
    shortLabel: "Compute",
    metric: "14 ms",
    metricLabel: "Median cold start",
    description:
      "Scale stateless workloads across warm regional pools without manual provisioning or idle cluster waste.",
    highlights: [
      "Per-request isolation with instant scale-to-zero",
      "Automatic concurrency smoothing during traffic spikes",
      "Zero-config runtime telemetry on every invocation",
    ],
    icon: Cpu,
  },
  {
    id: "edge",
    label: "Global Routing",
    shortLabel: "Routing",
    metric: "38 PoPs",
    metricLabel: "Active edge regions",
    description:
      "Direct every request to the healthiest nearby node with deterministic failover and region-aware caching.",
    highlights: [
      "Sub-second DNS and health-check failover",
      "Pinned data residency rules per workspace",
      "Stale-while-revalidate asset acceleration",
    ],
    icon: Globe,
  },
  {
    id: "security",
    label: "Zero-Trust Guard",
    shortLabel: "Security",
    metric: "SOC 2",
    metricLabel: "Continuous audits",
    description:
      "Protect APIs and customer records with scoped tokens, signed webhooks, and automated anomaly checks.",
    highlights: [
      "Fine-grained role and environment permissions",
      "Hardware-backed secret rotation with audit trails",
      "Real-time rate limiting and abuse protection",
    ],
    icon: Lock,
  },
  {
    id: "events",
    label: "Live Streams",
    shortLabel: "Streams",
    metric: "99.98%",
    metricLabel: "Event delivery SLA",
    description:
      "Broadcast state changes to browsers, workers, and downstream integrations with durable ordering guarantees.",
    highlights: [
      "Replayable event logs with offset cursors",
      "Dead-letter queues with one-click redelivery",
      "Backpressure-aware fan-out for busy channels",
    ],
    icon: Radio,
  },
  {
    id: "schema",
    label: "Typed Contracts",
    shortLabel: "Schemas",
    metric: "100%",
    metricLabel: "End-to-end validation",
    description:
      "Share versioned definitions across frontend, backend, and automation pipelines so breaking drift stops at build time.",
    highlights: [
      "Instant TypeScript client generation",
      "Automated deprecation warnings before rollout",
      "Diff previews on every schema pull request",
    ],
    icon: Layers,
  },
  {
    id: "speed",
    label: "Instant Preview",
    shortLabel: "Previews",
    metric: "3.2 s",
    metricLabel: "Branch deploy time",
    description:
      "Spin up isolated shareable environments for every commit so design, product, and QA review real builds together.",
    highlights: [
      "Seeded branch databases cleaned up automatically",
      "Inline visual diffing across responsive breakpoints",
      "Protected links with single-sign-on gating",
    ],
    icon: Zap,
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function FeatureCapabilityDial({
  eyebrow = "Core Architecture",
  heading = "Six pillars tuned to move as one",
  subheading = "Select any capability around the dial to inspect how the platform coordinates performance, reliability, and developer speed.",
  items = DEFAULT_ITEMS,
  defaultActiveId,
  className = "",
}: FeatureCapabilityDialProps) {
  const prefersReducedMotion = useReducedMotion();
  const safeItems = items.length > 0 ? items : DEFAULT_ITEMS;

  const initialIndex = React.useMemo(() => {
    if (!defaultActiveId) return 0;
    const found = safeItems.findIndex((item) => item.id === defaultActiveId);
    return found >= 0 ? found : 0;
  }, [defaultActiveId, safeItems]);

  const [activeIndex, setActiveIndex] = React.useState(initialIndex);
  const clampedIndex = Math.min(activeIndex, safeItems.length - 1);
  const activeItem = safeItems[clampedIndex] ?? DEFAULT_ITEMS[0];
  const ActiveIcon = activeItem.icon;

  const angleStep = 360 / safeItems.length;
  const activeAngle = clampedIndex * angleStep;

  const handleStep = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + safeItems.length) % safeItems.length);
  };

  return (
    <section
      className={`w-full bg-background py-20 text-foreground md:py-28 ${className}`.trim()}
      aria-label={heading}
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs font-medium tracking-wide text-muted-foreground uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
            {eyebrow}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {subheading}
          </p>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Interactive Radial Dial */}
          <div className="flex flex-col items-center justify-center lg:col-span-6">
            <div className="relative flex h-[340px] w-[340px] items-center justify-center sm:h-[400px] sm:w-[400px]">
              {/* Concentric Hairline Tracks */}
              <div
                className="pointer-events-none absolute inset-6 rounded-full border border-border/80"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-16 rounded-full border border-dashed border-border"
                aria-hidden="true"
              />

              {/* Rotating Indicator Arc */}
              <motion.div
                className="pointer-events-none absolute inset-6"
                aria-hidden="true"
                initial={false}
                animate={{ rotate: activeAngle }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 190, damping: 24, mass: 0.9 }
                }
              >
                <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible">
                  <path
                    d="M 100 0 A 100 100 0 0 1 150 13.4"
                    fill="none"
                    stroke="var(--brand)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1="100"
                    y1="0"
                    x2="100"
                    y2="34"
                    stroke="var(--brand)"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                    opacity="0.7"
                  />
                  <circle cx="100" cy="0" r="3.5" fill="var(--brand)" />
                </svg>
              </motion.div>

              {/* Central Readout Hub */}
              <div className="relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-full border border-border bg-card px-4 text-center shadow-sm sm:h-40 sm:w-40">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.22, ease: EASE_OUT }
                    }
                    className="flex flex-col items-center"
                  >
                    <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-brand">
                      <ActiveIcon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xl font-semibold tracking-tight text-foreground tabular-nums">
                      {activeItem.metric}
                    </span>
                    <span className="mt-0.5 text-[11px] font-medium text-muted-foreground">
                      {activeItem.metricLabel}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Orbiting Nodes */}
              {safeItems.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = idx === clampedIndex;
                const angleRad = ((idx * angleStep - 90) * Math.PI) / 180;
                const radiusPct = 42.5;
                const leftPct = 50 + Math.cos(angleRad) * radiusPct;
                const topPct = 50 + Math.sin(angleRad) * radiusPct;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isSelected}
                    aria-label={`Inspect ${item.label}`}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                    className={`group absolute z-20 flex flex-col items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none ${
                      isSelected
                        ? "border-brand bg-card text-foreground shadow-sm"
                        : "border-border bg-card/95 text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 ${
                        isSelected
                          ? "text-brand"
                          : "text-muted-foreground group-hover:text-foreground"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="whitespace-nowrap">{item.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Step Controls */}
            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous capability"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="min-w-[68px] text-center font-mono text-xs text-muted-foreground tabular-nums">
                {String(clampedIndex + 1).padStart(2, "0")} /{" "}
                {String(safeItems.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next capability"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Detail Panel */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-sm sm:p-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.25, ease: EASE_OUT }
                  }
                >
                  <div className="flex items-center justify-between gap-4 border-b border-border pb-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary text-brand">
                        <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                          Capability {String(clampedIndex + 1).padStart(2, "0")}
                        </p>
                        <h3 className="text-xl font-semibold tracking-tight text-foreground">
                          {activeItem.label}
                        </h3>
                      </div>
                    </div>
                    <span className="rounded-full bg-accent px-3 py-1 font-mono text-xs font-semibold text-brand tabular-nums">
                      {activeItem.metric}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {activeItem.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {activeItem.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm text-foreground"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              {/* Quick Selector Pills */}
              <div className="mt-8 flex flex-wrap gap-2 border-t border-border pt-6">
                {safeItems.map((item, idx) => {
                  const isSelected = idx === clampedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-pressed={isSelected}
                      className={`rounded-full px-3 py-1.5 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        isSelected
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {item.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeatureCapabilityDial;
