"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BarChart3,
  Box,
  Compass,
  CreditCard,
  Inbox,
  Layers,
  Truck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface ConstellationModule {
  id: string;
  label: string;
  tag: string;
  title: string;
  description: string;
  metric: string;
  icon: LucideIcon;
}

export interface FeatureOrderConstellationProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  coreLabel?: string;
  coreSublabel?: string;
  modules?: ConstellationModule[];
  className?: string;
}

const DEFAULT_MODULES: ConstellationModule[] = [
  {
    id: "intake",
    label: "Intake",
    tag: "Capture",
    title: "Unified order & request intake",
    description:
      "Ingest storefront carts, partner portals, and EDI payloads into one normalized record with instant validation.",
    metric: "120ms ingest",
    icon: Inbox,
  },
  {
    id: "routing",
    label: "Routing",
    tag: "Rules",
    title: "Smart priority & warehouse routing",
    description:
      "Evaluate SLA tiers, stock proximity, and carrier cutoffs automatically before releasing batches to fulfillment.",
    metric: "99.4% match",
    icon: Compass,
  },
  {
    id: "billing",
    label: "Billing",
    tag: "Ledger",
    title: "Automated invoicing & settlement",
    description:
      "Calculate taxes, partial captures, and Net-30 terms in lockstep with fulfillment events to eliminate drift.",
    metric: "Zero drift",
    icon: CreditCard,
  },
  {
    id: "fulfillment",
    label: "Fulfillment",
    tag: "Dispatch",
    title: "Live pick, pack, and ship sync",
    description:
      "Keep warehouse operators, labels, and customer tracking links synchronized on every barcode scan.",
    metric: "2.1× faster",
    icon: Truck,
  },
  {
    id: "inventory",
    label: "Inventory",
    tag: "Stock",
    title: "Real-time multi-node reservations",
    description:
      "Reserve SKUs atomically across regions so concurrent checkouts never oversell scarce stock.",
    metric: "Real-time",
    icon: Box,
  },
  {
    id: "analytics",
    label: "Analytics",
    tag: "Signals",
    title: "Margin & cycle-time reporting",
    description:
      "Track order velocity, exception rates, and contribution margin without exporting manual spreadsheets.",
    metric: "Live KPIs",
    icon: BarChart3,
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function FeatureOrderConstellation({
  eyebrow = "Modular System",
  heading = "Every module orbiting one source of truth",
  subheading = "Hover or select any module pill to highlight its connection to the core engine and inspect how state flows across the lifecycle.",
  coreLabel = "Order Core",
  coreSublabel = "Shared ledger",
  modules = DEFAULT_MODULES,
  className = "",
}: FeatureOrderConstellationProps) {
  const prefersReducedMotion = useReducedMotion();
  const safeModules = modules.length >= 3 ? modules.slice(0, 6) : DEFAULT_MODULES;
  const [activeId, setActiveId] = React.useState<string>(safeModules[0]?.id ?? "intake");

  const activeModule = safeModules.find((m) => m.id === activeId) ?? safeModules[0];
  const ActiveIcon = activeModule.icon;

  // Precompute symmetric positions on a circular ring (viewBox 0..100)
  const positions = React.useMemo(() => {
    const step = 360 / safeModules.length;
    const radius = 37;
    return safeModules.map((mod, idx) => {
      const rad = ((idx * step - 90) * Math.PI) / 180;
      return {
        id: mod.id,
        x: 50 + Math.cos(rad) * radius,
        y: 50 + Math.sin(rad) * radius,
      };
    });
  }, [safeModules]);

  return (
    <section
      className={`w-full bg-background py-20 text-foreground md:py-28 ${className}`.trim()}
      aria-label={heading}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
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

        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Interactive Constellation Map */}
          <div className="flex justify-center lg:col-span-6">
            <div className="relative aspect-square w-full max-w-[420px]">
              {/* Concentric Rings & Dynamic Connection Lines */}
              <svg
                viewBox="0 0 100 100"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="37"
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="0.4"
                  strokeDasharray="1.5 1.5"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="23"
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="0.35"
                  opacity="0.7"
                />

                {/* Spoke Lines */}
                {positions.map((pos) => {
                  const isActive = pos.id === activeId;
                  return (
                    <g key={pos.id}>
                      <line
                        x1="50"
                        y1="50"
                        x2={pos.x}
                        y2={pos.y}
                        stroke={isActive ? "var(--brand)" : "var(--border)"}
                        strokeWidth={isActive ? 0.9 : 0.45}
                        className="transition-colors duration-200"
                      />
                      {isActive && !prefersReducedMotion && (
                        <motion.line
                          x1="50"
                          y1="50"
                          x2={pos.x}
                          y2={pos.y}
                          stroke="var(--brand)"
                          strokeWidth="1.1"
                          strokeDasharray="2 3"
                          initial={{ strokeDashoffset: 10 }}
                          animate={{ strokeDashoffset: 0 }}
                          transition={{
                            duration: 1.2,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Central Core Node */}
              <div
                className="absolute z-10 flex h-24 w-24 flex-col items-center justify-center rounded-2xl border border-brand/40 bg-card text-center shadow-sm sm:h-28 sm:w-28"
                style={{ left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}
              >
                <div className="mb-1.5 flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-brand-foreground">
                  <Layers className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold text-foreground">{coreLabel}</span>
                <span className="text-[10px] text-muted-foreground">{coreSublabel}</span>
              </div>

              {/* 6 Orbiting Module Pills */}
              {safeModules.map((mod, idx) => {
                const pos = positions[idx];
                const Icon = mod.icon;
                const isActive = mod.id === activeId;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onMouseEnter={() => setActiveId(mod.id)}
                    onFocus={() => setActiveId(mod.id)}
                    onClick={() => setActiveId(mod.id)}
                    aria-pressed={isActive}
                    style={{
                      left: `${pos?.x ?? 50}%`,
                      top: `${pos?.y ?? 50}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                    className={`absolute z-20 inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-3.5 ${
                      isActive
                        ? "border-brand bg-card text-foreground shadow-md"
                        : "border-border bg-card/95 text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                    }`}
                  >
                    <Icon
                      className={`h-3.5 w-3.5 ${isActive ? "text-brand" : "text-muted-foreground"}`}
                      aria-hidden="true"
                    />
                    <span>{mod.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Synchronized Description Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-border bg-card p-7 shadow-sm sm:p-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeModule.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.22, ease: EASE_OUT }
                  }
                >
                  <div className="flex items-center justify-between gap-4 border-b border-border pb-5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-brand">
                        <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                          {activeModule.tag}
                        </p>
                        <h3 className="text-xl font-semibold tracking-tight text-foreground">
                          {activeModule.label}
                        </h3>
                      </div>
                    </div>
                    <span className="rounded-full bg-accent px-3 py-1 font-mono text-xs font-semibold text-brand">
                      {activeModule.metric}
                    </span>
                  </div>

                  <h4 className="mt-6 text-lg font-semibold text-foreground">
                    {activeModule.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {activeModule.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Module Index Matrix */}
              <div className="mt-8 grid grid-cols-2 gap-2 border-t border-border pt-6 sm:grid-cols-3">
                {safeModules.map((mod) => {
                  const isActive = mod.id === activeId;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => setActiveId(mod.id)}
                      aria-pressed={isActive}
                      className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        isActive
                          ? "border-brand bg-accent text-brand"
                          : "border-border bg-background text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {mod.label}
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

export default FeatureOrderConstellation;
