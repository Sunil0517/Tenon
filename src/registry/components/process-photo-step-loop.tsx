"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export interface PhotoLoopStep {
  id: string;
  number: string;
  title: string;
  caption: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ProcessPhotoStepLoopProps {
  eyebrow?: string;
  heading?: string;
  steps?: PhotoLoopStep[];
  intervalMs?: number;
  autoPlay?: boolean;
  className?: string;
}

const DEFAULT_STEPS: PhotoLoopStep[] = [
  {
    id: "capture",
    number: "01",
    title: "Capture field context",
    caption: "On-site interviews & system audit",
    summary:
      "Gather real operator workflows, edge-case screenshots, and existing spreadsheets into a single shared briefing room.",
    imageSrc: "/media/features/feature-01.webp",
    imageAlt: "Designers reviewing workflow notes and screens around a studio table",
  },
  {
    id: "prototype",
    number: "02",
    title: "Prototype rapidly",
    caption: "Interactive flows in real data",
    summary:
      "Test high-risk interactions early with realistic payloads so teams resolve layout tradeoffs before engineering commits.",
    imageSrc: "/media/features/feature-02.webp",
    imageAlt: "Product team collaborating over a laptop displaying an interface prototype",
  },
  {
    id: "refine",
    number: "03",
    title: "Refine craft & speed",
    caption: "Performance & accessibility pass",
    summary:
      "Verify keyboard navigation, responsive breakpoints, dark surface contrast, and rendering speed across every viewport.",
    imageSrc: "/media/features/feature-03.webp",
    imageAlt: "Focused studio workspace illustrating detailed interface polish",
  },
  {
    id: "ship",
    number: "04",
    title: "Ship with clarity",
    caption: "Guided rollout & playbooks",
    summary:
      "Deliver annotated component guides, live monitoring hooks, and phased release checklists so adoption climbs steadily.",
    imageSrc: "/media/features/feature-04.webp",
    imageAlt: "Teammates reviewing launch metrics and release checklists together",
  },
];

export function ProcessPhotoStepLoop({
  eyebrow = "Workflow reel",
  heading = "See every chapter of our studio cadence",
  steps = DEFAULT_STEPS,
  intervalMs = 5200,
  autoPlay = true,
  className = "",
}: ProcessPhotoStepLoopProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(autoPlay);

  const shouldCycle = isPlaying && !prefersReducedMotion && steps.length > 1;

  useEffect(() => {
    if (!shouldCycle) {
      return;
    }

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, intervalMs);

    return () => window.clearTimeout(timer);
  }, [activeIndex, intervalMs, shouldCycle, steps.length]);

  const activeStep = steps[activeIndex] ?? steps[0];
  if (!activeStep) {
    return null;
  }

  return (
    <section
      className={`w-full bg-background py-16 sm:py-24 text-foreground ${className}`}
      aria-labelledby="process-photo-loop-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              {eyebrow}
            </p>
            <h2
              id="process-photo-loop-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              {heading}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            disabled={Boolean(prefersReducedMotion)}
            aria-pressed={isPlaying}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-card-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {shouldCycle ? (
              <>
                <Pause aria-hidden="true" className="h-3.5 w-3.5" />
                Pause reel
              </>
            ) : (
              <>
                <Play aria-hidden="true" className="h-3.5 w-3.5" />
                {prefersReducedMotion ? "Auto-play paused" : "Play reel"}
              </>
            )}
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Editorial photo stage */}
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card lg:col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden bg-muted">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeStep.id}
                  src={activeStep.imageSrc}
                  alt={activeStep.imageAlt}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 1.04 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.99 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.55,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 tabular-nums">
                    Step {activeStep.number} of 0{steps.length}
                  </span>
                  <p className="mt-1 text-base font-medium text-white sm:text-lg">
                    {activeStep.caption}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Step selector stack with active progress line */}
          <div className="flex flex-col justify-between gap-3 lg:col-span-5">
            {steps.map((step, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-current={isActive ? "step" : undefined}
                  className={`relative flex-1 overflow-hidden rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-5 ${
                    isActive
                      ? "border-brand/40 bg-card shadow-sm"
                      : "border-border bg-muted/30 hover:bg-muted/60"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`mt-0.5 font-mono text-xs font-semibold tabular-nums ${
                        isActive ? "text-brand" : "text-muted-foreground"
                      }`}
                    >
                      {step.number}
                    </span>
                    <div className="min-w-0">
                      <span className="block text-base font-semibold text-card-foreground">
                        {step.title}
                      </span>
                      <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">
                        {step.summary}
                      </span>
                    </div>
                  </div>

                  {/* Bottom progress indicator */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-border/60"
                  >
                    {isActive && (
                      <motion.div
                        key={`${step.id}-${shouldCycle ? "run" : "stop"}`}
                        className="h-full origin-left bg-brand"
                        initial={{ scaleX: shouldCycle ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={
                          shouldCycle
                            ? { duration: intervalMs / 1000, ease: "linear" }
                            : { duration: 0 }
                        }
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProcessPhotoStepLoop;
