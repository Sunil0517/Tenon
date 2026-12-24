"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

export interface HorizontalChapterItem {
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
  points: string[];
  metric: string;
  metricCaption: string;
  image: string;
  imageAlt: string;
}

export interface FeatureHorizontalChaptersProps {
  eyebrow?: string;
  heading?: string;
  chapters?: HorizontalChapterItem[];
  className?: string;
}

const DEFAULT_CHAPTERS: HorizontalChapterItem[] = [
  {
    id: "measure",
    number: "01",
    label: "Analytics",
    title: "See revenue drivers in real time",
    description:
      "Unify workspace expansion, cohort retention, and trial conversion in a single dashboard that updates straight from your warehouse.",
    points: [
      "Side-by-side baseline comparisons across every window",
      "One-click segment slicing without SQL edits",
      "Shareable saved views with scheduled summaries",
    ],
    metric: "+18.4%",
    metricCaption: "Net revenue lift tracked live",
    image: "/media/features/analytics-dashboard.svg",
    imageAlt: "Revenue analytics dashboard displaying KPI cards and growth spline chart",
  },
  {
    id: "automate",
    number: "02",
    label: "Workflows",
    title: "Turn manual handoffs into clear graphs",
    description:
      "Compose triggers, conditional gates, and human approvals inside a structured canvas that stays legible as processes grow.",
    points: [
      "Branching policies with instant dry-run simulation",
      "Signed reviewer trails attached to every execution",
      "Automatic retry strategies for downstream webhooks",
    ],
    metric: "142 ms",
    metricCaption: "Average action dispatch latency",
    image: "/media/features/workflow-canvas.svg",
    imageAlt: "Workflow canvas showing connected trigger, condition, and approval nodes",
  },
  {
    id: "systemize",
    number: "03",
    label: "Tokens",
    title: "Ship consistent UI across every surface",
    description:
      "Publish color scales, typography rhythms, and spacing tokens once so product teams build light and dark themes with zero guesswork.",
    points: [
      "Accessible contrast ratios verified automatically",
      "Semantic CSS variables ready for Tailwind v4",
      "Versioned token releases with inline diffs",
    ],
    metric: "100%",
    metricCaption: "Theme parity across light & dark",
    image: "/media/features/design-tokens.svg",
    imageAlt: "Design token reference card displaying typography and color swatches",
  },
  {
    id: "scale",
    number: "04",
    label: "Reliability",
    title: "Observe every endpoint under real load",
    description:
      "Spot p95 latency drift and throughput spikes instantly with structured request histograms and live route health tables.",
    points: [
      "Percentile sparklines grouped by API version",
      "Region-aware error tracking across 18 PoPs",
      "SLO alerts routed before customer impact",
    ],
    metric: "99.98%",
    metricCaption: "Rolling 30-day API uptime",
    image: "/media/features/api-metrics.svg",
    imageAlt: "API latency console with p50, p95, and p99 sparklines",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function FeatureHorizontalChapters({
  eyebrow = "How It Flows",
  heading = "Four chapters from signal to global scale",
  chapters = DEFAULT_CHAPTERS,
  className = "",
}: FeatureHorizontalChaptersProps) {
  const prefersReducedMotion = useReducedMotion();
  const safeChapters = chapters.length > 0 ? chapters : DEFAULT_CHAPTERS;

  const [[activeIndex, direction], setSlide] = React.useState<[number, number]>([0, 0]);
  const clampedIndex = Math.min(activeIndex, safeChapters.length - 1);
  const current = safeChapters[clampedIndex] ?? DEFAULT_CHAPTERS[0];

  const selectChapter = (nextIndex: number) => {
    if (nextIndex === clampedIndex) return;
    const bounded = (nextIndex + safeChapters.length) % safeChapters.length;
    setSlide([bounded, nextIndex > clampedIndex ? 1 : -1]);
  };

  return (
    <section
      className={`w-full overflow-hidden bg-background py-20 text-foreground md:py-28 ${className}`.trim()}
      aria-label={heading}
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Heading Row */}
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-xs font-medium tracking-wider text-brand uppercase">
              {eyebrow}
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {heading}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => selectChapter(clampedIndex - 1)}
              aria-label="Previous chapter"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => selectChapter(clampedIndex + 1)}
              aria-label="Next chapter"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal Chapter Tabs */}
        <div
          role="tablist"
          aria-label="Product chapters"
          className="mb-8 grid grid-cols-2 gap-2 border-b border-border sm:grid-cols-4"
        >
          {safeChapters.map((chapter, idx) => {
            const isActive = idx === clampedIndex;
            return (
              <button
                key={chapter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectChapter(idx)}
                className={`relative flex items-center gap-2.5 px-2 pt-2 pb-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span
                  className={`font-mono text-xs font-semibold tabular-nums ${
                    isActive ? "text-brand" : "text-muted-foreground"
                  }`}
                >
                  {chapter.number}
                </span>
                <span className="truncate text-sm font-medium">{chapter.label}</span>

                {isActive && (
                  <motion.span
                    layoutId="horizontal-chapter-indicator"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 360, damping: 30 }
                    }
                    className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-brand"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Animated Chapter Panel */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              role="tabpanel"
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, x: direction >= 0 ? 36 : -36 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction >= 0 ? -36 : 36 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.3, ease: EASE_OUT }
              }
              className="grid items-stretch lg:grid-cols-12"
            >
              {/* Copy Side */}
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 font-mono text-[11px] font-medium text-muted-foreground">
                    <span className="text-brand">{current.number}</span>
                    <span>{current.label}</span>
                  </div>

                  <h3 className="mt-5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {current.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {current.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {current.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-foreground"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-border pt-5">
                  <p className="font-mono text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                    {current.metric}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {current.metricCaption}
                  </p>
                </div>
              </div>

              {/* Media Side */}
              <div className="border-t border-border bg-muted/40 p-4 sm:p-6 lg:col-span-7 lg:border-t-0 lg:border-l">
                <div className="h-full overflow-hidden rounded-xl border border-border bg-background">
                  <img
                    src={current.image}
                    alt={current.imageAlt}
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

export default FeatureHorizontalChapters;
