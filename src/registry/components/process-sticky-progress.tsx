"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  FileCheck2,
  Gauge,
  GitBranch,
  Target,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export type StickyStepIconKey =
  | "target"
  | "workflow"
  | "git"
  | "file"
  | "gauge";

const ICON_MAP: Record<StickyStepIconKey, LucideIcon> = {
  target: Target,
  workflow: Workflow,
  git: GitBranch,
  file: FileCheck2,
  gauge: Gauge,
};

export interface StickyProgressStep {
  id: string;
  number: string;
  title: string;
  duration: string;
  owner: string;
  description: string;
  deliverables: string[];
  icon: StickyStepIconKey;
}

export interface ProcessStickyProgressProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  steps?: StickyProgressStep[];
  className?: string;
}

const DEFAULT_STEPS: StickyProgressStep[] = [
  {
    id: "align-outcomes",
    number: "01",
    title: "Align on measurable outcomes",
    duration: "Week 1",
    owner: "Product & Stakeholders",
    description:
      "Replace vague wishlists with three concrete targets — latency, conversion, or support deflection — so every downstream decision has a clear tiebreaker.",
    deliverables: [
      "Outcome brief & non-goals",
      "Stakeholder decision log",
      "Baseline metric capture",
    ],
    icon: "target",
  },
  {
    id: "map-flows",
    number: "02",
    title: "Map critical paths & edge states",
    duration: "Week 2",
    owner: "Design & Research",
    description:
      "Diagram the happy path alongside empty states, permission errors, and mobile breakpoints before locking down a single high-fidelity layout.",
    deliverables: [
      "Annotated flow diagrams",
      "Clickable validation prototype",
      "Accessibility checklist",
    ],
    icon: "workflow",
  },
  {
    id: "ship-slices",
    number: "03",
    title: "Ship vertical engineering slices",
    duration: "Weeks 3–4",
    owner: "Frontend & Backend",
    description:
      "Pair clean component primitives with real API contracts from the start, pushing reviewable branches to preview environments every few days.",
    deliverables: [
      "Modular React & API PRs",
      "Automated test coverage",
      "Preview links for async QA",
    ],
    icon: "git",
  },
  {
    id: "harden-release",
    number: "04",
    title: "Harden, document & verify",
    duration: "Week 5",
    owner: "QA & Platform",
    description:
      "Stress-test keyboard focus, dark surface contrast, cold-start speed, and fallback states so launch day stays quiet and predictable.",
    deliverables: [
      "Performance & contrast report",
      "Rollback runbook",
      "Team handoff notes",
    ],
    icon: "file",
  },
  {
    id: "measure-iterate",
    number: "05",
    title: "Measure impact & iterate",
    duration: "Week 6+",
    owner: "Growth & Ops",
    description:
      "Review real cohorts against the original outcome brief, prune friction reported by early adopters, and fold winning patterns into your core system.",
    deliverables: [
      "30-day cohort readout",
      "Prioritized polish backlog",
      "Reusable system updates",
    ],
    icon: "gauge",
  },
];

export function ProcessStickyProgress({
  eyebrow = "End-to-end playbook",
  heading = "Follow every step as the progress track traces along",
  description = "Built for long-form product walkthroughs, onboarding guides, and agency methodologies that deserve calm pacing.",
  steps = DEFAULT_STEPS,
  className = "",
}: ProcessStickyProgressProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 60%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      className={`w-full bg-background py-16 sm:py-24 text-foreground ${className}`}
      aria-labelledby="process-sticky-progress-heading"
    >
      <div
        ref={containerRef}
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Sticky left progress rail */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              {eyebrow}
            </p>
            <h2
              id="process-sticky-progress-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {description}
            </p>

            <div className="mt-10 flex gap-5">
              {/* Vertical scroll track */}
              <div
                aria-hidden="true"
                className="relative w-1 shrink-0 overflow-hidden rounded-full bg-border"
              >
                {prefersReducedMotion ? (
                  <div className="h-full w-full bg-brand" />
                ) : (
                  <motion.div
                    className="h-full w-full origin-top rounded-full bg-brand"
                    style={{ scaleY: smoothProgress }}
                  />
                )}
              </div>

              <nav aria-label="Process steps" className="flex-1 space-y-3 py-0.5">
                {steps.map((step) => (
                  <a
                    key={step.id}
                    href={`#sticky-step-${step.id}`}
                    className="group flex items-baseline gap-3 rounded-lg px-2 py-1 text-sm transition-colors hover:bg-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="font-mono text-xs font-semibold tabular-nums text-brand">
                      {step.number}
                    </span>
                    <span className="font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                      {step.title}
                    </span>
                  </a>
                ))}
              </nav>
            </div>
          </div>

          {/* Right numbered step blocks */}
          <div className="space-y-6 lg:col-span-7">
            {steps.map((step, index) => {
              const Icon = ICON_MAP[step.icon];

              return (
                <motion.article
                  key={step.id}
                  id={`sticky-step-${step.id}`}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 20 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.48,
                    delay: prefersReducedMotion ? 0 : Math.min(index * 0.04, 0.16),
                    ease: EASE_OUT_EXPO,
                  }}
                  className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand tabular-nums">
                          Step {step.number}
                        </span>
                        <p className="text-xs text-muted-foreground">
                          Lead: {step.owner}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 font-mono text-[11px] font-medium text-secondary-foreground tabular-nums">
                      <Clock aria-hidden="true" className="h-3 w-3" />
                      {step.duration}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-card-foreground sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {step.description}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-border pt-5 sm:grid-cols-3">
                    {step.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs font-medium text-card-foreground"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProcessStickyProgress;
