"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export interface HeroWordmarkStageProps {
  wordmark?: string;
  eyebrow?: string;
  tagline?: string;
  ctaLabel?: string;
  ctaHref?: string;
  editionLabel?: string;
  locationLabel?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageCaption?: string;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroWordmarkStage({
  wordmark = "Quarry",
  eyebrow = "Architectural Hardware · Edition 04",
  tagline = "Precision-milled anodized aluminum fixtures and tactile spatial instruments engineered for quiet permanence.",
  ctaLabel = "Explore collection",
  ctaHref = "#collection",
  editionLabel = "Batch 04 · Ready to ship",
  locationLabel = "Copenhagen / Kyoto",
  imageSrc = "/media/heroes/hero-studio-monolith.jpg",
  imageAlt = "Matte anodized dark aluminum monoliths arranged on pale limestone under soft natural studio lighting",
  imageCaption = "Monolith Series — Anodized 6061 Aluminum on Honed Limestone",
}: HeroWordmarkStageProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative w-full overflow-hidden bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-12 sm:px-10 sm:pb-24 sm:pt-16 lg:px-12">
        {/* Top Metadata Hairline */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4 text-xs font-medium tracking-wide text-muted-foreground uppercase"
        >
          <span className="inline-flex items-center gap-2 text-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
            {eyebrow}
          </span>
          <div className="flex items-center gap-6">
            <span className="hidden sm:inline">{editionLabel}</span>
            <span>{locationLabel}</span>
          </div>
        </motion.div>

        {/* Monumental Wordmark Stage */}
        <div className="overflow-hidden pb-2 sm:pb-4">
          <motion.h1
            initial={prefersReducedMotion ? false : { y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
            className="select-none text-[clamp(4.25rem,17vw,14.5rem)] font-semibold leading-[0.86] tracking-[-0.055em] text-foreground"
          >
            {wordmark}
          </motion.h1>
        </div>

        {/* Intro & Action Row */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT_EXPO }}
          className="mt-8 grid grid-cols-1 items-end gap-8 md:grid-cols-12 md:mt-10"
        >
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl md:col-span-7">
            {tagline}
          </p>
          <div className="flex md:col-span-5 md:justify-end">
            <a
              href={ctaHref}
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>{ctaLabel}</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-foreground/15 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          </div>
        </motion.div>

        {/* Curated Studio Photography Plate */}
        <motion.figure
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.28, ease: EASE_OUT_EXPO }}
          className="mt-10 sm:mt-14"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-muted sm:aspect-[21/10]">
            <motion.img
              src={imageSrc}
              alt={imageAlt}
              initial={prefersReducedMotion ? false : { scale: 1.07 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.15, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="h-full w-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>
          <figcaption className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
            <span>{imageCaption}</span>
            <span className="font-mono">FIG. 01</span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}

export default HeroWordmarkStage;
