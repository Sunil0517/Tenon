"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Play, Quote, X } from "lucide-react";
import { useEffect, useState } from "react";

export interface VideoTestimonialItem {
  id: string;
  title: string;
  duration: string;
  posterSrc: string;
  avatarSrc: string;
  logoSrc: string;
  speaker: string;
  role: string;
  company: string;
  summaryQuote: string;
  highlights: { time: string; text: string }[];
}

export interface TestimonialVideoGridProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  items?: VideoTestimonialItem[];
  className?: string;
}

const DEFAULT_ITEMS: VideoTestimonialItem[] = [
  {
    id: "v1",
    title: "Rebuilding our checkout in under two weeks",
    duration: "02:14",
    posterSrc: "/media/articles/article-01.webp",
    avatarSrc: "/media/avatars/avatar-04.webp",
    logoSrc: "/media/logos/quarry.svg",
    speaker: "Caleb Donovan",
    role: "VP of Engineering",
    company: "Quarry",
    summaryQuote:
      "We moved our entire buyer journey off a brittle legacy theme and watched mobile checkout latency drop by more than 40% overnight.",
    highlights: [
      {
        time: "00:22",
        text: "Audit of our legacy component bundle and CSS cascade bottlenecks.",
      },
      {
        time: "01:05",
        text: "Mapping brand light and dark variables onto semantic Tailwind tokens.",
      },
      {
        time: "01:48",
        text: "Production rollout results: faster LCP and zero visual regressions.",
      },
    ],
  },
  {
    id: "v2",
    title: "How design and eng ship from one vocabulary",
    duration: "01:48",
    posterSrc: "/media/articles/article-02.webp",
    avatarSrc: "/media/avatars/avatar-09.webp",
    logoSrc: "/media/logos/halcyon.svg",
    speaker: "Beatrice Silva",
    role: "Director of Design Systems",
    company: "Halcyon",
    summaryQuote:
      "Accessibility and dark-mode parity stopped being end-of-quarter cleanups. They are just built into every section we assemble.",
    highlights: [
      {
        time: "00:18",
        text: "Cutting design review back-and-forth across four distributed squads.",
      },
      {
        time: "00:54",
        text: "Keeping focus states and reduced-motion behavior consistent everywhere.",
      },
      {
        time: "01:31",
        text: "Measuring 99% adoption across marketing, docs, and web app surfaces.",
      },
    ],
  },
  {
    id: "v3",
    title: "Scaling enterprise launch pages globally",
    duration: "03:05",
    posterSrc: "/media/articles/article-03.webp",
    avatarSrc: "/media/avatars/avatar-15.webp",
    logoSrc: "/media/logos/meridian.svg",
    speaker: "Youssef Mansour",
    role: "Head of Web Experience",
    company: "Meridian",
    summaryQuote:
      "Our regional teams launched six localized campaign hubs in one month with calm typography that holds up cleanly in every language.",
    highlights: [
      {
        time: "00:36",
        text: "Stress-testing headlines and quote cards with longer European strings.",
      },
      {
        time: "01:42",
        text: "Replacing external animation bloat with lean Server Components.",
      },
      {
        time: "02:38",
        text: "Doubling qualified enterprise demo submissions inside six weeks.",
      },
    ],
  },
];

export function TestimonialVideoGrid({
  eyebrow = "Customer films",
  heading = "Watch how teams ship with clarity",
  subheading = "Short studio interviews covering migration milestones, measurable gains, and day-to-day craft.",
  items = DEFAULT_ITEMS,
  className = "",
}: TestimonialVideoGridProps) {
  const [selected, setSelected] = useState<VideoTestimonialItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!selected) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <section
      className={`bg-background py-20 sm:py-24 ${className}`}
      aria-labelledby="video-grid-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand">
            {eyebrow}
          </p>
          <h2
            id="video-grid-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {subheading}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {items.map((item) => (
            <article key={item.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => setSelected(item)}
                aria-label={`Preview story from ${item.speaker} at ${item.company}: ${item.title}`}
                className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-border bg-muted text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <img
                  src={item.posterSrc}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10 transition-opacity duration-300 group-hover:from-black/80"
                  aria-hidden="true"
                />

                {/* Duration Badge */}
                <span className="absolute right-3.5 top-3.5 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm tabular-nums">
                  {item.duration}
                </span>

                {/* Centered Play Trigger */}
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-white/30">
                    <Play
                      className="ml-0.5 h-5 w-5 fill-current"
                      aria-hidden="true"
                    />
                  </span>
                </span>

                {/* Bottom Title Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-sm font-medium leading-snug text-white">
                    {item.title}
                  </p>
                </div>
              </button>

              <div className="mt-4 flex items-center justify-between gap-3 px-1">
                <div className="flex min-w-0 items-center gap-3">
                  <img
                    src={item.avatarSrc}
                    alt={item.speaker}
                    className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-border"
                  />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-foreground">
                      {item.speaker}
                    </div>
                    <div className="truncate text-xs text-muted-foreground">
                      {item.role}, {item.company}
                    </div>
                  </div>
                </div>
                <img
                  src={item.logoSrc}
                  alt={item.company}
                  className="hidden h-4 w-auto shrink-0 opacity-70 dark:invert sm:block"
                />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Preview Modal */}
      <AnimatePresence>
        {selected && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              aria-hidden="true"
            />

            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-border bg-card shadow-2xl"
            >
              {/* Modal Header Poster */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
                <img
                  src={selected.posterSrc}
                  alt={selected.title}
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20"
                  aria-hidden="true"
                />

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close preview modal"
                  className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/75 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium backdrop-blur-sm tabular-nums">
                    Preview Reel &middot; {selected.duration}
                  </span>
                  <h3
                    id="video-modal-title"
                    className="mt-2.5 text-xl font-semibold leading-tight sm:text-2xl"
                  >
                    {selected.title}
                  </h3>
                </div>
              </div>

              {/* Story Summary & Chapter Highlights */}
              <div className="p-6 sm:p-8">
                <div className="flex items-start gap-3">
                  <Quote
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <blockquote className="text-base leading-relaxed text-card-foreground">
                    {selected.summaryQuote}
                  </blockquote>
                </div>

                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                    Story chapters
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {selected.highlights.map((chapter) => (
                      <li
                        key={chapter.time}
                        className="flex items-baseline gap-3 text-sm"
                      >
                        <span className="shrink-0 font-mono text-xs text-brand tabular-nums">
                          {chapter.time}
                        </span>
                        <span className="text-muted-foreground">
                          {chapter.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                  <div className="flex items-center gap-3">
                    <img
                      src={selected.avatarSrc}
                      alt={selected.speaker}
                      className="h-10 w-10 rounded-full object-cover ring-1 ring-border"
                    />
                    <div>
                      <div className="text-sm font-semibold text-foreground">
                        {selected.speaker}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {selected.role}, {selected.company}
                      </div>
                    </div>
                  </div>
                  <img
                    src={selected.logoSrc}
                    alt={selected.company}
                    className="h-5 w-auto opacity-80 dark:invert"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default TestimonialVideoGrid;
