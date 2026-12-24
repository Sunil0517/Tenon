"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export interface ObjectSpecItem {
  label: string;
  value: string;
}

export interface HeroObjectShowcaseProps {
  collection?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  imageSrc?: string;
  imageAlt?: string;
  plinthLabel?: string;
  specs?: ObjectSpecItem[];
}

export function HeroObjectShowcase({
  collection = "SOLVAY ATELIER · EDITION 07",
  headline = "Form carved for quiet listening.",
  description = "Machined from a single billet of anodized aluminum and paired with linen acoustic baffling. Built to anchor desks, galleries, and listening rooms.",
  primaryCtaLabel = "Reserve edition",
  primaryCtaHref = "#reserve",
  secondaryCtaLabel = "Inspect acoustics",
  secondaryCtaHref = "#specs",
  imageSrc = "/media/heroes/hero-studio-monolith.jpg",
  imageAlt = "Sculptural monolithic acoustic object resting on a minimalist architectural plinth",
  plinthLabel = "MONOLITH ONE · ANODIZED SLATE",
  specs = [
    { label: "Enclosure", value: "CNC 6061 Aluminum" },
    { label: "Frequency", value: "38 Hz – 24 kHz" },
    { label: "Weight", value: "4.6 kg" },
  ],
}: HeroObjectShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative w-full overflow-hidden bg-background text-foreground">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 sm:px-10 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Left Minimalist Editorial Copy */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-muted-foreground">
              {collection}
            </p>

            <h1 className="mt-6 text-4xl font-medium leading-[1.06] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.5rem]">
              {headline}
            </h1>

            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              {description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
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
                className="group inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                {secondaryCtaLabel}
                <ArrowUpRight
                  className="h-4 w-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <dl className="mt-12 divide-y divide-border border-y border-border">
            {specs.map((spec) => (
              <div
                key={spec.label}
                className="flex items-center justify-between py-3 text-xs"
              >
                <dt className="text-muted-foreground">{spec.label}</dt>
                <dd className="font-mono font-medium text-foreground">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Architectural Plinth Frame */}
        <div className="lg:col-span-7">
          <div className="relative rounded-[2rem] border border-border bg-muted/40 p-4 sm:p-8">
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, -8, 0] }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative overflow-hidden rounded-[1.5rem] border border-border/80 bg-card shadow-[0_36px_80px_-36px_rgba(15,17,21,0.3)] dark:shadow-[0_36px_80px_-36px_rgba(0,0,0,0.88)]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-muted">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>

            {/* Architectural Plinth Base */}
            <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
              <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground">
                {plinthLabel}
              </span>
              <span className="h-1.5 w-10 rounded-full bg-border" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroObjectShowcase;
