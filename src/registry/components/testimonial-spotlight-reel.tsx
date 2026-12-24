"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

export interface SpotlightStory {
  id: string;
  tag: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  statValue: string;
  statLabel: string;
  avatar: string;
  logo: string;
}

export interface TestimonialSpotlightReelProps {
  eyebrow?: string;
  heading?: string;
  stories?: SpotlightStory[];
  intervalMs?: number;
  className?: string;
}

const DEFAULT_STORIES: SpotlightStory[] = [
  {
    id: "sp1",
    tag: "Design Systems",
    quote:
      "We shipped our entire dark-mode relaunch in ten days without rewriting a single layout grid. Every semantic token clicked into place on the very first build.",
    author: "Evelyn Cho",
    role: "VP of Design",
    company: "Halcyon",
    statValue: "10 days",
    statLabel: "Full dark-mode migration",
    avatar: "/media/avatars/avatar-03.webp",
    logo: "/media/logos/halcyon.svg",
  },
  {
    id: "sp2",
    tag: "Platform Speed",
    quote:
      "Replacing runtime-heavy widget packs with clean Server Components shaved 380 ms off our median Time to Interactive across global regions.",
    author: "Sami Haddad",
    role: "Principal Performance Engineer",
    company: "fieldnote",
    statValue: "-380 ms",
    statLabel: "Median TTI improvement",
    avatar: "/media/avatars/avatar-08.webp",
    logo: "/media/logos/fieldnote.svg",
  },
  {
    id: "sp3",
    tag: "Conversion",
    quote:
      "Our landing narrative stopped competing with loud decorations. Customers immediately gravitated toward the product walkthrough and pricing clarity.",
    author: "Katarina Novak",
    role: "Head of Growth",
    company: "Gridline",
    statValue: "+31%",
    statLabel: "Trial-to-paid activation",
    avatar: "/media/avatars/avatar-12.webp",
    logo: "/media/logos/gridline.svg",
  },
  {
    id: "sp4",
    tag: "Reliability",
    quote:
      "Accessibility compliance used to hold back quarterly launches for weeks. Focus rings, keyboard traps, and reduced-motion fallbacks are just solved now.",
    author: "Nolan Reid",
    role: "Staff UI Engineer",
    company: "Cairn",
    statValue: "Zero",
    statLabel: "WCAG AA blockers at audit",
    avatar: "/media/avatars/avatar-15.webp",
    logo: "/media/logos/cairn.svg",
  },
];

export function TestimonialSpotlightReel({
  eyebrow = "Customer spotlight",
  heading = "Measured outcomes across real launches",
  stories = DEFAULT_STORIES,
  intervalMs = 6000,
  className = "",
}: TestimonialSpotlightReelProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);

  const isPlaying = !userPaused && !prefersReducedMotion;
  const total = stories.length;
  const active = stories[activeIndex] ?? stories[0];

  useEffect(() => {
    if (!isPlaying || total <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, intervalMs, total]);

  if (!active) return null;

  return (
    <section
      className={`bg-background py-20 sm:py-24 ${className}`}
      aria-labelledby="spotlight-reel-heading"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand">
              {eyebrow}
            </p>
            <h2
              id="spotlight-reel-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              {heading}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setUserPaused((prev) => !prev)}
            disabled={Boolean(prefersReducedMotion)}
            aria-label={isPlaying ? "Pause spotlight reel" : "Play spotlight reel"}
            className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{prefersReducedMotion ? "Autoplay off" : "Play"}</span>
              </>
            )}
          </button>
        </div>

        {/* Main Spotlight Card */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-card p-8 sm:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }
              }
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-foreground">
                  {active.tag}
                </span>
                <img
                  src={active.logo}
                  alt={active.company}
                  className="h-5 w-auto opacity-85 dark:invert"
                />
              </div>

              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
                <div className="md:col-span-8">
                  <blockquote className="text-xl font-medium leading-[1.5] tracking-tight text-card-foreground sm:text-2xl">
                    &ldquo;{active.quote}&rdquo;
                  </blockquote>
                  <div className="mt-8 flex items-center gap-3.5">
                    <img
                      src={active.avatar}
                      alt={active.author}
                      className="h-11 w-11 rounded-full object-cover ring-1 ring-border"
                    />
                    <div>
                      <div className="text-sm font-semibold text-foreground">
                        {active.author}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {active.role}, {active.company}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-6 md:col-span-4 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                  <div className="text-4xl font-semibold tracking-tight text-foreground tabular-nums">
                    {active.statValue}
                  </div>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {active.statLabel}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Thumbnail Jump Rail with Live Progress Bar */}
        <div
          role="tablist"
          aria-label="Customer story reel navigation"
          className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4"
        >
          {stories.map((story, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={story.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`group relative cursor-pointer overflow-hidden rounded-2xl border p-3.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isActive
                    ? "border-foreground/30 bg-card"
                    : "border-border bg-muted/30 hover:bg-muted/60"
                }`}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={story.avatar}
                    alt={story.author}
                    className={`h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-border transition-opacity ${
                      isActive ? "opacity-100" : "opacity-65 group-hover:opacity-90"
                    }`}
                  />
                  <div className="min-w-0">
                    <div
                      className={`truncate text-xs font-semibold ${
                        isActive ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {story.author}
                    </div>
                    <div className="truncate text-[11px] text-muted-foreground">
                      {story.company}
                    </div>
                  </div>
                </div>

                {/* Progress Track */}
                <div className="mt-3 h-0.5 w-full overflow-hidden rounded-full bg-border">
                  {isActive && isPlaying ? (
                    <motion.div
                      key={`${story.id}-play`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: intervalMs / 1000,
                        ease: "linear",
                      }}
                      style={{ transformOrigin: "left" }}
                      className="h-full w-full bg-brand"
                    />
                  ) : isActive ? (
                    <div className="h-full w-full bg-brand" />
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default TestimonialSpotlightReel;
