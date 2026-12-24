"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Layers, Shield, Zap } from "lucide-react";

export interface SaasShowcaseTab {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  metricValue: string;
  metricLabel: string;
  imageSrc: string;
  imageAlt: string;
}

export interface FeaturePremiumSaasShowcaseProps {
  eyebrow?: string;
  heading?: string;
  tabs?: SaasShowcaseTab[];
  className?: string;
}

const DEFAULT_TABS: SaasShowcaseTab[] = [
  {
    id: "workflows",
    label: "Workflows",
    eyebrow: "Orchestration",
    title: "Automate multi-step approvals with full audit clarity",
    description:
      "Compose conditional triggers, retries, and role checks visually while exporting clean version-controlled definitions for review.",
    bullets: ["Zero-downtime deploys", "Branch-level dry runs", "Instant rollback snapshots"],
    metricValue: "4.2×",
    metricLabel: "Faster release throughput",
    imageSrc: "/media/features/workflow-canvas.svg",
    imageAlt: "Node-based automation canvas connecting approval triggers and notifications",
  },
  {
    id: "analytics",
    label: "Analytics",
    eyebrow: "Observability",
    title: "Real-time cohort visibility inside a single quiet dashboard",
    description:
      "Track activation funnels, retention curves, and latency percentiles side by side without switching across five disconnected tools.",
    bullets: ["Sub-second query caching", "Custom SLA alerts", "CSV & JSON scheduled exports"],
    metricValue: "38 ms",
    metricLabel: "Median dashboard query",
    imageSrc: "/media/features/analytics-dashboard.svg",
    imageAlt: "SaaS analytics dashboard displaying retention curves and revenue KPIs",
  },
  {
    id: "tokens",
    label: "Design Tokens",
    eyebrow: "Consistency",
    title: "Keep web, docs, and product surfaces synced automatically",
    description:
      "Publish semantic color, spacing, and typography tokens directly from one source so dark mode parity holds across every squad.",
    bullets: ["WCAG AA automated audits", "GitHub PR preview diffs", "Multi-brand CSS layers"],
    metricValue: "99.4%",
    metricLabel: "Token parity coverage",
    imageSrc: "/media/features/design-tokens.svg",
    imageAlt: "Design token matrix showing light and dark surface contrast swatches",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function FeaturePremiumSaasShowcase({
  eyebrow = "Platform Showcase",
  heading = "Built for product teams that sweat the last ten percent",
  tabs = DEFAULT_TABS,
  className = "",
}: FeaturePremiumSaasShowcaseProps) {
  const [activeId, setActiveId] = useState<string>(tabs[0]?.id ?? "");
  const prefersReduced = useReducedMotion() ?? false;
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];

  if (!active) return null;

  return (
    <section className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">
              {eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {heading}
            </h2>
          </div>

          <div
            className="inline-flex w-fit flex-wrap gap-1 rounded-xl border border-border bg-muted/60 p-1"
            role="tablist"
            aria-label="Platform capabilities"
          >
            {tabs.map((tab, idx) => {
              const selected = tab.id === active.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(tab.id)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    selected ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="saas-showcase-pill"
                      transition={
                        prefersReduced
                          ? { duration: 0.01 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 rounded-lg border border-border bg-card shadow-xs"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {idx === 0 ? (
                      <Zap className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                    ) : idx === 1 ? (
                      <Layers className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                    ) : (
                      <Shield className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                    )}
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={prefersReduced ? { duration: 0.01 } : { duration: 0.28, ease: EASE_OUT }}
              className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12"
            >
              <div className="lg:col-span-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand">
                  {active.eyebrow}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-card-foreground sm:text-[1.75rem] sm:leading-[1.2]">
                  {active.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                  {active.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {active.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2.5 text-sm text-foreground">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex items-end justify-between border-t border-border pt-6">
                  <div>
                    <p className="text-3xl font-semibold tracking-tight tabular-nums text-foreground">
                      {active.metricValue}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{active.metricLabel}</p>
                  </div>
                  <a
                    href={`#${active.id}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline underline-offset-4"
                  >
                    Learn more
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-border bg-muted/40 lg:col-span-7">
                <div className="aspect-[3/2] w-full overflow-hidden">
                  <img
                    src={active.imageSrc}
                    alt={active.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default FeaturePremiumSaasShowcase;
