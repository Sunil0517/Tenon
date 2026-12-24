"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export interface HeroGradientLineRevealProps {
  edition?: string;
  headline?: string;
  accentLine?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  notes?: string[];
}

export function HeroGradientLineReveal({
  edition = "ISSUE 04 · SYSTEMS & CRAFT",
  headline = "Clarity drawn along a",
  accentLine = "single quiet hairline.",
  description = "Cairn Editorial partners with engineering leaders to turn complex software platforms into unmistakable brands, disciplined documentation, and enduring web architecture.",
  primaryCtaLabel = "Start a conversation",
  primaryCtaHref = "#contact",
  secondaryCtaLabel = "Read case index",
  secondaryCtaHref = "#index",
  notes = [
    "Brand Architecture",
    "Design Systems",
    "Interactive Web",
  ],
}: HeroGradientLineRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative w-full overflow-hidden bg-background text-foreground">
      <div className="relative mx-auto max-w-6xl px-6 py-20 sm:px-10 sm:py-28 lg:px-12">
        {/* Top Animated Horizontal Brand Hairline */}
        <div className="relative h-px w-full overflow-hidden bg-border">
          <motion.div
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "left center" }}
            className="h-full w-full bg-gradient-to-r from-brand via-brand/50 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Vertical Animated Hairline Divider (Desktop) */}
          <div
            className="pointer-events-none hidden lg:absolute lg:inset-y-0 lg:left-[66.666%] lg:block lg:w-px lg:bg-border"
            aria-hidden="true"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top center" }}
              className="h-full w-full bg-gradient-to-b from-brand via-brand/40 to-transparent"
            />
          </div>

          {/* Left Editorial Column */}
          <div className="lg:col-span-8 lg:pr-8">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="font-mono text-xs font-medium tracking-[0.14em] text-brand"
            >
              {edition}
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-foreground sm:text-6xl lg:text-[4.25rem]"
            >
              <span className="block">{headline}</span>
              <span className="block text-muted-foreground">{accentLine}</span>
            </motion.h1>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="mt-10 flex flex-wrap items-center gap-3.5"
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
                className="group inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                {secondaryCtaLabel}
                <ArrowUpRight
                  className="h-4 w-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>

          {/* Right Quiet Context Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col justify-between gap-8 border-t border-border pt-8 lg:col-span-4 lg:border-t-0 lg:pl-8 lg:pt-0"
          >
            <p className="text-base leading-relaxed text-muted-foreground">
              {description}
            </p>

            <ul className="space-y-2.5 border-t border-border pt-5">
              {notes.map((note, idx) => (
                <li
                  key={note}
                  className="flex items-center justify-between text-sm text-foreground"
                >
                  <span>{note}</span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Animated Hairline */}
        <div className="relative mt-14 h-px w-full overflow-hidden bg-border">
          <motion.div
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "right center" }}
            className="h-full w-full bg-gradient-to-l from-brand via-brand/40 to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}

export default HeroGradientLineReveal;
