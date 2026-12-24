"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

export interface GalleryPlate {
  src: string;
  alt: string;
  label: string;
}

export interface HeroParallaxGalleryProps {
  eyebrow?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  topRow?: GalleryPlate[];
  bottomRow?: GalleryPlate[];
}

const DEFAULT_TOP_ROW: GalleryPlate[] = [
  { src: "/media/heroes/hero-01.webp", alt: "Bright minimalist living room with large architectural window", label: "House 01 · Oslo" },
  { src: "/media/heroes/hero-02.webp", alt: "Open-plan modern residence illuminated by natural daylight", label: "Pavilion 04 · Zurich" },
  { src: "/media/heroes/hero-04.webp", alt: "Black and white wood credenza positioned against a calm plaster wall", label: "Credenza · Milan" },
  { src: "/media/heroes/hero-08.webp", alt: "Minimal empty interior framed by wide glass sliding doors", label: "Loft 07 · Tokyo" },
];

const DEFAULT_BOTTOM_ROW: GalleryPlate[] = [
  { src: "/media/portfolios/portfolio-03.webp", alt: "Minimal suspended sculptural white object hanging from ceiling", label: "Vessel · Aarhus" },
  { src: "/media/portfolios/portfolio-06.webp", alt: "Hand-finished matte white ceramic object with fine surface relief", label: "Relief 02 · Kyoto" },
  { src: "/media/features/feature-01.webp", alt: "Sculpted chair and wooden table in a quiet daylight room", label: "Study · Antwerp" },
  { src: "/media/heroes/hero-07.webp", alt: "Warm timber paneled architectural door set inside a plaster corridor", label: "Portal · Basel" },
];

export function HeroParallaxGallery({
  eyebrow = "Bramble Architecture Index",
  headline = "A living archive of calm residential spaces.",
  description = "Explore 1,200+ documented homes, joinery details, and lighting studies indexed by material, daylight orientation, and footprint.",
  primaryCtaLabel = "Explore archive",
  primaryCtaHref = "#archive",
  secondaryCtaLabel = "Submit a project",
  secondaryCtaHref = "#submit",
  topRow = DEFAULT_TOP_ROW,
  bottomRow = DEFAULT_BOTTOM_ROW,
}: HeroParallaxGalleryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const topX = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const bottomX = useTransform(scrollYProgress, [0, 1], ["-6%", "4%"]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-background pb-16 pt-16 text-foreground sm:pb-24 sm:pt-24"
    >
      {/* Centered Value Prop */}
      <div className="mx-auto max-w-4xl px-6 text-center sm:px-10">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-xs font-medium text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
          {eyebrow}
        </p>

        <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-6xl">
          {headline}
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href={primaryCtaHref}
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {primaryCtaLabel}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
          <a
            href={secondaryCtaHref}
            className="inline-flex items-center rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            {secondaryCtaLabel}
          </a>
        </div>
      </div>

      {/* Dual-Row Scroll-Linked Gallery */}
      <div className="relative mt-14 space-y-5 sm:mt-16">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent sm:w-28"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-28"
          aria-hidden="true"
        />

        <motion.div
          style={prefersReducedMotion ? undefined : { x: topX }}
          className="flex gap-4 px-6 sm:gap-5"
        >
          {topRow.map((plate) => (
            <figure
              key={plate.label}
              className="w-[72vw] shrink-0 overflow-hidden rounded-2xl border border-border bg-card p-1.5 sm:w-[44vw] lg:w-[29vw]"
            >
              <div className="aspect-[16/10] overflow-hidden rounded-xl bg-muted">
                <img
                  src={plate.src}
                  alt={plate.alt}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-2 pb-1 pt-2 text-xs font-medium text-muted-foreground">
                {plate.label}
              </figcaption>
            </figure>
          ))}
        </motion.div>

        <motion.div
          style={prefersReducedMotion ? undefined : { x: bottomX }}
          className="flex gap-4 px-6 sm:gap-5"
        >
          {bottomRow.map((plate) => (
            <figure
              key={plate.label}
              className="w-[72vw] shrink-0 overflow-hidden rounded-2xl border border-border bg-card p-1.5 sm:w-[44vw] lg:w-[29vw]"
            >
              <div className="aspect-[16/10] overflow-hidden rounded-xl bg-muted">
                <img
                  src={plate.src}
                  alt={plate.alt}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-2 pb-1 pt-2 text-xs font-medium text-muted-foreground">
                {plate.label}
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default HeroParallaxGallery;
