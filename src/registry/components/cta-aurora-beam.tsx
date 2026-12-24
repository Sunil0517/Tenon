"use client";

import { motion, MotionConfig } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export interface CtaAuroraBeamProps {
  badge?: string;
  heading?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  footnote?: string;
  className?: string;
}

export function CtaAuroraBeam({
  badge = "Ready to ship faster",
  heading = "Turn complex product workflows into calm, measurable software.",
  description = "Launch with zero lock-in, full source ownership, and semantic tokens calibrated for both crisp daylight and deep studio dark modes.",
  primaryCtaLabel = "Start free workspace",
  primaryCtaHref = "#start",
  secondaryCtaLabel = "Book architecture review",
  secondaryCtaHref = "#demo",
  footnote = "No credit card required · Deploy in under five minutes",
  className = "",
}: CtaAuroraBeamProps) {
  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="cta-aurora-heading"
        className={`w-full bg-background py-16 md:py-24 ${className}`}
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-foreground px-6 py-20 text-center text-background shadow-sm sm:px-12 md:py-24 dark:bg-card dark:text-card-foreground">
            {/* Subtle architectural grid overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />

            {/* Slow-drifting indigo aurora beams */}
            <motion.div
              aria-hidden="true"
              initial={{ x: "-10%", y: "-8%", scale: 1 }}
              animate={{
                x: ["-10%", "12%", "-6%", "-10%"],
                y: ["-8%", "6%", "10%", "-8%"],
                scale: [1, 1.12, 0.96, 1],
              }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[36rem] -translate-x-1/2 rounded-full bg-brand/35 blur-[110px] dark:bg-brand/25"
            />
            <motion.div
              aria-hidden="true"
              initial={{ x: "18%", y: "10%", opacity: 0.45 }}
              animate={{
                x: ["18%", "-14%", "10%", "18%"],
                y: ["10%", "-10%", "4%", "10%"],
                opacity: [0.4, 0.65, 0.4, 0.4],
              }}
              transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -bottom-36 left-1/2 h-80 w-[30rem] -translate-x-1/2 rounded-full bg-indigo-400/25 blur-[100px] dark:bg-brand/20"
            />

            {/* Vignette for clean typography legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.28)_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.45)_100%)]"
            />

            <div className="relative z-10 mx-auto max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-background/90 backdrop-blur-xs dark:border-border dark:bg-muted/70 dark:text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                {badge}
              </div>

              <h2
                id="cta-aurora-heading"
                className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl md:leading-[1.1]"
              >
                {heading}
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-background/75 sm:text-lg dark:text-muted-foreground">
                {description}
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={primaryCtaHref}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-medium text-brand-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-foreground sm:w-auto dark:focus-visible:ring-offset-card"
                >
                  {primaryCtaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={secondaryCtaHref}
                  className="inline-flex h-11 w-full items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 text-sm font-medium text-background transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto dark:border-border dark:bg-background/40 dark:text-foreground dark:hover:bg-accent"
                >
                  {secondaryCtaLabel}
                </a>
              </div>

              <p className="mt-7 font-mono text-[11px] tracking-wide text-background/60 dark:text-muted-foreground">
                {footnote}
              </p>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default CtaAuroraBeam;
