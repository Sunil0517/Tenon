"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, type KeyboardEvent } from "react";

export interface ImageSliderStory {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  metric: string;
  metricLabel: string;
  portraitSrc: string;
  logoSrc: string;
}

export interface TestimonialImageSliderProps {
  eyebrow?: string;
  stories?: ImageSliderStory[];
  className?: string;
}

const DEFAULT_STORIES: ImageSliderStory[] = [
  {
    id: "s1",
    quote:
      "We unified four regional storefronts behind one component library in six weeks. Visual regressions disappeared, and our mobile checkout finally feels instantaneous.",
    author: "Nora Lindqvist",
    role: "VP of Digital Product",
    company: "Meridian",
    metric: "38%",
    metricLabel: "Faster release cadence",
    portraitSrc: "/media/avatars/avatar-03.webp",
    logoSrc: "/media/logos/meridian.svg",
  },
  {
    id: "s2",
    quote:
      "Moving away from heavy legacy widgets gave our engineering team back ten hours every sprint. The typography and dark-theme tokens read cleanly across every dashboard view.",
    author: "Marcus Adeyemi",
    role: "Staff Frontend Architect",
    company: "Gridline",
    metric: "42%",
    metricLabel: "Lower bundle weight",
    portraitSrc: "/media/avatars/avatar-07.webp",
    logoSrc: "/media/logos/gridline.svg",
  },
  {
    id: "s3",
    quote:
      "Our enterprise buyers notice craft before they read a single feature bullet. These customer story layouts helped us double qualified demo completion inside two months.",
    author: "Keiko Watanabe",
    role: "Head of Brand & Web",
    company: "Northwind",
    metric: "2.1x",
    metricLabel: "Qualified demo rate",
    portraitSrc: "/media/avatars/avatar-11.webp",
    logoSrc: "/media/logos/northwind.svg",
  },
  {
    id: "s4",
    quote:
      "Every interactive transition respects accessibility defaults without hacks. Our internal design audit cleared on the first pass for the first time in three years.",
    author: "Claire Moreau",
    role: "Director of Experience",
    company: "Halcyon",
    metric: "100%",
    metricLabel: "Accessibility pass rate",
    portraitSrc: "/media/avatars/avatar-15.webp",
    logoSrc: "/media/logos/halcyon.svg",
  },
];

export function TestimonialImageSlider({
  eyebrow = "Customer stories",
  stories = DEFAULT_STORIES,
  className = "",
}: TestimonialImageSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const prefersReducedMotion = useReducedMotion();

  const total = stories.length;
  const active = stories[activeIndex] ?? stories[0];

  if (!active) return null;

  const goTo = (nextIdx: number, dir: 1 | -1) => {
    const wrapped = (nextIdx + total) % total;
    setDirection(dir);
    setActiveIndex(wrapped);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      goTo(activeIndex + 1, 1);
    } else if (event.key === "ArrowLeft") {
      goTo(activeIndex - 1, -1);
    }
  };

  const slideOffset = prefersReducedMotion ? 0 : direction * 20;

  return (
    <section
      className={`bg-background py-20 sm:py-24 ${className}`}
      aria-label="Customer story slider"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div
          className="overflow-hidden rounded-3xl border border-border bg-card shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          tabIndex={0}
          onKeyDown={handleKeyDown}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Portrait Column */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted lg:col-span-5 lg:aspect-auto lg:min-h-[480px]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.id}
                  src={active.portraitSrc}
                  alt={active.author}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 1.04 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.98 }
                  }
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </AnimatePresence>
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 via-black/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                <div>
                  <div className="text-3xl font-semibold tracking-tight tabular-nums">
                    {active.metric}
                  </div>
                  <div className="text-xs font-medium text-white/80">
                    {active.metricLabel}
                  </div>
                </div>
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-sm tabular-nums">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* Right Story Column */}
            <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-7">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand">
                  {eyebrow}
                </p>
                <img
                  src={active.logoSrc}
                  alt={active.company}
                  className="h-5 w-auto opacity-80 dark:invert"
                />
              </div>

              <div className="my-10 min-h-[180px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.figure
                    key={active.id}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, x: slideOffset }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: -slideOffset }
                    }
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <blockquote className="text-xl font-medium leading-[1.5] tracking-tight text-card-foreground sm:text-2xl">
                      &ldquo;{active.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-8">
                      <div className="text-base font-semibold text-foreground">
                        {active.author}
                      </div>
                      <div className="mt-0.5 text-sm text-muted-foreground">
                        {active.role}, {active.company}
                      </div>
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>
              </div>

              {/* Bottom Controls */}
              <div className="flex items-center justify-between gap-4 border-t border-border/70 pt-6">
                <div
                  className="flex items-center gap-2"
                  role="tablist"
                  aria-label="Select customer story"
                >
                  {stories.map((story, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={story.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`View story from ${story.author}`}
                        onClick={() => goTo(idx, idx > activeIndex ? 1 : -1)}
                        className="group relative h-2 py-2 flex items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full"
                      >
                        <motion.span
                          layout
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 32,
                          }}
                          className={`block h-1.5 rounded-full transition-colors ${
                            isActive
                              ? "w-8 bg-foreground"
                              : "w-2 bg-muted-foreground/30 group-hover:bg-muted-foreground/60"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => goTo(activeIndex - 1, -1)}
                    aria-label="Previous customer story"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(activeIndex + 1, 1)}
                    aria-label="Next customer story"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialImageSlider;
