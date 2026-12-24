"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Clock, Maximize2, Play, Volume2, X } from "lucide-react";

export interface VideoChapter {
  id: string;
  code: string;
  title: string;
  timestamp: string;
  duration: string;
  summary: string;
  poster: string;
  posterAlt: string;
  videoSrc?: string;
}

export interface ContentVideoTheaterProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  posterSrc?: string;
  posterAlt?: string;
  videoSrc?: string;
  chapters?: VideoChapter[];
  className?: string;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const DEFAULT_CHAPTERS: VideoChapter[] = [
  {
    id: "reel-opening",
    code: "01",
    title: "System Overview",
    timestamp: "00:00",
    duration: "01:24",
    summary:
      "Inside the core layout grid, surface token architecture, and typographic calibration behind every release.",
    poster: "/media/heroes/hero-dark-03.webp",
    posterAlt: "Cinema-framed twilight architectural still for system overview reel",
  },
  {
    id: "reel-motion",
    code: "02",
    title: "Motion Choreography",
    timestamp: "01:24",
    duration: "01:58",
    summary:
      "How damped spring transitions and scroll-linked parallax preserve spatial continuity without overwhelming attention.",
    poster: "/media/heroes/hero-05.webp",
    posterAlt: "Atmospheric architectural horizon highlighting lighting rhythm",
  },
  {
    id: "reel-materials",
    code: "03",
    title: "Light & Dark Parity",
    timestamp: "03:22",
    duration: "01:36",
    summary:
      "Side-by-side audits showing how semantic borders, elevated cards, and ink hierarchy shift cleanly across themes.",
    poster: "/media/heroes/hero-07.webp",
    posterAlt: "Sunlit interior demonstrating tonal contrast and calm sightlines",
  },
  {
    id: "reel-handoff",
    code: "04",
    title: "Production Handoff",
    timestamp: "04:58",
    duration: "01:12",
    summary:
      "Packaging typed single-file components with clear prop contracts and accessibility guardrails for rapid shipping.",
    poster: "/media/heroes/hero-08.webp",
    posterAlt: "Contemporary facade reflecting crisp architectural symmetry",
  },
];

export function ContentVideoTheater({
  eyebrow = "Film Showcase",
  heading = "Watch the craft behind the interface",
  description = "Browse chapters below or expand the full theater view. Supply an optional videoSrc prop to wire your own MP4 or WebM stream.",
  posterSrc = "/media/heroes/hero-dark-03.webp",
  posterAlt = "Primary cinema showcase poster frame",
  videoSrc,
  chapters = DEFAULT_CHAPTERS,
  className = "",
}: ContentVideoTheaterProps) {
  const prefersReducedMotion = useReducedMotion() === true;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTheaterOpen, setIsTheaterOpen] = useState(false);

  const activeChapter = chapters[activeIndex] ?? chapters[0];
  const resolvedPoster = activeChapter?.poster || posterSrc;
  const resolvedAlt = activeChapter?.posterAlt || posterAlt;
  const resolvedVideo = activeChapter?.videoSrc || videoSrc;

  useEffect(() => {
    if (!isTheaterOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsTheaterOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isTheaterOpen]);

  return (
    <section
      className={`relative w-full overflow-x-clip bg-background py-20 text-foreground md:py-28 ${className}`}
      aria-labelledby="video-theater-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <header className="mb-10 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
              {eyebrow}
            </p>
            <h2
              id="video-theater-heading"
              className="text-3xl font-medium tracking-[-0.03em] text-balance sm:text-4xl md:text-5xl"
            >
              {heading}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
            {description}
          </p>
        </header>

        {/* Cinema stage frame */}
        <div className="overflow-hidden rounded-[2rem] border border-border bg-zinc-950 text-zinc-50 shadow-[0_30px_80px_-34px_rgba(0,0,0,0.55)]">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={resolvedPoster}
                src={resolvedPoster}
                alt={resolvedAlt}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0.4, scale: 1.03 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0.4 }}
                transition={{ duration: prefersReducedMotion ? 0.1 : 0.45, ease: EASE_OUT }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>

            {/* Cinema vignette scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/35"
            />

            {/* Top cinema metadata */}
            <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-4 p-5 sm:p-7">
              <div className="flex items-center gap-2.5 rounded-full border border-white/15 bg-black/45 px-3.5 py-1.5 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-100 uppercase">
                  Ch. {activeChapter.code} · {activeChapter.title}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsTheaterOpen(true)}
                aria-label="Open theater modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur-md transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>

            {/* Center play trigger */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.button
                type="button"
                onClick={() => setIsTheaterOpen(true)}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                transition={{ duration: 0.2 }}
                aria-label={`Play ${activeChapter.title} in theater mode`}
                className="group inline-flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white shadow-2xl backdrop-blur-md transition-colors hover:bg-white hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-zinc-950 sm:h-24 sm:w-24"
              >
                <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
              </motion.button>
            </div>

            {/* Bottom caption & timeline chrome */}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-xl">
                  <p className="text-lg font-medium tracking-[-0.02em] sm:text-2xl">
                    {activeChapter.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                    {activeChapter.summary}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-4 font-mono text-xs text-zinc-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {activeChapter.timestamp} / {activeChapter.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Volume2 className="h-3.5 w-3.5" />
                    {resolvedVideo ? "HD Stream" : "Preview Still"}
                  </span>
                </div>
              </div>

              <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-white transition-all duration-500"
                  style={{ width: `${((activeIndex + 1) / Math.max(chapters.length, 1)) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Chapter selector strip */}
          <div
            className="grid grid-cols-1 divide-y divide-white/10 border-t border-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
            role="tablist"
            aria-label="Video chapters"
          >
            {chapters.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex flex-col items-start gap-2 p-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "bg-transparent text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100"
                  }`}
                >
                  <div className="flex w-full items-center justify-between font-mono text-[11px] tracking-[0.14em] uppercase">
                    <span>{chapter.code}</span>
                    <span>{chapter.duration}</span>
                  </div>
                  <span className="text-sm font-medium tracking-[-0.01em] text-zinc-100">
                    {chapter.title}
                  </span>
                  <span className="line-clamp-2 text-xs leading-relaxed text-zinc-400">
                    {chapter.summary}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Escape-dismissible Theater Modal */}
      <AnimatePresence>
        {isTheaterOpen ? (
          <motion.div
            key="theater-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeChapter.title} theater player`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.08 : 0.22 }}
            onClick={() => setIsTheaterOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              key="theater-panel"
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }
              }
              transition={{ duration: prefersReducedMotion ? 0.08 : 0.28, ease: EASE_OUT }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-zinc-950 text-zinc-50 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs tracking-[0.14em] text-zinc-400 uppercase">
                    Chapter {activeChapter.code}
                  </span>
                  <span className="text-sm font-medium">{activeChapter.title}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsTheaterOpen(false)}
                  aria-label="Close theater modal"
                  autoFocus
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-[16/9] w-full bg-black">
                {resolvedVideo ? (
                  <video
                    controls
                    autoPlay
                    playsInline
                    poster={resolvedPoster}
                    src={resolvedVideo}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <>
                    <img
                      src={resolvedPoster}
                      alt={resolvedAlt}
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                      <p className="inline-flex rounded-full border border-white/20 bg-black/50 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-zinc-200 uppercase backdrop-blur-sm">
                        Storyboard preview — pass videoSrc to enable playback
                      </p>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-200 sm:text-base">
                        {activeChapter.summary}
                      </p>
                    </div>
                  </>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-xs text-zinc-400 sm:px-6">
                <span>Press Escape or click outside to close</span>
                <span className="font-mono">{activeChapter.duration}</span>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

export default ContentVideoTheater;
