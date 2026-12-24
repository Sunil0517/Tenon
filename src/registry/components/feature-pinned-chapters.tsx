"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export interface PinnedChapterItem {
  id: string;
  chapter: string;
  eyebrow: string;
  title: string;
  description: string;
  highlight: string;
  imageSrc: string;
  imageAlt: string;
  caption: string;
}

export interface FeaturePinnedChaptersProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  chapters?: PinnedChapterItem[];
  className?: string;
}

const DEFAULT_CHAPTERS: PinnedChapterItem[] = [
  {
    id: "define",
    chapter: "01",
    eyebrow: "Foundation",
    title: "Codify decisions as reusable system tokens",
    description:
      "Start with a crisp vocabulary of color roles, typographic ramps, and spacing primitives so every contributor builds from identical building blocks instead of improvised guesses.",
    highlight: "Single token graph synced across web and docs",
    imageSrc: "/media/features/design-tokens.svg",
    imageAlt:
      "Layered design system cards illustrating typography scale, color swatches, and spacing primitives",
    caption: "Chapter 01 — Semantic Token Layer",
  },
  {
    id: "orchestrate",
    chapter: "02",
    eyebrow: "Automation",
    title: "Connect approvals and hand-offs on one canvas",
    description:
      "Map review gates, conditional branches, and webhook triggers visually so teams see every dependency before changes reach production traffic.",
    highlight: "Deterministic dry-run checks before publishing",
    imageSrc: "/media/features/workflow-canvas.svg",
    imageAlt:
      "Connected workflow automation board with branching nodes and inspector sidebar",
    caption: "Chapter 02 — Visual Flow Orchestration",
  },
  {
    id: "measure",
    chapter: "03",
    eyebrow: "Telemetry",
    title: "Verify every launch against real user outcomes",
    description:
      "Pair shipping milestones with live cohort curves, latency percentiles, and retention signals so post-launch reviews rely on shared evidence rather than anecdotes.",
    highlight: "Real-time expansion and error budget snapshots",
    imageSrc: "/media/features/analytics-dashboard.svg",
    imageAlt:
      "Analytics dashboard interface displaying revenue KPIs, expansion chart, and segment breakdown",
    caption: "Chapter 03 — Continuous Outcome Tracking",
  },
  {
    id: "refine",
    chapter: "04",
    eyebrow: "Craft",
    title: "Iterate quietly inside focused review workspaces",
    description:
      "Gather crisp feedback tied straight to live builds, archive stale debates automatically, and keep long-term product quality compounding across every release cycle.",
    highlight: "Structured decision history attached to every milestone",
    imageSrc: "/media/features/feature-02.webp",
    imageAlt: "Minimal white desk with a computer monitor in calm natural daylight",
    caption: "Chapter 04 — Calm Iterative Craft",
  },
];

export function FeaturePinnedChapters({
  eyebrow = "Editorial Walkthrough",
  title = "Four chapters from blueprint to shipped craft",
  description = "Scroll through each chapter on the left while the pinned frame updates in step. Select any chapter directly to jump straight to its preview.",
  chapters = DEFAULT_CHAPTERS,
  className = "",
}: FeaturePinnedChaptersProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const elements = itemRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-chapter-index"));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: 0.1,
      }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [chapters.length]);

  const activeChapter = chapters[activeIndex] ?? chapters[0];
  if (!activeChapter) return null;

  return (
    <section
      className={`bg-background text-foreground w-full py-20 sm:py-28 ${className}`}
      aria-labelledby="feature-pinned-chapters-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-brand mb-3 text-xs font-semibold tracking-[0.14em] uppercase">
            {eyebrow}
          </p>
          <h2
            id="feature-pinned-chapters-heading"
            className="text-foreground text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
          >
            {title}
          </h2>
          <p className="text-muted-foreground mt-4 text-base leading-relaxed text-pretty sm:text-lg">
            {description}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Scrolling chapter column */}
          <div className="space-y-8 lg:col-span-5 lg:space-y-10">
            {chapters.map((chapter, index) => {
              const isActive = index === activeIndex;
              return (
                <article
                  key={chapter.id}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  data-chapter-index={index}
                  onClick={() => setActiveIndex(index)}
                  className={`cursor-pointer rounded-2xl border p-6 transition-all duration-300 lg:min-h-[260px] lg:p-7 ${
                    isActive
                      ? "border-brand/40 bg-card shadow-sm"
                      : "border-border bg-muted/25 opacity-80 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isActive ? "text-brand" : "text-muted-foreground"
                      }`}
                    >
                      CHAPTER {chapter.chapter}
                    </span>
                    <span className="border-border bg-background text-muted-foreground rounded-full border px-2.5 py-0.5 text-[11px] font-medium">
                      {chapter.eyebrow}
                    </span>
                  </div>

                  <h3 className="text-foreground mt-5 text-xl font-semibold tracking-tight text-balance sm:text-2xl">
                    {chapter.title}
                  </h3>
                  <p className="text-muted-foreground mt-3 text-sm leading-relaxed sm:text-base">
                    {chapter.description}
                  </p>

                  <div className="text-foreground/90 mt-6 flex items-center gap-2 border-t border-border/80 pt-4 text-xs font-medium">
                    <ArrowRight
                      className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                        isActive
                          ? "text-brand translate-x-0.5"
                          : "text-muted-foreground"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{chapter.highlight}</span>
                  </div>

                  {/* Mobile inline visual */}
                  <div className="border-border bg-muted/40 mt-6 overflow-hidden rounded-xl border p-2 lg:hidden">
                    <img
                      src={chapter.imageSrc}
                      alt={chapter.imageAlt}
                      className="aspect-[16/10] w-full rounded-lg object-cover"
                      loading="lazy"
                    />
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sticky preview frame (desktop) */}
          <div className="hidden lg:sticky lg:top-24 lg:col-span-7 lg:block">
            <div className="border-border bg-muted/40 overflow-hidden rounded-2xl border p-4">
              <div className="border-border bg-card overflow-hidden rounded-xl border shadow-sm">
                <div className="border-border bg-muted/35 flex items-center justify-between border-b px-5 py-3">
                  <span className="text-muted-foreground font-mono text-[11px] tracking-wide uppercase">
                    {activeChapter.caption}
                  </span>
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {chapters.map((chapter, idx) => (
                      <button
                        key={chapter.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Show chapter ${chapter.chapter}`}
                        className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                          idx === activeIndex
                            ? "bg-brand w-6"
                            : "bg-border hover:bg-muted-foreground/50 w-1.5"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="relative aspect-[16/11] w-full overflow-hidden bg-muted/20">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeChapter.id}
                      src={activeChapter.imageSrc}
                      alt={activeChapter.imageAlt}
                      initial={
                        shouldReduceMotion
                          ? false
                          : { opacity: 0, y: 12, scale: 0.985 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -10, scale: 0.99 }
                      }
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>

                <div className="border-border flex items-center justify-between gap-4 border-t px-5 py-4">
                  <p className="text-foreground text-sm font-medium">
                    {activeChapter.highlight}
                  </p>
                  <span className="text-muted-foreground font-mono text-xs tabular-nums">
                    {activeChapter.chapter} / 0{chapters.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturePinnedChapters;
