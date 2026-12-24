"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export interface HeroMetric {
  label: string;
  value: string;
}

export interface HeroImageBottomProps {
  eyebrow?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  highlights?: string[];
  imageSrc?: string;
  imageAlt?: string;
  metrics?: HeroMetric[];
}

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroImageBottom({
  eyebrow = "Ledgerly Treasury",
  headline = "Cash visibility built for finance teams that move weekly.",
  description = "Unify bank feeds, rolling revenue cohorts, and board-ready variance memos without maintaining brittle spreadsheet models.",
  primaryCtaLabel = "Get started",
  primaryCtaHref = "#start",
  secondaryCtaLabel = "Talk to finance ops",
  secondaryCtaHref = "#contact",
  highlights = ["SOC 2 Type II", "Direct ERP sync", "No spreadsheet imports"],
  imageSrc = "/media/features/analytics-dashboard.svg",
  imageAlt = "Ledgerly treasury analytics dashboard displaying net revenue retention, KPI summaries, and segment forecasts",
  metrics = [
    { value: "42 hrs", label: "Saved per quarterly close" },
    { value: "$4.8B", label: "Annualized volume tracked" },
    { value: "99.98%", label: "Ledger reconciliation accuracy" },
  ],
}: HeroImageBottomProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const plateY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const plateScale = useTransform(scrollYProgress, [0, 1], [1, 1.03]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-background text-foreground"
    >
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-16 sm:px-10 sm:pb-24 sm:pt-24 lg:px-12">
        {/* Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_EXPO }}
            className="text-xs font-semibold tracking-[0.14em] text-brand uppercase"
          >
            {eyebrow}
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: EASE_EXPO }}
            className="mt-4 text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-6xl"
          >
            {headline}
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: EASE_EXPO }}
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {description}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: EASE_EXPO }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
          >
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
          </motion.div>

          <motion.ul
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground"
          >
            {highlights.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                {item}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Full-Width Scroll-Lift Showcase Plate */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: plateY, scale: plateScale }}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.26, ease: EASE_EXPO }}
          className="relative mt-12 sm:mt-14"
        >
          <div className="rounded-3xl border border-border bg-card p-2 shadow-[0_24px_80px_-30px_rgba(15,17,21,0.22)] dark:shadow-[0_24px_80px_-30px_rgba(0,0,0,0.75)] sm:p-3">
            <div className="overflow-hidden rounded-2xl border border-border bg-muted/40">
              <img
                src={imageSrc}
                alt={imageAlt}
                className="block h-auto w-full object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* Bottom Metric Hairline */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-border rounded-2xl border border-border bg-card sm:mt-12 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {metrics.map((metric) => (
            <div key={metric.label} className="px-6 py-5 text-center">
              <div className="text-2xl font-semibold tracking-tight text-card-foreground sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroImageBottom;
