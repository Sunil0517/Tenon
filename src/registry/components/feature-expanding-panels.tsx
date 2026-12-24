"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";

export interface ExpandingPanelItem {
  id: string;
  indexLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  imageSrc: string;
  imageAlt: string;
  href?: string;
}

export interface FeatureExpandingPanelsProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  panels?: ExpandingPanelItem[];
  defaultActiveId?: string;
  className?: string;
}

const DEFAULT_PANELS: ExpandingPanelItem[] = [
  {
    id: "workspace-sync",
    indexLabel: "01",
    eyebrow: "Spatial Collaboration",
    title: "Shared rooms built for deep architectural work",
    description:
      "Gather specs, live prototypes, and threaded engineering notes in quiet focused spaces that keep every contributor aligned across time zones.",
    metric: "4.2×",
    metricLabel: "Faster design critiques",
    imageSrc: "/media/features/feature-05.webp",
    imageAlt: "Modern office space with warm wood paneling and indoor plants",
    href: "#rooms",
  },
  {
    id: "dual-context",
    indexLabel: "02",
    eyebrow: "Multi-Surface Flow",
    title: "Side-by-side reviews without context loss",
    description:
      "Compare staging builds alongside production baselines inside synchronized panes so reviewers catch subtle layout and latency regressions quickly.",
    metric: "68%",
    metricLabel: "Fewer review rounds",
    imageSrc: "/media/features/feature-06.webp",
    imageAlt: "Minimal studio desk with dual monitors and wooden accents",
    href: "#reviews",
  },
  {
    id: "quiet-focus",
    indexLabel: "03",
    eyebrow: "Async Hand-Off",
    title: "Crisp decision logs ready for every sprint",
    description:
      "Turn long Slack debates into versioned change briefs tied directly to commits, owners, and rollout dates without leaving your desk.",
    metric: "11 hrs",
    metricLabel: "Saved per engineer monthly",
    imageSrc: "/media/features/feature-08.webp",
    imageAlt: "Clean laptop workspace positioned on a bright minimalist desk",
    href: "#decisions",
  },
  {
    id: "global-presence",
    indexLabel: "04",
    eyebrow: "Distributed Clarity",
    title: "One living pulse across every regional studio",
    description:
      "Surface open milestones, blocked dependencies, and upcoming launches in a serene digest built for leaders who prefer clarity over noise.",
    metric: "24/7",
    metricLabel: "Cross-region visibility",
    imageSrc: "/media/heroes/hero-03.webp",
    imageAlt: "Minimal architectural interior with a large window overlooking a courtyard",
    href: "#visibility",
  },
];

export function FeatureExpandingPanels({
  eyebrow = "Operating Rhythm",
  title = "Explore how calm teams structure every phase",
  description = "Hover or select any panel to expand its workflow details. Designed for serene editorial photography paired with high-contrast copy overlays.",
  panels = DEFAULT_PANELS,
  defaultActiveId,
  className = "",
}: FeatureExpandingPanelsProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(
    defaultActiveId ?? panels[0]?.id ?? ""
  );

  return (
    <section
      className={`bg-background text-foreground w-full py-20 sm:py-28 ${className}`}
      aria-labelledby="feature-expanding-panels-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-brand mb-3 text-xs font-semibold tracking-[0.14em] uppercase">
              {eyebrow}
            </p>
            <h2
              id="feature-expanding-panels-heading"
              className="text-foreground text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              {title}
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-sm leading-relaxed sm:text-base">
            {description}
          </p>
        </div>

        <div
          className="mt-12 flex flex-col gap-3 lg:h-[500px] lg:flex-row lg:gap-3.5"
          role="tablist"
          aria-label={title}
        >
          {panels.map((panel) => {
            const isActive = panel.id === activeId;
            return (
              <button
                key={panel.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(panel.id)}
                onMouseEnter={() => setActiveId(panel.id)}
                onFocus={() => setActiveId(panel.id)}
                className={`group border-border relative flex cursor-pointer overflow-hidden rounded-2xl border text-left transition-[flex-grow,min-height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none ${
                  isActive
                    ? "min-h-[340px] flex-[3.4] lg:min-h-0"
                    : "min-h-[76px] flex-[1] lg:min-h-0"
                }`}
              >
                <img
                  src={panel.imageSrc}
                  alt={panel.imageAlt}
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? "scale-[1.03]" : "scale-100 grayscale-[25%]"
                  }`}
                />

                {/* Contrast scrim */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? "bg-gradient-to-t from-zinc-950/92 via-zinc-950/50 to-zinc-950/20"
                      : "bg-zinc-950/60 group-hover:bg-zinc-950/45"
                  }`}
                />

                {/* Panel content */}
                <div className="relative z-10 flex w-full flex-col justify-between p-5 text-white sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-zinc-950/35 font-mono text-xs font-medium backdrop-blur-sm">
                      {panel.indexLabel}
                    </span>

                    {!isActive ? (
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-zinc-950/30 text-white/90 transition-transform duration-300 group-hover:rotate-90">
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </span>
                    ) : (
                      <span className="rounded-full border border-white/25 bg-zinc-950/35 px-3 py-1 font-mono text-[11px] tracking-wider text-white/90 uppercase backdrop-blur-sm">
                        {panel.eyebrow}
                      </span>
                    )}
                  </div>

                  <AnimatePresence mode="wait" initial={false}>
                    {isActive ? (
                      <motion.div
                        key={`${panel.id}-active`}
                        initial={
                          shouldReduceMotion ? false : { opacity: 0, y: 12 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 8 }
                        }
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="mt-auto max-w-md pt-12"
                      >
                        <h3 className="text-2xl font-semibold tracking-tight text-balance text-white sm:text-3xl">
                          {panel.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-zinc-200 sm:text-base">
                          {panel.description}
                        </p>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-5">
                          <div>
                            <p className="text-2xl font-semibold tracking-tight text-white tabular-nums">
                              {panel.metric}
                            </p>
                            <p className="text-xs text-zinc-300">
                              {panel.metricLabel}
                            </p>
                          </div>
                          {panel.href ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition-transform duration-200 group-hover:translate-x-0.5">
                              Learn more
                              <ArrowUpRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </span>
                          ) : null}
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`${panel.id}-collapsed`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        className="mt-auto flex items-end justify-between lg:justify-start"
                      >
                        <span className="text-sm font-medium tracking-wide text-white/95 lg:origin-bottom-left lg:[writing-mode:vertical-rl] lg:rotate-180 lg:text-base">
                          {panel.eyebrow}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeatureExpandingPanels;
