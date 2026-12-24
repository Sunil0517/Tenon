"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export interface StoryTimelineMilestone {
  id: string;
  date: string;
  phase: string;
  title: string;
  description: string;
  metric?: string;
  imageSrc: string;
  imageAlt: string;
}

export interface FeatureStoryTimelineProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  milestones?: StoryTimelineMilestone[];
  className?: string;
}

const DEFAULT_MILESTONES: StoryTimelineMilestone[] = [
  {
    id: "m1",
    date: "Q1 · 2024",
    phase: "Discovery",
    title: "Started with a quiet studio workspace problem",
    description:
      "Product teams were juggling fragmented status decks, slow staging links, and brittle hand-offs. We prototyped a single readable workspace focused strictly on signal over noise.",
    metric: "14 design partners",
    imageSrc: "/media/features/feature-01.webp",
    imageAlt: "Minimal wooden chair and table in a sunlit architectural room",
  },
  {
    id: "m2",
    date: "Q3 · 2024",
    phase: "Foundation",
    title: "Shipped deterministic preview infrastructure",
    description:
      "Every pull request began spinning up an isolated, shareable environment in seconds—cutting cross-functional QA loops from days down to minutes.",
    metric: "12k previews / wk",
    imageSrc: "/media/features/feature-04.webp",
    imageAlt: "Minimal desk setup with a flat display screen against a neutral wall",
  },
  {
    id: "m3",
    date: "Q2 · 2025",
    phase: "Scale",
    title: "Expanded across global edge clusters and SOC 2",
    description:
      "Enterprise engineering teams adopted our audit trails, customer-managed encryption keys, and regional routing policies across North America, Europe, and APAC.",
    metric: "32 active regions",
    imageSrc: "/media/features/feature-09.webp",
    imageAlt: "Dark laptop resting cleanly on a crisp white studio desk",
  },
  {
    id: "m4",
    date: "Q4 · 2026",
    phase: "Next Chapter",
    title: "Autonomous release guardrails built for calm teams",
    description:
      "Today the platform watches error budgets continuously, rolls back unhealthy canaries automatically, and hands engineers back quiet hours for deep craft.",
    metric: "99.99% SLA",
    imageSrc: "/media/heroes/hero-04.webp",
    imageAlt: "Minimal white and black wooden cabinet in an airy modern interior",
  },
];

export function FeatureStoryTimeline({
  eyebrow = "Product Story",
  title = "Built methodically, one dependable milestone at a time",
  description = "Follow the evolution of the platform from early studio sketches to globally distributed release infrastructure.",
  milestones = DEFAULT_MILESTONES,
  className = "",
}: FeatureStoryTimelineProps) {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      className={`bg-background text-foreground w-full py-20 sm:py-28 ${className}`}
      aria-labelledby="feature-story-timeline-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-brand mb-3 text-xs font-semibold tracking-[0.14em] uppercase">
            {eyebrow}
          </p>
          <h2
            id="feature-story-timeline-heading"
            className="text-foreground text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
          >
            {title}
          </h2>
          <p className="text-muted-foreground mt-4 text-base leading-relaxed text-pretty sm:text-lg">
            {description}
          </p>
        </div>

        <div ref={containerRef} className="relative mt-16 sm:mt-20">
          {/* Base vertical rail */}
          <div
            aria-hidden="true"
            className="bg-border absolute top-0 bottom-0 left-[15px] w-px md:left-1/2 md:-translate-x-1/2"
          />

          {/* Scroll-linked animated fill line */}
          {!shouldReduceMotion ? (
            <motion.div
              aria-hidden="true"
              style={{ scaleY: smoothProgress, transformOrigin: "50% 0%" }}
              className="bg-brand absolute top-0 bottom-0 left-[15px] w-px md:left-1/2 md:-translate-x-1/2"
            />
          ) : null}

          <ol className="space-y-14 sm:space-y-20">
            {milestones.map((milestone, index) => {
              const imageRight = index % 2 === 0;
              return (
                <motion.li
                  key={milestone.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.48,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative grid grid-cols-1 gap-6 pl-10 md:grid-cols-2 md:items-center md:gap-14 md:pl-0"
                >
                  {/* Node marker */}
                  <span
                    aria-hidden="true"
                    className="border-brand bg-background absolute top-1 left-[9px] z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                  >
                    <span className="bg-brand h-1 w-1 rounded-full" />
                  </span>

                  {/* Copy block */}
                  <div
                    className={`${
                      imageRight
                        ? "md:order-1 md:pr-4 md:text-right"
                        : "md:order-2 md:pl-4 md:text-left"
                    }`}
                  >
                    <div
                      className={`flex flex-wrap items-center gap-2.5 ${
                        imageRight ? "md:justify-end" : "md:justify-start"
                      }`}
                    >
                      <span className="text-brand font-mono text-xs font-semibold tracking-wider uppercase tabular-nums">
                        {milestone.date}
                      </span>
                      <span className="border-border bg-muted text-muted-foreground rounded-full border px-2.5 py-0.5 text-[11px] font-medium">
                        {milestone.phase}
                      </span>
                    </div>

                    <h3 className="text-foreground mt-3.5 text-xl font-semibold tracking-tight text-balance sm:text-2xl">
                      {milestone.title}
                    </h3>
                    <p className="text-muted-foreground mt-3 text-sm leading-relaxed sm:text-base">
                      {milestone.description}
                    </p>

                    {milestone.metric ? (
                      <p className="text-foreground mt-4 font-mono text-xs font-semibold tracking-wide uppercase tabular-nums">
                        Milestone: {milestone.metric}
                      </p>
                    ) : null}
                  </div>

                  {/* Visual plate */}
                  <div
                    className={`${
                      imageRight
                        ? "md:order-2 md:pl-4"
                        : "md:order-1 md:pr-4"
                    }`}
                  >
                    <div className="border-border bg-muted/40 overflow-hidden rounded-2xl border p-2.5">
                      <img
                        src={milestone.imageSrc}
                        alt={milestone.imageAlt}
                        className="aspect-[16/10] w-full rounded-xl object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default FeatureStoryTimeline;
