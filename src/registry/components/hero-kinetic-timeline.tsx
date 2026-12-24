"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CalendarClock } from "lucide-react";

export interface ReleaseMilestoneChip {
  id: string;
  version: string;
  date: string;
  title: string;
  summary: string;
  highlight: string;
}

export interface HeroKineticTimelineProps {
  badge?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  milestones?: ReleaseMilestoneChip[];
  intervalMs?: number;
}

const DEFAULT_MILESTONES: ReleaseMilestoneChip[] = [
  {
    id: "v21",
    version: "v2.1",
    date: "Aug 14",
    title: "Branch-aware previews",
    summary: "Every pull request now publishes an isolated changelog draft tied directly to merged commit metadata.",
    highlight: "3.2× faster QA sign-off",
  },
  {
    id: "v22",
    version: "v2.2",
    date: "Sep 28",
    title: "Audience segments",
    summary: "Route enterprise release notes, SDK breaking changes, and consumer highlights without duplicating entries.",
    highlight: "48% higher open rate",
  },
  {
    id: "v23",
    version: "v2.3",
    date: "Nov 11",
    title: "Automated RSS & Slack digests",
    summary: "Schedule weekly product summaries straight into customer channels with instant approval previews.",
    highlight: "Zero manual drafting",
  },
  {
    id: "v24",
    version: "v2.4",
    date: "Dec 19",
    title: "Telemetry-linked launches",
    summary: "Attach real adoption curves and cohort feedback directly beside every published feature milestone.",
    highlight: "Closed-loop launches",
  },
];

export function HeroKineticTimeline({
  badge = "Fieldnote Releases",
  headline = "Ship every release as a clear, living timeline.",
  description = "Coordinate engineering milestones, customer-facing changelogs, and launch comms in one smooth horizontal cadence your whole team trusts.",
  primaryCtaLabel = "Start publishing",
  primaryCtaHref = "#publish",
  secondaryCtaLabel = "Browse changelog",
  secondaryCtaHref = "#changelog",
  milestones = DEFAULT_MILESTONES,
  intervalMs = 3200,
}: HeroKineticTimelineProps) {
  const safeMilestones = milestones.length > 0 ? milestones : DEFAULT_MILESTONES;
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || safeMilestones.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeMilestones.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [intervalMs, prefersReducedMotion, safeMilestones.length]);

  const currentIdx = activeIndex % safeMilestones.length;
  const activeMilestone = safeMilestones[currentIdx];
  const progressPct = ((currentIdx + 1) / safeMilestones.length) * 100;

  return (
    <section className="relative w-full overflow-hidden bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-24 lg:px-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
            <CalendarClock className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            <span>{badge}</span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-6xl">
            {headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={primaryCtaHref}
              className="group inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {primaryCtaLabel}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={secondaryCtaHref}
              className="inline-flex items-center rounded-lg border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              {secondaryCtaLabel}
            </a>
          </div>
        </div>

        {/* Horizontal Progress Rail + Milestone Chips */}
        <div className="mt-14">
          <div className="relative h-px w-full bg-border">
            <motion.div
              className="absolute inset-y-0 left-0 bg-brand"
              initial={false}
              animate={{ width: `${progressPct}%` }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 220, damping: 30 }
              }
              aria-hidden="true"
            />
          </div>

          <div
            className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4"
            role="tablist"
            aria-label="Release milestones"
          >
            {safeMilestones.map((item, idx) => {
              const isActive = idx === currentIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative rounded-2xl border p-4 text-left transition-colors ${
                    isActive
                      ? "border-brand/60 bg-accent"
                      : "border-border bg-card hover:bg-muted/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-medium ${
                        isActive
                          ? "bg-brand text-brand-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {item.version}
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {item.date}
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-medium text-foreground">{item.title}</p>
                </button>
              );
            })}
          </div>

          {/* Active Milestone Readout */}
          <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeMilestone.id}
                initial={prefersReducedMotion ? false : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, x: -12 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
              >
                <div className="max-w-2xl">
                  <p className="font-mono text-xs text-brand">
                    {activeMilestone.version} · Released {activeMilestone.date}
                  </p>
                  <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-foreground">
                    {activeMilestone.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {activeMilestone.summary}
                  </p>
                </div>

                <div className="shrink-0 rounded-xl border border-border bg-muted/50 px-4 py-3 text-left sm:text-right">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                    Impact
                  </p>
                  <p className="mt-1 font-mono text-sm font-semibold text-foreground">
                    {activeMilestone.highlight}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroKineticTimeline;
