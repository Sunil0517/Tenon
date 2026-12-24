"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export interface CollagePlate {
  src: string;
  alt: string;
  caption: string;
}

export interface HeroEditorialCollageProps {
  eyebrow?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  footnote?: string;
  plates?: CollagePlate[];
}

const DEFAULT_PLATES: CollagePlate[] = [
  {
    src: "/media/portfolios/portfolio-04.webp",
    alt: "Row of sculpted white ceramic vases arranged along a pale counter",
    caption: "01 · Slip-cast vessels",
  },
  {
    src: "/media/portfolios/portfolio-05.webp",
    alt: "Minimal bright studio corner featuring ceramic objects on a pale floor",
    caption: "02 · Studio study",
  },
  {
    src: "/media/portfolios/portfolio-01.webp",
    alt: "Warm illuminated minimalist pendant lamp suspended against a quiet backdrop",
    caption: "03 · Pendant light",
  },
  {
    src: "/media/heroes/hero-05.webp",
    alt: "Matte black wooden table paired with a warm sculpted timber chair",
    caption: "04 · Timber joinery",
  },
];

const EASE_SOFT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroEditorialCollage({
  eyebrow = "Halcyon Objects · Issue 09",
  headline = "Quiet objects made for light-filled rooms.",
  description = "An independent catalog of small-batch stoneware, spun aluminum lighting, and solid ash furniture commissioned directly from working ateliers.",
  primaryCtaLabel = "Browse catalog",
  primaryCtaHref = "#catalog",
  secondaryCtaLabel = "Read journal",
  secondaryCtaHref = "#journal",
  footnote = "Numbered editions crafted in Lisbon, Kyoto, and Portland.",
  plates = DEFAULT_PLATES,
}: HeroEditorialCollageProps) {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const colAY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const colBY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  const safePlates = plates.length >= 4 ? plates : DEFAULT_PLATES;

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden bg-background text-foreground"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 sm:px-10 sm:py-24 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* Left Editorial Column */}
        <div className="lg:col-span-5">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_SOFT }}
            className="font-mono text-xs tracking-widest text-muted-foreground uppercase"
          >
            {eyebrow}
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE_SOFT }}
            className="mt-6 font-serif text-4xl font-normal leading-[1.06] tracking-[-0.02em] text-foreground sm:text-5xl lg:text-[3.75rem]"
          >
            {headline}
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE_SOFT }}
            className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground"
          >
            {description}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: EASE_SOFT }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href={primaryCtaHref}
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {primaryCtaLabel}
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={secondaryCtaHref}
              className="border-b border-foreground/30 pb-0.5 text-sm font-medium text-foreground transition-colors hover:border-foreground"
            >
              {secondaryCtaLabel}
            </a>
          </motion.div>

          <p className="mt-10 border-t border-border pt-4 text-xs text-muted-foreground">
            {footnote}
          </p>
        </div>

        {/* Right Staggered Editorial Collage */}
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:col-span-7">
          <motion.div
            style={prefersReducedMotion ? undefined : { y: colAY }}
            className="flex flex-col gap-4 sm:gap-5"
          >
            <motion.figure
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: EASE_SOFT }}
              className="overflow-hidden rounded-2xl border border-border bg-card p-1.5"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-xl bg-muted">
                <img
                  src={safePlates[0].src}
                  alt={safePlates[0].alt}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="px-2 pb-1 pt-2 font-mono text-[11px] text-muted-foreground">
                {safePlates[0].caption}
              </figcaption>
            </motion.figure>

            <motion.figure
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28, ease: EASE_SOFT }}
              className="overflow-hidden rounded-2xl border border-border bg-card p-1.5"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-muted">
                <img
                  src={safePlates[2].src}
                  alt={safePlates[2].alt}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="px-2 pb-1 pt-2 font-mono text-[11px] text-muted-foreground">
                {safePlates[2].caption}
              </figcaption>
            </motion.figure>
          </motion.div>

          <motion.div
            style={prefersReducedMotion ? undefined : { y: colBY }}
            className="mt-8 flex flex-col gap-4 sm:mt-14 sm:gap-5"
          >
            <motion.figure
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: EASE_SOFT }}
              className="overflow-hidden rounded-2xl border border-border bg-card p-1.5"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-muted">
                <img
                  src={safePlates[1].src}
                  alt={safePlates[1].alt}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="px-2 pb-1 pt-2 font-mono text-[11px] text-muted-foreground">
                {safePlates[1].caption}
              </figcaption>
            </motion.figure>

            <motion.figure
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.34, ease: EASE_SOFT }}
              className="overflow-hidden rounded-2xl border border-border bg-card p-1.5"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-xl bg-muted">
                <img
                  src={safePlates[3].src}
                  alt={safePlates[3].alt}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="px-2 pb-1 pt-2 font-mono text-[11px] text-muted-foreground">
                {safePlates[3].caption}
              </figcaption>
            </motion.figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroEditorialCollage;
