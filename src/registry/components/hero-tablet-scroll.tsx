"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, BarChart3 } from "lucide-react";

export interface HeroTabletScrollProps {
  badge?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  screenSrc?: string;
  screenAlt?: string;
  deviceLabel?: string;
}

export function HeroTabletScroll({
  badge = "Trellis Analytics",
  headline = "Executive notebooks built to travel smoothly from SQL to boardroom.",
  description = "Query live warehouse tables, pin verified cohort views, and present crisp interactive dashboards that level out cleanly on any screen.",
  primaryCtaLabel = "Open workspace",
  primaryCtaHref = "#workspace",
  secondaryCtaLabel = "Explore demo",
  secondaryCtaHref = "#demo",
  screenSrc = "/media/features/analytics-dashboard.svg",
  screenAlt = "Trellis Analytics dashboard inside a sleek tablet frame displaying revenue cohorts and KPI charts",
  deviceLabel = "trellis.app/workspace/q4-review",
}: HeroTabletScrollProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "center center"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [30, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-background text-foreground"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[400px] bg-[radial-gradient(ellipse_62%_50%_at_50%_0%,color-mix(in_srgb,var(--brand)_12%,transparent),transparent_72%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-16 sm:px-10 sm:pb-28 sm:pt-24 lg:px-12">
        {/* Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
            <BarChart3 className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            <span>{badge}</span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.75rem]">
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

        {/* Tablet Device Scroll Frame */}
        <div className="mt-14 sm:mt-16" style={{ perspective: "1350px" }}>
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    rotateX,
                    scale,
                    y,
                    transformOrigin: "center top",
                  }
            }
            className="mx-auto max-w-4xl rounded-[2.25rem] border border-border bg-card p-3 shadow-[0_38px_90px_-34px_rgba(15,17,21,0.34)] ring-1 ring-border/70 dark:shadow-[0_38px_90px_-34px_rgba(0,0,0,0.88)] sm:rounded-[2.75rem] sm:p-4"
          >
            {/* Tablet Top Camera Bezel */}
            <div className="flex items-center justify-center pb-2.5 sm:pb-3" aria-hidden="true">
              <span className="flex h-3 w-3 items-center justify-center rounded-full bg-muted ring-1 ring-border">
                <span className="h-1 w-1 rounded-full bg-foreground/40" />
              </span>
            </div>

            {/* Inner Viewport */}
            <div className="overflow-hidden rounded-[1.5rem] border border-border bg-background sm:rounded-[1.85rem]">
              <div className="flex items-center justify-between border-b border-border bg-muted/60 px-4 py-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-border" />
                  <span className="h-2 w-2 rounded-full bg-border" />
                </div>
                <span className="truncate font-mono text-[11px] text-muted-foreground">
                  {deviceLabel}
                </span>
                <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
              </div>

              <div className="bg-muted/20">
                <img
                  src={screenSrc}
                  alt={screenAlt}
                  className="block h-auto w-full object-cover"
                />
              </div>
            </div>

            {/* Subtle Home Indicator Bar */}
            <div className="flex justify-center pt-2.5 sm:pt-3" aria-hidden="true">
              <span className="h-1 w-24 rounded-full bg-border" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroTabletScroll;
