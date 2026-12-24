"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Pause, Play } from "lucide-react";

export interface SlideshowItem {
  id: string;
  label: string;
  location: string;
  headline: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
  href?: string;
}

export interface HeroThumbnailSlideshowProps {
  brandLabel?: string;
  ctaLabel?: string;
  items?: SlideshowItem[];
  intervalMs?: number;
}

const DEFAULT_ITEMS: SlideshowItem[] = [
  {
    id: "north-wing",
    label: "North Wing",
    location: "Reykjavik · 2026",
    headline: "Daylight calibrated for Nordic winters.",
    caption: "Deep recessed glazing balances low winter sun against raw basalt walls.",
    imageSrc: "/media/heroes/hero-01.webp",
    imageAlt: "Modern living room with expansive architectural window framing daylight",
    href: "#north-wing",
  },
  {
    id: "glass-gallery",
    label: "Glass Gallery",
    location: "Kyoto · 2026",
    headline: "Thresholds that erase the boundary to garden.",
    caption: "Full-height sliding panels open twenty meters of uninterrupted courtyard airflow.",
    imageSrc: "/media/heroes/hero-08.webp",
    imageAlt: "Minimal empty interior framed by wide sliding glass doors",
    href: "#glass-gallery",
  },
  {
    id: "monolith-hall",
    label: "Monolith Hall",
    location: "Zurich · 2025",
    headline: "Geometry distilled into concrete and shadow.",
    caption: "A monochrome study in rhythmic vertical fins and natural zenithal lighting.",
    imageSrc: "/media/heroes/hero-dark-01.webp",
    imageAlt: "Monochrome architectural photograph of clean geometric building facade",
    href: "#monolith-hall",
  },
  {
    id: "acoustic-ribbon",
    label: "Acoustic Ribbon",
    location: "Oslo · 2025",
    headline: "Curved form tuned for silent resonance.",
    caption: "Continuous anodized arcs diffuse ambient reverberation across the atrium.",
    imageSrc: "/media/heroes/hero-dark-02.webp",
    imageAlt: "Curved black architectural ribbons with soft highlights against dark background",
    href: "#acoustic-ribbon",
  },
];

export function HeroThumbnailSlideshow({
  brandLabel = "Harbor Residencies",
  ctaLabel = "Read monograph",
  items = DEFAULT_ITEMS,
  intervalMs = 5000,
}: HeroThumbnailSlideshowProps) {
  const safeItems = items.length > 0 ? items : DEFAULT_ITEMS;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  const current = safeItems[activeIndex % safeItems.length];

  useEffect(() => {
    if (prefersReducedMotion || !isPlaying || safeItems.length <= 1) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeItems.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs, isPlaying, prefersReducedMotion, safeItems.length]);

  const formattedIndex = String((activeIndex % safeItems.length) + 1).padStart(2, "0");
  const formattedTotal = String(safeItems.length).padStart(2, "0");

  return (
    <section
      className="relative min-h-[620px] w-full overflow-hidden bg-zinc-950 text-white sm:min-h-[700px]"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") setActiveIndex((prev) => (prev + 1) % safeItems.length);
        if (e.key === "ArrowLeft")
          setActiveIndex((prev) => (prev - 1 + safeItems.length) % safeItems.length);
      }}
    >
      {/* Crossfading Stage Image */}
      <AnimatePresence mode="sync" initial={false}>
        <motion.img
          key={current.id}
          src={current.imageSrc}
          alt={current.imageAlt}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>

      {/* Readability Scrim */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/40"
        aria-hidden="true"
      />

      {/* Foreground Content */}
      <div className="relative z-10 flex min-h-[620px] flex-col justify-between px-6 py-8 sm:min-h-[700px] sm:px-10 sm:py-10 lg:px-12">
        {/* Top Metadata Row */}
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 text-xs tracking-widest uppercase">
          <span className="font-medium text-white/90">{brandLabel}</span>
          <div className="flex items-center gap-3">
            <span className="font-mono text-white/75">
              {formattedIndex} / {formattedTotal}
            </span>
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Bottom Caption & Thumbnail Rail */}
        <div className="mx-auto w-full max-w-7xl">
          <div className="flex flex-col justify-between gap-6 pb-7 md:flex-row md:items-end">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-2xl"
              >
                <p className="font-mono text-xs tracking-widest text-zinc-300 uppercase">
                  {current.location}
                </p>
                <h1 className="mt-3 text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl">
                  {current.headline}
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-200 sm:text-base">
                  {current.caption}
                </p>
              </motion.div>
            </AnimatePresence>

            <a
              href={current.href ?? "#monograph"}
              className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              {ctaLabel}
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Clickable Thumbnail Selector Rail */}
          <div className="grid grid-cols-2 gap-3 border-t border-white/15 pt-5 sm:grid-cols-4">
            {safeItems.map((item, idx) => {
              const isActive = idx === activeIndex % safeItems.length;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-current={isActive ? "true" : undefined}
                  className={`group relative overflow-hidden rounded-xl border text-left transition-all ${
                    isActive
                      ? "border-white/70 bg-white/15"
                      : "border-white/15 bg-black/35 opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center gap-3 p-2">
                    <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-zinc-800">
                      <img
                        src={item.imageSrc}
                        alt={item.label}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 pr-1">
                      <div className="truncate text-xs font-medium text-white">{item.label}</div>
                      <div className="truncate text-[11px] text-zinc-300">{item.location}</div>
                    </div>
                  </div>
                  {/* Progress Bar */}
                  <div className="h-0.5 w-full bg-white/10">
                    {isActive && (
                      <motion.div
                        key={`${current.id}-${isPlaying}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPlaying && !prefersReducedMotion ? 1 : 0.35 }}
                        transition={{
                          duration: isPlaying && !prefersReducedMotion ? intervalMs / 1000 : 0.25,
                          ease: "linear",
                        }}
                        style={{ transformOrigin: "left center" }}
                        className="h-full w-full bg-white"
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

export default HeroThumbnailSlideshow;
