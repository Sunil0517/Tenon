"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export interface KineticStoryItem {
  id: string;
  index: string;
  value: string;
  unit?: string;
  heading: string;
  body: string;
  footnote: string;
}

export interface StatsKineticStoryProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  stories?: KineticStoryItem[];
  className?: string;
}

const DEFAULT_STORIES: KineticStoryItem[] = [
  {
    id: "deploys",
    index: "01",
    value: "42M",
    unit: "+",
    heading: "Zero-downtime builds shipped annually",
    body: "Engineering teams rely on deterministic pipelines that promote previews directly to global edge nodes without manual rollback scripts.",
    footnote: "Trailing 12 months · All regions",
  },
  {
    id: "latency",
    index: "02",
    value: "18",
    unit: "ms",
    heading: "Median time to first byte globally",
    body: "State stays close to every user across 38 points of presence, cutting cold-start stalls from interactive product flows.",
    footnote: "Measured p50 across 2.1B daily requests",
  },
  {
    id: "efficiency",
    index: "03",
    value: "6.4",
    unit: "x",
    heading: "Faster release cadence after onboarding",
    body: "Replacing brittle staging queues with ephemeral environments lets product squads ship small, verifiable increments every afternoon.",
    footnote: "Median across 480 migrated orgs",
  },
  {
    id: "reliability",
    index: "04",
    value: "99.99",
    unit: "%",
    heading: "Verified uptime across core control planes",
    body: "Multi-region failover and automated canary scoring isolate faulty deployments before customer-facing traffic notices a blip.",
    footnote: "Independently audited SLA window",
  },
];

interface StoryRowProps {
  item: KineticStoryItem;
  prefersReducedMotion: boolean | null;
}

function StoryRow({ item, prefersReducedMotion }: StoryRowProps) {
  const rowRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });

  const numeralY = useTransform(scrollYProgress, [0, 0.5, 1], [36, 0, -28]);
  const copyOpacity = useTransform(scrollYProgress, [0.08, 0.35, 0.85, 1], [0.35, 1, 1, 0.45]);

  return (
    <article
      ref={rowRef}
      className="relative grid grid-cols-1 gap-6 border-t border-border py-14 sm:py-20 md:grid-cols-12 md:items-center md:gap-10"
    >
      <div className="md:col-span-6 lg:col-span-7">
        <div className="mb-4 flex items-center gap-3">
          <span className="font-mono text-xs text-brand tabular-nums">{item.index}</span>
          <span className="h-px w-8 bg-border" aria-hidden="true" />
          <span className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            {item.footnote}
          </span>
        </div>

        <motion.div
          style={prefersReducedMotion ? undefined : { y: numeralY }}
          className="flex items-baseline gap-1 will-change-transform"
        >
          <span className="text-6xl font-semibold leading-none tracking-[-0.045em] text-foreground tabular-nums sm:text-7xl lg:text-[6.25rem]">
            {item.value}
          </span>
          {item.unit && (
            <span className="text-3xl font-medium tracking-tight text-brand tabular-nums sm:text-4xl lg:text-5xl">
              {item.unit}
            </span>
          )}
        </motion.div>
      </div>

      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: copyOpacity }}
        className="md:col-span-6 lg:col-span-5"
      >
        <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
          {item.heading}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {item.body}
        </p>
      </motion.div>
    </article>
  );
}

export function StatsKineticStory({
  eyebrow = "Impact Narrative",
  title = "Scale measured in outcomes, not vanity counters",
  subtitle = "Scroll through the operating benchmarks that compound as engineering teams standardize on a single delivery fabric.",
  stories = DEFAULT_STORIES,
  className = "",
}: StatsKineticStoryProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"],
  });

  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={containerRef}
      className={`w-full bg-background py-16 text-foreground sm:py-24 ${className}`.trim()}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-brand">
              {eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {title}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground tabular-nums">
            <span>01</span>
            <span className="h-px w-6 bg-border" aria-hidden="true" />
            <span>{String(stories.length).padStart(2, "0")}</span>
          </div>
        </div>

        <div className="relative md:pl-10">
          {/* Vertical scroll-linked progress rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-0 top-6 hidden w-px bg-border md:block"
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? { scaleY: 1, originY: 0 }
                  : { scaleY: railScaleY, originY: 0 }
              }
              className="h-full w-full bg-brand"
            />
          </div>

          <div className="border-b border-border">
            {stories.map((item) => (
              <StoryRow
                key={item.id}
                item={item}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default StatsKineticStory;
