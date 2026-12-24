"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ChevronDown } from "lucide-react";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export interface ProcessAccordionStep {
  id: string;
  number: string;
  label: string;
  title: string;
  summary: string;
  duration: string;
  deliverables: string[];
  metricLabel: string;
  metricValue: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ProcessAccordionShowcaseProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  steps?: ProcessAccordionStep[];
  defaultActiveId?: string;
  className?: string;
}

const DEFAULT_STEPS: ProcessAccordionStep[] = [
  {
    id: "discovery",
    number: "01",
    label: "Map & align",
    title: "Workflow discovery",
    summary:
      "We shadow real operator sessions, trace handoffs across tools, and document where cycle time leaks before sketching a single interface.",
    duration: "Week 1",
    deliverables: ["Service blueprint", "Bottleneck audit", "Success rubric"],
    metricLabel: "Typical time saved",
    metricValue: "38% faster intake",
    imageSrc: "/media/features/workflow-canvas.svg",
    imageAlt: "Node-based workflow canvas illustrating automated handoffs and routing steps",
  },
  {
    id: "systems",
    number: "02",
    label: "Architect",
    title: "Design token foundation",
    summary:
      "Typography, surface elevation, spacing ramps, and accessible color pairings are encoded into reusable tokens shared directly by engineering.",
    duration: "Week 2",
    deliverables: ["Token schema", "Component states", "Dark mode matrix"],
    metricLabel: "UI consistency",
    metricValue: "96% token coverage",
    imageSrc: "/media/features/design-tokens.svg",
    imageAlt: "Design system token board displaying color ramps, spacing scale, and typography rules",
  },
  {
    id: "integration",
    number: "03",
    label: "Instrument",
    title: "API & telemetry wiring",
    summary:
      "Production endpoints are wrapped with typed contracts, latency budgets, and structured event logging so every screen ships observable on day one.",
    duration: "Weeks 3–4",
    deliverables: ["Typed API layer", "Error budgets", "Alert runbooks"],
    metricLabel: "Median response",
    metricValue: "42 ms p50 latency",
    imageSrc: "/media/features/api-metrics.svg",
    imageAlt: "API telemetry dashboard showing endpoint latency percentiles and request volume",
  },
  {
    id: "launch",
    number: "04",
    label: "Verify",
    title: "Rollout & outcome tracking",
    summary:
      "Coordinated staged releases pair feature flags with live adoption cohorts so teams confirm business impact and tune quickly post-launch.",
    duration: "Week 5",
    deliverables: ["Cohort dashboard", "QA sign-off", "Handoff handbook"],
    metricLabel: "Activation lift",
    metricValue: "+24% week-one retention",
    imageSrc: "/media/features/analytics-dashboard.svg",
    imageAlt: "Analytics dashboard tracking post-launch activation cohorts and conversion trends",
  },
];

export function ProcessAccordionShowcase({
  eyebrow = "How we work",
  heading = "Four deliberate stages from discovery to measurable launch",
  description = "Inspect each phase to see the artifacts produced, realistic pacing, and the operating view your team unlocks along the way.",
  steps = DEFAULT_STEPS,
  defaultActiveId,
  className = "",
}: ProcessAccordionShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const initialId =
    defaultActiveId && steps.some((step) => step.id === defaultActiveId)
      ? defaultActiveId
      : steps[0]?.id ?? "";
  const [activeId, setActiveId] = useState<string>(initialId);

  const activeStep = steps.find((step) => step.id === activeId) ?? steps[0];

  if (!activeStep) {
    return null;
  }

  return (
    <section
      className={`w-full bg-background py-16 sm:py-24 text-foreground ${className}`}
      aria-labelledby="process-accordion-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            {eyebrow}
          </p>
          <h2
            id="process-accordion-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="divide-y divide-border rounded-2xl border border-border bg-card lg:col-span-5">
            {steps.map((step) => {
              const isActive = step.id === activeStep.id;
              const panelId = `process-panel-${step.id}`;
              const triggerId = `process-trigger-${step.id}`;

              return (
                <div key={step.id} className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="process-accordion-accent"
                      aria-hidden="true"
                      className="absolute bottom-3 left-0 top-3 w-0.5 rounded-full bg-brand"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                    />
                  )}
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={panelId}
                    onClick={() => setActiveId(step.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset sm:px-6"
                  >
                    <div className="flex min-w-0 items-baseline gap-4">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums transition-colors ${
                          isActive ? "text-brand" : "text-muted-foreground"
                        }`}
                      >
                        {step.number}
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                          {step.label}
                        </span>
                        <span className="mt-0.5 block truncate text-base font-semibold text-card-foreground sm:text-lg">
                          {step.title}
                        </span>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className="hidden rounded-full bg-secondary px-2.5 py-0.5 font-mono text-[11px] text-secondary-foreground sm:inline-block">
                        {step.duration}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ${
                          isActive ? "rotate-180 text-brand" : ""
                        }`}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={
                          prefersReducedMotion ? false : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.32,
                          ease: EASE_OUT_EXPO,
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-6 pl-14 pr-6 sm:px-6 sm:pl-14">
                          <p className="text-sm leading-relaxed text-muted-foreground">
                            {step.summary}
                          </p>
                          <ul className="mt-4 flex flex-wrap gap-2">
                            {step.deliverables.map((item) => (
                              <li
                                key={item}
                                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-2.5 py-1 text-xs font-medium text-foreground"
                              >
                                <CheckCircle2
                                  aria-hidden="true"
                                  className="h-3.5 w-3.5 text-brand"
                                />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <div className="flex items-center justify-between border-b border-border bg-muted/40 px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-brand/10 font-mono text-xs font-semibold tabular-nums text-brand">
                    {activeStep.number}
                  </span>
                  <span className="text-sm font-medium text-card-foreground">
                    {activeStep.title}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
                  {activeStep.duration}
                  <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                </span>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/30 p-4 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep.id}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 14, scale: 0.985 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -10, scale: 0.99 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.36,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="h-full w-full overflow-hidden rounded-xl border border-border bg-background"
                  >
                    <img
                      src={activeStep.imageSrc}
                      alt={activeStep.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex flex-col gap-2 border-t border-border bg-card px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    {activeStep.metricLabel}
                  </p>
                  <p className="mt-0.5 text-base font-semibold tabular-nums text-card-foreground">
                    {activeStep.metricValue}
                  </p>
                </div>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {steps.map((step) => (
                    <span
                      key={step.id}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        step.id === activeStep.id
                          ? "w-6 bg-brand"
                          : "w-1.5 bg-border"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProcessAccordionShowcase;
