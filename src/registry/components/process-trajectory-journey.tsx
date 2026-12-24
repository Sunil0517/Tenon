"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, MapPin, X } from "lucide-react";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export interface TrajectoryMilestone {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  quarter: string;
  summary: string;
  highlights: string[];
  /** Percentage coordinates along the SVG canvas (0-100) */
  xPercent: number;
  yPercent: number;
}

export interface ProcessTrajectoryJourneyProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  milestones?: TrajectoryMilestone[];
  defaultSelectedId?: string;
  className?: string;
}

const DEFAULT_MILESTONES: TrajectoryMilestone[] = [
  {
    id: "research",
    step: "01",
    title: "Field Research",
    subtitle: "Context & interviews",
    quarter: "Sprint 1",
    summary:
      "Shadow real users across core workflows to isolate high-friction decisions and hidden workarounds.",
    highlights: ["12 customer interviews", "Journey friction map"],
    xPercent: 10,
    yPercent: 76,
  },
  {
    id: "blueprint",
    step: "02",
    title: "Architecture",
    subtitle: "Schema & boundaries",
    quarter: "Sprint 2",
    summary:
      "Define clean API seams, state ownership, and navigation structure before visual production accelerates.",
    highlights: ["RFC technical review", "Data contract spec"],
    xPercent: 30,
    yPercent: 52,
  },
  {
    id: "prototype",
    step: "03",
    title: "Core Prototype",
    subtitle: "Interactive slice",
    quarter: "Sprint 3",
    summary:
      "Ship a thin working end-to-end flow using real staging payloads so assumptions are tested early.",
    highlights: ["Live staging URL", "Usability validation"],
    xPercent: 50,
    yPercent: 60,
  },
  {
    id: "production",
    step: "04",
    title: "Hardening",
    subtitle: "Scale & accessibility",
    quarter: "Sprint 4",
    summary:
      "Add observability, automated regression suites, keyboard navigation audits, and graceful error states.",
    highlights: ["WCAG AA verification", "Load & latency budgets"],
    xPercent: 70,
    yPercent: 32,
  },
  {
    id: "launch",
    step: "05",
    title: "General Launch",
    subtitle: "Rollout & growth",
    quarter: "Sprint 5",
    summary:
      "Release in progressive cohorts with live dashboards ready to measure activation and iterate quickly.",
    highlights: ["Phased flag rollout", "Post-launch readout"],
    xPercent: 90,
    yPercent: 18,
  },
];

function getPopoverAlignClass(index: number): string {
  if (index <= 1) return "left-0";
  if (index >= 3) return "right-0";
  return "left-1/2 -translate-x-1/2";
}

export function ProcessTrajectoryJourney({
  eyebrow = "Milestone trajectory",
  heading = "Trace the arc from research to general release",
  description = "Select any node along the trajectory to inspect its sprint focus, architectural outputs, and readiness milestones.",
  milestones = DEFAULT_MILESTONES,
  defaultSelectedId = "prototype",
  className = "",
}: ProcessTrajectoryJourneyProps) {
  const prefersReducedMotion = useReducedMotion();
  const initialId = milestones.some((m) => m.id === defaultSelectedId)
    ? defaultSelectedId
    : milestones[0]?.id ?? null;
  const [selectedId, setSelectedId] = useState<string | null>(initialId);

  const selectedMilestone =
    milestones.find((item) => item.id === selectedId) ?? null;

  return (
    <section
      className={`w-full bg-background py-16 sm:py-24 text-foreground ${className}`}
      aria-labelledby="process-trajectory-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            {eyebrow}
          </p>
          <h2
            id="process-trajectory-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        {/* Desktop interactive SVG trajectory canvas */}
        <div className="relative mt-14 hidden md:block">
          <div className="relative h-[420px] w-full rounded-2xl border border-border bg-card/60 tenon-dot-grid">
            <svg
              viewBox="0 0 1000 420"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {/* Soft baseline guide path */}
              <path
                d="M 100 319 C 190 319, 210 218, 300 218 C 390 218, 410 252, 500 252 C 590 252, 610 134, 700 134 C 790 134, 810 76, 900 76"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="6 8"
                className="text-border"
              />
              {/* Animated foreground curve */}
              <motion.path
                d="M 100 319 C 190 319, 210 218, 300 218 C 390 218, 410 252, 500 252 C 590 252, 610 134, 700 134 C 790 134, 810 76, 900 76"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="text-brand"
                initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 1.15,
                  ease: EASE_OUT_EXPO,
                }}
              />
            </svg>

            {milestones.map((milestone, index) => {
              const isSelected = milestone.id === selectedId;
              const openBelow = milestone.yPercent < 48;
              const alignClass = getPopoverAlignClass(index);

              return (
                <div
                  key={milestone.id}
                  style={{
                    left: `${milestone.xPercent}%`,
                    top: `${milestone.yPercent}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedId(isSelected ? null : milestone.id)
                    }
                    aria-expanded={isSelected}
                    aria-label={`${milestone.step} ${milestone.title}`}
                    className={`group relative flex h-12 w-12 items-center justify-center rounded-full border-2 font-mono text-xs font-semibold tabular-nums shadow-sm transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                      isSelected
                        ? "border-brand bg-brand text-brand-foreground scale-105"
                        : "border-border bg-card text-card-foreground hover:border-brand/60"
                    }`}
                  >
                    {milestone.step}
                    {isSelected && !prefersReducedMotion && (
                      <motion.span
                        aria-hidden="true"
                        layoutId="trajectory-active-halo"
                        className="absolute -inset-2 rounded-full border border-brand/40"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      />
                    )}
                  </button>

                  {/* Node caption */}
                  <div
                    className={`pointer-events-none absolute left-1/2 w-36 -translate-x-1/2 text-center ${
                      openBelow ? "-top-12" : "top-14"
                    }`}
                  >
                    <p className="text-xs font-semibold text-foreground">
                      {milestone.title}
                    </p>
                    <p className="font-mono text-[10px] text-muted-foreground">
                      {milestone.quarter}
                    </p>
                  </div>

                  {/* Interactive detail popover */}
                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        role="dialog"
                        aria-label={`${milestone.title} details`}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: openBelow ? -6 : 6, scale: 0.96 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: openBelow ? -4 : 4, scale: 0.97 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.24,
                          ease: EASE_OUT_EXPO,
                        }}
                        className={`absolute z-20 w-72 rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-lg ${alignClass} ${
                          openBelow ? "top-16" : "bottom-16"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                              {milestone.quarter} · Step {milestone.step}
                            </span>
                            <h3 className="mt-0.5 text-sm font-semibold text-popover-foreground">
                              {milestone.title}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => setSelectedId(null)}
                            aria-label="Close milestone details"
                            className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <X aria-hidden="true" className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                          {milestone.summary}
                        </p>

                        <ul className="mt-3 space-y-1.5 border-t border-border pt-2.5">
                          {milestone.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-1.5 text-xs font-medium text-popover-foreground"
                            >
                              <Check
                                aria-hidden="true"
                                className="h-3 w-3 shrink-0 text-brand"
                              />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile vertical milestone rail */}
        <ol className="mt-10 space-y-4 border-l border-border pl-6 md:hidden">
          {milestones.map((milestone) => {
            const isSelected = milestone.id === selectedMilestone?.id;

            return (
              <li key={milestone.id} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border ${
                    isSelected
                      ? "border-brand bg-brand text-brand-foreground"
                      : "border-border bg-card"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setSelectedId(milestone.id)}
                  aria-expanded={isSelected}
                  className={`w-full rounded-xl border p-4 text-left transition-colors ${
                    isSelected
                      ? "border-brand/40 bg-card shadow-sm"
                      : "border-border bg-muted/30"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-brand">
                      <MapPin aria-hidden="true" className="h-3 w-3" />
                      {milestone.step} · {milestone.quarter}
                    </span>
                  </div>
                  <h3 className="mt-1 text-base font-semibold text-card-foreground">
                    {milestone.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {milestone.subtitle}
                  </p>
                  {isSelected && (
                    <div className="mt-3 border-t border-border pt-3">
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {milestone.summary}
                      </p>
                      <ul className="mt-2.5 space-y-1">
                        {milestone.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-1.5 text-xs font-medium text-card-foreground"
                          >
                            <Check
                              aria-hidden="true"
                              className="h-3 w-3 shrink-0 text-brand"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default ProcessTrajectoryJourney;
