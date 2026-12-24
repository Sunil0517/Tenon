"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Gauge, Layers, Sparkles } from "lucide-react";

export interface RevealStep {
  id: string;
  index: string;
  title: string;
  summary: string;
  metric: string;
}

export interface GradientLineRevealProps {
  /** Small uppercase eyebrow above the section title. */
  eyebrow?: string;
  /** Primary editorial heading. */
  title?: string;
  /** Supporting intro copy. */
  description?: string;
  /** Sequential milestone items aligned beside the animated gradient hairline. */
  steps?: RevealStep[];
  /** Local image path displayed in the sticky product plate. */
  imageSrc?: string;
  /** Accessible alt text for the product plate image. */
  imageAlt?: string;
  /** Additional class names applied to the outer section container. */
  className?: string;
}

const DEFAULT_STEPS: RevealStep[] = [
  {
    id: "ingest",
    index: "01",
    title: "Capture structured signals",
    summary:
      "Stream telemetry, release events, and customer activity into a single typed timeline with zero manual tagging.",
    metric: "1.4M events / min",
  },
  {
    id: "normalize",
    index: "02",
    title: "Correlate across environments",
    summary:
      "Automatic trace stitching pairs front-end regressions directly with the pull request and region rollout that triggered them.",
    metric: "99.94% attribution",
  },
  {
    id: "decide",
    index: "03",
    title: "Surface calm, ranked briefs",
    summary:
      "High-signal digest cards replace noisy alert walls so teams spot latency shifts before customers feel them.",
    metric: "-62% triage time",
  },
  {
    id: "ship",
    index: "04",
    title: "Verify every rollout live",
    summary:
      "Canary comparisons track p95 latency and conversion deltas side by side as traffic promotes globally.",
    metric: "40ms p95 check",
  },
];

const STEP_ICONS = [Layers, Gauge, Sparkles, CheckCircle2];

export function GradientLineReveal({
  eyebrow = "Editorial Timeline",
  title = "Progress traced with architectural precision",
  description = "As you scroll through each stage—or select a milestone directly—the gradient hairline illuminates the active capability alongside the live product plate.",
  steps = DEFAULT_STEPS,
  imageSrc = "/media/features/analytics-dashboard.svg",
  imageAlt = "Analytics dashboard interface showing latency trends and regional rollout metrics",
  className = "",
}: GradientLineRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const activeStep = steps[selectedIndex] ?? steps[0];

  return (
    <section
      ref={containerRef}
      className={`relative overflow-hidden rounded-xl border border-border bg-card p-6 sm:p-10 ${className}`}
    >
      <div className="mb-10 max-w-2xl space-y-3">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-brand">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {eyebrow}
        </span>
        <h2 className="text-balance text-2xl font-semibold tracking-tight text-card-foreground sm:text-4xl">
          {title}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{description}</p>
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
        {/* Vertical hairline + milestone stack */}
        <div className="relative pl-8">
          {/* Static background guide rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-px bg-border"
          />

          {/* Scroll-linked animated gradient hairline */}
          <motion.div
            aria-hidden="true"
            style={
              prefersReduced
                ? { scaleY: 1 }
                : { scaleY: smoothProgress, transformOrigin: "top center" }
            }
            className="absolute bottom-2 left-[10.5px] top-2 w-[2px] rounded-full bg-gradient-to-b from-brand via-sky-500 to-teal-400"
          />

          <div className="space-y-4">
            {steps.map((step, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              const isSelected = idx === selectedIndex;
              return (
                <motion.button
                  key={step.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  initial={prefersReduced ? false : { opacity: 0.72, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className={`group relative block w-full rounded-xl border p-4 text-left transition-all sm:p-5 ${
                    isSelected
                      ? "border-brand/55 bg-background shadow-sm"
                      : "border-border/80 bg-background/50 hover:border-foreground/20 hover:bg-background"
                  }`}
                >
                  {/* Milestone dot aligned onto the hairline */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[27px] top-6 h-3 w-3 rounded-full border-2 transition-colors ${
                      isSelected
                        ? "border-brand bg-brand shadow-[0_0_0_4px_color-mix(in_srgb,var(--brand)_20%,transparent)]"
                        : "border-border bg-card group-hover:border-brand/60"
                    }`}
                  />

                  <div className="mb-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-md border ${
                          isSelected
                            ? "border-brand/35 bg-brand/10 text-brand"
                            : "border-border bg-card text-muted-foreground"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">{step.index}</span>
                    </div>
                    <span className="rounded-full border border-border bg-card px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground">
                      {step.metric}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {step.summary}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Sticky product plate */}
        <div className="lg:sticky lg:top-8">
          <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                <span className="font-mono text-xs font-medium text-foreground">
                  {activeStep ? `${activeStep.index} · ${activeStep.title}` : "Live Workspace"}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                Plate
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </div>

            <div className="relative bg-muted/40 p-4">
              <div className="overflow-hidden rounded-xl border border-border/80 bg-card">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>

            {activeStep && (
              <motion.div
                key={activeStep.id}
                initial={prefersReduced ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className="flex items-center justify-between gap-4 border-t border-border bg-card/80 px-4 py-3"
              >
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {activeStep.summary}
                </p>
                <span className="shrink-0 rounded-md bg-brand/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-brand">
                  {activeStep.metric}
                </span>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default GradientLineReveal;
