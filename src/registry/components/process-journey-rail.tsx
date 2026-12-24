"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
  Compass,
  PenTool,
  Rocket,
  type LucideIcon,
} from "lucide-react";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export type JourneyIconKey = "compass" | "pen" | "code" | "rocket";

const ICON_MAP: Record<JourneyIconKey, LucideIcon> = {
  compass: Compass,
  pen: PenTool,
  code: Code2,
  rocket: Rocket,
};

export interface JourneyRailStep {
  id: string;
  phase: string;
  title: string;
  duration: string;
  icon: JourneyIconKey;
  summary: string;
  outcomes: string[];
  checkpoint: string;
}

export interface ProcessJourneyRailProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  steps?: JourneyRailStep[];
  initialStepIndex?: number;
  className?: string;
}

const DEFAULT_STEPS: JourneyRailStep[] = [
  {
    id: "discovery",
    phase: "Phase 01",
    title: "Discovery",
    duration: "Days 1–5",
    icon: "compass",
    summary:
      "Align product leadership, engineering, and support around a concise scope document, measurable outcomes, and explicit technical constraints.",
    outcomes: [
      "Stakeholder interviews & risk register",
      "Prioritized milestone roadmap",
      "Baseline analytics snapshot",
    ],
    checkpoint: "Scope & success metrics approved",
  },
  {
    id: "design",
    phase: "Phase 02",
    title: "Design",
    duration: "Days 6–14",
    icon: "pen",
    summary:
      "Translate core flows into interactive prototypes tested with real customers, locking down layout rhythm, edge states, and accessible contrast.",
    outcomes: [
      "Clickable end-to-end prototype",
      "Responsive layout specs & tokens",
      "Copy deck reviewed with domain leads",
    ],
    checkpoint: "Usability walkthrough cleared",
  },
  {
    id: "build",
    phase: "Phase 03",
    title: "Build",
    duration: "Days 15–28",
    icon: "code",
    summary:
      "Ship vertical slices straight into staging with automated tests, performance checks, and incremental pull requests your team can review effortlessly.",
    outcomes: [
      "Production-grade components & APIs",
      "End-to-end regression suite",
      "Staging preview for weekly reviews",
    ],
    checkpoint: "Feature complete & audited in staging",
  },
  {
    id: "launch",
    phase: "Phase 04",
    title: "Launch",
    duration: "Days 29–35",
    icon: "rocket",
    summary:
      "Roll out gradually behind flags, monitor latency and user adoption side by side, and complete a crisp documentation handoff for ongoing iteration.",
    outcomes: [
      "Phased rollout & rollback plan",
      "Live monitoring dashboard",
      "Maintainer guide & team walkthrough",
    ],
    checkpoint: "100% traffic live with green SLOs",
  },
];

export function ProcessJourneyRail({
  eyebrow = "Delivery rail",
  heading = "A transparent path from Discovery to Launch",
  description = "Step along the horizontal rail to inspect what happens in each stage, key deliverables, and the exit gate before advancing.",
  steps = DEFAULT_STEPS,
  initialStepIndex = 0,
  className = "",
}: ProcessJourneyRailProps) {
  const prefersReducedMotion = useReducedMotion();
  const safeInitial =
    initialStepIndex >= 0 && initialStepIndex < steps.length ? initialStepIndex : 0;
  const [activeIndex, setActiveIndex] = useState<number>(safeInitial);

  const activeStep = steps[activeIndex] ?? steps[0];
  if (!activeStep) {
    return null;
  }

  const progressRatio = steps.length > 1 ? activeIndex / (steps.length - 1) : 1;
  const ActiveIcon = ICON_MAP[activeStep.icon];

  const handlePrev = () => setActiveIndex((prev) => Math.max(0, prev - 1));
  const handleNext = () =>
    setActiveIndex((prev) => Math.min(steps.length - 1, prev + 1));

  return (
    <section
      className={`w-full bg-background py-16 sm:py-24 text-foreground ${className}`}
      aria-labelledby="process-journey-rail-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              {eyebrow}
            </p>
            <h2
              id="process-journey-rail-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {description}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              disabled={activeIndex === 0}
              aria-label="Previous step"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-card-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={activeIndex === steps.length - 1}
              aria-label="Next step"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-card-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal step rail */}
        <div className="mt-12">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute left-6 right-6 top-6 hidden h-0.5 bg-border md:block"
            />
            <motion.div
              aria-hidden="true"
              className="absolute left-6 right-6 top-6 hidden h-0.5 origin-left bg-brand md:block"
              initial={false}
              animate={{ scaleX: progressRatio }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.45, ease: EASE_OUT_EXPO }
              }
            />

            <ol
              className="relative grid grid-cols-2 gap-4 md:grid-cols-4"
              aria-label="Project delivery stages"
            >
              {steps.map((step, index) => {
                const Icon = ICON_MAP[step.icon];
                const isActive = index === activeIndex;
                const isCompleted = index < activeIndex;

                return (
                  <li key={step.id} className="min-w-0">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-current={isActive ? "step" : undefined}
                      className="group flex w-full flex-col items-start text-left focus-visible:outline-none"
                    >
                      <div className="relative flex h-12 w-12 items-center justify-center rounded-full border transition-colors bg-card">
                        {isActive && (
                          <motion.span
                            layoutId="journey-rail-ring"
                            aria-hidden="true"
                            className="absolute -inset-1.5 rounded-full border-2 border-brand/40"
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : { type: "spring", stiffness: 360, damping: 28 }
                            }
                          />
                        )}
                        <span
                          className={`flex h-full w-full items-center justify-center rounded-full transition-colors ${
                            isActive
                              ? "bg-brand text-brand-foreground"
                              : isCompleted
                                ? "bg-foreground text-background"
                                : "border-border text-muted-foreground group-hover:text-foreground"
                          }`}
                        >
                          {isCompleted ? (
                            <Check aria-hidden="true" className="h-5 w-5" />
                          ) : (
                            <Icon aria-hidden="true" className="h-5 w-5" />
                          )}
                        </span>
                      </div>

                      <span className="mt-4 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                        {step.phase}
                      </span>
                      <span
                        className={`mt-1 text-base font-semibold transition-colors ${
                          isActive
                            ? "text-foreground"
                            : "text-muted-foreground group-hover:text-foreground"
                        }`}
                      >
                        {step.title}
                      </span>
                      <span className="mt-0.5 text-xs text-muted-foreground tabular-nums">
                        {step.duration}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Active detail panel */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.id}
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.3,
                ease: EASE_OUT_EXPO,
              }}
              className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand/10 text-brand">
                    <ActiveIcon aria-hidden="true" className="h-4.5 w-4.5" />
                  </span>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                    {activeStep.phase}
                  </span>
                  <span className="rounded-full bg-secondary px-2.5 py-0.5 font-mono text-[11px] font-medium text-secondary-foreground tabular-nums">
                    {activeStep.duration}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-card-foreground">
                  {activeStep.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {activeStep.summary}
                </p>

                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3.5 py-1.5 text-xs font-medium text-foreground">
                  <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
                  Exit gate: {activeStep.checkpoint}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-muted/40 p-5 lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Key outputs
                </p>
                <ul className="mt-4 space-y-3">
                  {activeStep.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-sm text-card-foreground"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/12 text-brand">
                        <Check aria-hidden="true" className="h-3 w-3" />
                      </span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default ProcessJourneyRail;
