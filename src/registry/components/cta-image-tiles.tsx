"use client";

import { motion, MotionConfig } from "framer-motion";
import { ArrowRight } from "lucide-react";

export interface CtaTileImage {
  src: string;
  alt: string;
  label: string;
}

export interface CtaImageTilesProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  metrics?: Array<{ value: string; label: string }>;
  tiles?: [CtaTileImage, CtaTileImage, CtaTileImage, CtaTileImage];
  className?: string;
}

const DEFAULT_TILES: [CtaTileImage, CtaTileImage, CtaTileImage, CtaTileImage] = [
  {
    src: "/media/features/feature-06.webp",
    alt: "Modern office with wooden accents and dual monitors",
    label: "Workspace Systems",
  },
  {
    src: "/media/portfolios/portfolio-02.webp",
    alt: "Three sculptural pendant lights hanging in darkness",
    label: "Lighting Studies",
  },
  {
    src: "/media/heroes/hero-05.webp",
    alt: "Minimalist black wooden table paired with a warm brown wooden chair",
    label: "Furniture Editions",
  },
  {
    src: "/media/features/feature-08.webp",
    alt: "Laptop computer positioned on a clean white studio desk",
    label: "Digital Surfaces",
  },
];

const DEFAULT_METRICS = [
  { value: "420+", label: "Teams shipping weekly" },
  { value: "14 days", label: "Average migration window" },
];

export function CtaImageTiles({
  eyebrow = "Partner With Our Studio",
  heading = "Crafted interfaces for brands that care about every detail.",
  description = "Move from fragmented prototypes to a disciplined, production-ready system built around real photography, crisp type, and enduring tokens.",
  primaryCtaLabel = "Start a project",
  primaryCtaHref = "#contact",
  secondaryCtaLabel = "Browse case studies",
  secondaryCtaHref = "#work",
  metrics = DEFAULT_METRICS,
  tiles = DEFAULT_TILES,
  className = "",
}: CtaImageTilesProps) {
  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="cta-image-tiles-heading"
        className={`w-full bg-background py-16 text-foreground md:py-24 ${className}`}
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 items-center gap-12 rounded-3xl border border-border bg-card p-8 sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-14">
            {/* Left Conversion Copy */}
            <div className="lg:col-span-5">
              <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
                {eyebrow}
              </p>
              <h2
                id="cta-image-tiles-heading"
                className="text-balance text-3xl font-semibold tracking-tight text-card-foreground sm:text-4xl"
              >
                {heading}
              </h2>
              <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
                {description}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={primaryCtaHref}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                >
                  {primaryCtaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={secondaryCtaHref}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-background px-6 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {secondaryCtaLabel}
                </a>
              </div>

              <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-6">
                {metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt className="text-xs text-muted-foreground">{metric.label}</dt>
                    <dd className="mt-1 text-2xl font-semibold tracking-tight tabular-nums text-card-foreground">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Right Staggered 2×2 Mosaic */}
            <div className="grid grid-cols-2 gap-4 lg:col-span-7">
              <div className="flex flex-col gap-4 pt-6 sm:pt-10">
                {[tiles[0], tiles[2]].map((tile, idx) => (
                  <motion.figure
                    key={tile.src}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    whileHover={{ y: -4 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative overflow-hidden rounded-2xl border border-border bg-muted"
                  >
                    <img
                      src={tile.src}
                      alt={tile.alt}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <figcaption className="absolute bottom-2.5 left-2.5 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-sm">
                      {tile.label}
                    </figcaption>
                  </motion.figure>
                ))}
              </div>

              <div className="flex flex-col gap-4 pb-6 sm:pb-10">
                {[tiles[1], tiles[3]].map((tile, idx) => (
                  <motion.figure
                    key={tile.src}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    whileHover={{ y: -4 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.08 + idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative overflow-hidden rounded-2xl border border-border bg-muted"
                  >
                    <img
                      src={tile.src}
                      alt={tile.alt}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <figcaption className="absolute bottom-2.5 left-2.5 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-sm">
                      {tile.label}
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default CtaImageTiles;
