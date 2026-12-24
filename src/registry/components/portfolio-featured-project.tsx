"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export interface ProjectMetaRow {
  label: string;
  value: string;
}

export interface ProjectDetailPlate {
  image: string;
  alt: string;
  caption: string;
}

export interface PortfolioFeaturedProjectProps {
  eyebrow?: string;
  indexLabel?: string;
  title?: string;
  summary?: string;
  ctaLabel?: string;
  ctaHref?: string;
  onAction?: () => void;
  heroImage?: string;
  heroAlt?: string;
  heroCaption?: string;
  metadata?: ProjectMetaRow[];
  detailPlates?: ProjectDetailPlate[];
  className?: string;
}

const DEFAULT_METADATA: ProjectMetaRow[] = [
  { label: "Client", value: "Bramwell Architecture" },
  { label: "Year", value: "2026" },
  { label: "Scope", value: "Identity, Monograph, Wayfinding" },
  { label: "Outcome", value: "3× Archive Inquiry Lift" },
];

const DEFAULT_DETAILS: ProjectDetailPlate[] = [
  {
    image: "/media/portfolios/portfolio-03.webp",
    alt: "Monolith pavilion interior material plate",
    caption: "Plate 02 — Daylight calibration inside the west gallery corridor.",
  },
  {
    image: "/media/portfolios/portfolio-04.webp",
    alt: "Monolith pavilion architectural hardware detail",
    caption: "Plate 03 — Brushed bronze signage and recessed structural seams.",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function PortfolioFeaturedProject({
  eyebrow = "Featured Monograph",
  indexLabel = "Case 01 / 2026",
  title = "Monolith Pavilion & Exhibition Archive",
  summary = "A restrained visual system and spatial wayfinding suite translating monolithic concrete proportions into crisp print monographs and serene digital documentation.",
  ctaLabel = "Read Case Study",
  ctaHref = "#case-study",
  onAction,
  heroImage = "/media/heroes/hero-studio-monolith.jpg",
  heroAlt = "Monolith Pavilion architectural exterior plate bathed in diffused daylight",
  heroCaption = "Plate 01 — Primary north facade photographed at overcast equinox.",
  metadata = DEFAULT_METADATA,
  detailPlates = DEFAULT_DETAILS,
  className = "",
}: PortfolioFeaturedProjectProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section
      className={`w-full bg-background text-foreground py-16 md:py-24 px-5 sm:px-8 lg:px-12 ${className}`}
    >
      <div className="mx-auto max-w-6xl">
        {/* Editorial header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end pb-10"
        >
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground tabular-nums">
              <span>{eyebrow}</span>
              <span aria-hidden="true">/</span>
              <span>{indexLabel}</span>
            </div>
            <h2 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-foreground">
              {title}
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start gap-5 lg:pb-1">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              {summary}
            </p>
            {onAction ? (
              <button
                type="button"
                onClick={onAction}
                className="group inline-flex items-center gap-2 rounded-full border border-foreground bg-foreground px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-background transition-opacity hover:opacity-85 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {ctaLabel}
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            ) : (
              <a
                href={ctaHref}
                className="group inline-flex items-center gap-2 rounded-full border border-foreground bg-foreground px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-background transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {ctaLabel}
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            )}
          </div>
        </motion.div>

        {/* Full-bleed hero plate */}
        <motion.figure
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="overflow-hidden rounded-2xl border border-border bg-card"
        >
          <div className="aspect-[16/10] sm:aspect-[21/10] w-full overflow-hidden bg-muted">
            <img
              src={heroImage}
              alt={heroAlt}
              className="h-full w-full object-cover"
            />
          </div>
          {heroCaption && (
            <figcaption className="border-t border-border px-4 sm:px-6 py-3 text-xs text-muted-foreground tabular-nums">
              {heroCaption}
            </figcaption>
          )}
        </motion.figure>

        {/* Concise Swiss metadata ledger */}
        <dl className="mt-8 grid grid-cols-2 lg:grid-cols-4 border-y border-border divide-y lg:divide-y-0 lg:divide-x divide-border">
          {metadata.map((row, idx) => (
            <motion.div
              key={row.label}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : idx * 0.06,
                ease: EASE_OUT,
              }}
              className="px-4 sm:px-6 py-5 first:pl-0 lg:first:pl-0"
            >
              <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                {row.label}
              </dt>
              <dd className="mt-2 text-sm sm:text-base font-medium text-foreground tabular-nums">
                {row.value}
              </dd>
            </motion.div>
          ))}
        </dl>

        {/* Secondary detail diptych */}
        {detailPlates.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {detailPlates.map((plate, idx) => (
              <motion.figure
                key={plate.image}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: shouldReduceMotion ? 0 : idx * 0.08,
                  ease: EASE_OUT,
                }}
                className="group overflow-hidden rounded-xl border border-border bg-card"
              >
                <div className="aspect-[16/11] w-full overflow-hidden bg-muted">
                  <img
                    src={plate.image}
                    alt={plate.alt}
                    loading="lazy"
                    className={`h-full w-full object-cover ${
                      shouldReduceMotion
                        ? ""
                        : "transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    }`}
                  />
                </div>
                <figcaption className="border-t border-border px-4 py-3 text-xs text-muted-foreground tabular-nums">
                  {plate.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default PortfolioFeaturedProject;
