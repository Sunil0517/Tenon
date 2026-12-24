"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  BarChart3,
  Layers,
  Search,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export type RisingStepIconKey = "search" | "layers" | "sparkles" | "chart";

const ICON_MAP: Record<RisingStepIconKey, LucideIcon> = {
  search: Search,
  layers: Layers,
  sparkles: Sparkles,
  chart: BarChart3,
};

export interface RisingProcessStep {
  id: string;
  number: string;
  title: string;
  duration: string;
  description: string;
  metric: string;
  icon: RisingStepIconKey;
}

export interface ProcessRisingStepsProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  steps?: RisingProcessStep[];
  className?: string;
}

const DEFAULT_STEPS: RisingProcessStep[] = [
  {
    id: "diagnose",
    number: "01",
    title: "Diagnose",
    duration: "Week 1",
    description:
      "Benchmark current funnel drop-offs, latency hotspots, and manual bottlenecks across teams.",
    metric: "Audit scorecard",
    icon: "search",
  },
  {
    id: "structure",
    number: "02",
    title: "Structure",
    duration: "Week 2",
    description:
      "Unify information architecture, reusable components, and API contracts into a crisp blueprint.",
    metric: "Shared spec",
    icon: "layers",
  },
  {
    id: "accelerate",
    number: "03",
    title: "Accelerate",
    duration: "Weeks 3–4",
    description:
      "Build modular slices in parallel with live staging previews and tight feedback loops.",
    metric: "Weekly releases",
    icon: "sparkles",
  },
  {
    id: "compound",
    number: "04",
    title: "Compound",
    duration: "Ongoing",
    description:
      "Track real adoption cohorts, double down on high-leverage flows, and retire unused complexity.",
    metric: "Verified ROI",
    icon: "chart",
  },
];

const DESKTOP_OFFSETS = [
  "lg:mt-24",
  "lg:mt-16",
  "lg:mt-8",
  "lg:mt-0",
] as const;

export function ProcessRisingSteps({
  eyebrow = "Compounding momentum",
  heading = "Each stage builds directly on the one before it",
  description = "A stepped sequence designed to reduce early ambiguity and convert careful discovery into lasting operational velocity.",
  steps = DEFAULT_STEPS,
  className = "",
}: ProcessRisingStepsProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className={`w-full bg-background py-16 sm:py-24 text-foreground ${className}`}
      aria-labelledby="process-rising-steps-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            {eyebrow}
          </p>
          <h2
            id="process-rising-steps-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        <div className="relative mt-14">
          {/* Subtle ascending hairline on desktop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 -top-6 hidden h-28 w-full text-border lg:block"
          >
            <line
              x1="40"
              y1="108"
              x2="1160"
              y2="12"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
          </svg>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
            {steps.map((step, index) => {
              const Icon = ICON_MAP[step.icon];
              const offsetClass =
                DESKTOP_OFFSETS[Math.min(index, DESKTOP_OFFSETS.length - 1)];

              return (
                <motion.article
                  key={step.id}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 28 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.52,
                    delay: prefersReducedMotion ? 0 : index * 0.08,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={`group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-brand/40 ${offsetClass}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-2xl font-semibold tracking-tight text-muted-foreground/40 tabular-nums transition-colors group-hover:text-brand/70">
                        {step.number}
                      </span>
                    </div>

                    <p className="mt-5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                      {step.duration}
                    </p>
                    <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-card-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                    <span className="text-xs font-medium text-muted-foreground">
                      Outcome
                    </span>
                    <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                      {step.metric}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProcessRisingSteps;
