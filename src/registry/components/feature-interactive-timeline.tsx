"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export interface TimelineMilestone {
  id: string;
  phase: string;
  dateLabel: string;
  title: string;
  summary: string;
  deliverables: string[];
  metric: string;
  metricLabel: string;
  image: string;
  imageAlt: string;
}

export interface FeatureInteractiveTimelineProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  milestones?: TimelineMilestone[];
  className?: string;
}

const DEFAULT_MILESTONES: TimelineMilestone[] = [
  {
    id: "foundation",
    phase: "Phase 01",
    dateLabel: "Q1 · Foundation",
    title: "Design token contract & component primitives",
    summary:
      "Establish a single semantic styling foundation so light and dark themes, spacing rhythm, and accessibility states stay aligned from day one.",
    deliverables: [
      "Semantic CSS variables for surface, border, and accent roles",
      "WCAG AA contrast baselines verified across themes",
      "Reusable primitive specs for forms, cards, and overlays",
    ],
    metric: "4pt",
    metricLabel: "Shared base spacing grid",
    image: "/media/features/design-tokens.svg",
    imageAlt: "Design token specification displaying typography scale and color palettes",
  },
  {
    id: "automation",
    phase: "Phase 02",
    dateLabel: "Q2 · Automation",
    title: "Visual workflows & approval routing",
    summary:
      "Connect event triggers directly to branching policies and human sign-off steps without maintaining fragile background glue scripts.",
    deliverables: [
      "Conditional routing nodes with dry-run test traces",
      "Configurable timeout escalations and retry policies",
      "Signed audit snapshots for every workflow revision",
    ],
    metric: "3.4×",
    metricLabel: "Faster release handoffs",
    image: "/media/features/workflow-canvas.svg",
    imageAlt: "Workflow canvas illustrating connected triggers and approval branches",
  },
  {
    id: "collaboration",
    phase: "Phase 03",
    dateLabel: "Q3 · Governance",
    title: "Cross-team review rooms & permissions",
    summary:
      "Bring engineering, design, and operations into one governed workspace with scoped roles, inline feedback, and immutable history logs.",
    deliverables: [
      "Fine-grained environment roles and SSO mapping",
      "Threaded visual review comments tied to commits",
      "Automated weekly digest exports for stakeholders",
    ],
    metric: "100%",
    metricLabel: "Traceable change approvals",
    image: "/media/features/feature-06.webp",
    imageAlt: "Product team collaborating across a modern workspace desk",
  },
  {
    id: "edge",
    phase: "Phase 04",
    dateLabel: "Q4 · Global Edge",
    title: "Anycast distribution & live latency SLOs",
    summary:
      "Replicate read paths and compiled bundles across seven global regions with instant failover and continuous median latency monitoring.",
    deliverables: [
      "Automated edge routing with zero cold-start penalties",
      "Regional data residency policies per customer",
      "Real-time p95 alerting integrated with team channels",
    ],
    metric: "24 ms",
    metricLabel: "Global median response",
    image: "/media/features/global-latency.svg",
    imageAlt: "Isometric global edge network lattice showing low-latency routing arcs",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function FeatureInteractiveTimeline({
  eyebrow = "Roadmap & Rollout",
  heading = "Track how capabilities unfold over time",
  subheading = "Click any milestone along the timeline to inspect key deliverables, impact metrics, and architecture previews.",
  milestones = DEFAULT_MILESTONES,
  className = "",
}: FeatureInteractiveTimelineProps) {
  const prefersReducedMotion = useReducedMotion();
  const safeMilestones = milestones.length > 0 ? milestones : DEFAULT_MILESTONES;
  const [activeIndex, setActiveIndex] = React.useState(0);

  const clampedIndex = Math.min(activeIndex, safeMilestones.length - 1);
  const current = safeMilestones[clampedIndex] ?? DEFAULT_MILESTONES[0];
  const progressPct =
    safeMilestones.length <= 1
      ? 100
      : (clampedIndex / (safeMilestones.length - 1)) * 100;

  return (
    <section
      className={`w-full bg-background py-20 text-foreground md:py-28 ${className}`.trim()}
      aria-label={heading}
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-12 max-w-2xl">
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

        {/* Clickable Milestone Timeline Bar */}
        <div className="relative mb-10">
          {/* Connecting Baseline (Desktop) */}
          <div
            className="pointer-events-none absolute top-[19px] right-4 left-4 hidden h-0.5 bg-border md:block"
            aria-hidden="true"
          >
            <motion.div
              className="h-full origin-left rounded-full bg-brand"
              initial={false}
              animate={{ width: `${progressPct}%` }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.35, ease: EASE_OUT }
              }
            />
          </div>

          <div
            role="tablist"
            aria-label="Timeline milestones"
            className="grid gap-3 sm:grid-cols-2 md:grid-cols-4 md:gap-4"
          >
            {safeMilestones.map((milestone, idx) => {
              const isActive = idx === clampedIndex;
              const isPast = idx < clampedIndex;
              return (
                <button
                  key={milestone.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex flex-col items-start rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:border-transparent md:bg-transparent md:p-0 ${
                    isActive
                      ? "border-brand bg-card"
                      : "border-border bg-card/60 hover:bg-card"
                  }`}
                >
                  {/* Node Dot */}
                  <div className="mb-3 flex items-center gap-2.5 md:mb-4">
                    <span
                      className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 font-mono text-xs font-semibold tabular-nums transition-colors ${
                        isActive
                          ? "border-brand bg-brand text-brand-foreground shadow-sm"
                          : isPast
                            ? "border-brand bg-accent text-brand"
                            : "border-border bg-card text-muted-foreground group-hover:border-foreground/30 group-hover:text-foreground"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-[11px] font-medium text-muted-foreground md:hidden">
                      {milestone.phase}
                    </span>
                  </div>

                  <span
                    className={`font-mono text-[11px] font-semibold tracking-wide uppercase ${
                      isActive ? "text-brand" : "text-muted-foreground"
                    }`}
                  >
                    {milestone.dateLabel}
                  </span>
                  <span className="mt-1 line-clamp-2 text-sm font-semibold text-foreground">
                    {milestone.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Rich Summary Card */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              role="tabpanel"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.25, ease: EASE_OUT }
              }
              className="grid items-stretch lg:grid-cols-12"
            >
              {/* Visual Preview */}
              <div className="border-b border-border bg-muted/40 p-4 sm:p-6 lg:col-span-6 lg:border-r lg:border-b-0">
                <div className="h-full overflow-hidden rounded-xl border border-border bg-background">
                  <img
                    src={current.image}
                    alt={current.imageAlt}
                    className="aspect-[3/2] h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Narrative + Metric */}
              <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full bg-accent px-3 py-1 font-mono text-[11px] font-semibold text-brand">
                      {current.phase} · {current.dateLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) => (prev + 1) % safeMilestones.length)
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span>Next</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <h3 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
                    {current.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {current.summary}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {current.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-foreground"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex items-baseline gap-3 border-t border-border pt-5">
                  <span className="font-mono text-3xl font-semibold tracking-tight text-foreground tabular-nums">
                    {current.metric}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {current.metricLabel}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default FeatureInteractiveTimeline;
