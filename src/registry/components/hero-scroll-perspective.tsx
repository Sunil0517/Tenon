"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Layers } from "lucide-react";

export interface HeroScrollPerspectiveProps {
  badge?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  frameLabel?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export function HeroScrollPerspective({
  badge = "Pebble Ops Console",
  headline = "Release observability that settles flat as you ship.",
  description = "Track live deployment health, tail latency percentiles, and error budgets inside a responsive command plane engineered for fast incident response.",
  primaryCtaLabel = "Open sandbox",
  primaryCtaHref = "#sandbox",
  secondaryCtaLabel = "Explore telemetry",
  secondaryCtaHref = "#telemetry",
  frameLabel = "status.pebble.dev · production-us-east",
  imageSrc = "/media/features/api-metrics.svg",
  imageAlt = "Pebble API observability console showing p95 latency sparklines, throughput histogram, and endpoint health table",
}: HeroScrollPerspectiveProps) {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "center center"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const translateY = useTransform(scrollYProgress, [0, 1], [24, 0]);

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden bg-background text-foreground"
    >
      {/* Subtle Top Glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,color-mix(in_srgb,var(--brand)_14%,transparent),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-16 sm:px-10 sm:pb-28 sm:pt-24 lg:px-12">
        {/* Centered Intro */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
            <Layers className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            <span>{badge}</span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-6xl">
            {headline}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={primaryCtaHref}
              className="group inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {primaryCtaLabel}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={secondaryCtaHref}
              className="inline-flex items-center rounded-lg border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              {secondaryCtaLabel}
            </a>
          </div>
        </div>

        {/* 3D Scroll Perspective Stage */}
        <div className="mt-14 sm:mt-16" style={{ perspective: "1200px" }}>
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    rotateX,
                    scale,
                    y: translateY,
                    transformOrigin: "center top",
                  }
            }
            className="mx-auto max-w-5xl rounded-3xl border border-border bg-card p-2 shadow-[0_32px_90px_-30px_rgba(15,17,21,0.28)] dark:shadow-[0_32px_90px_-30px_rgba(0,0,0,0.85)] sm:p-3"
          >
            {/* Window Header */}
            <div className="flex items-center justify-between rounded-t-2xl border-b border-border bg-muted/60 px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
              </div>
              <span className="font-mono text-[11px] text-muted-foreground">{frameLabel}</span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium text-brand uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                Live
              </span>
            </div>

            {/* Product Plate */}
            <div className="overflow-hidden rounded-b-2xl bg-muted/30">
              <img
                src={imageSrc}
                alt={imageAlt}
                className="block h-auto w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroScrollPerspective;
