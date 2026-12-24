"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, RotateCcw } from "lucide-react";

export interface HeroStaggeredWordmarkProps {
  eyebrow?: string;
  lines?: string[];
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  locationLabel?: string;
}

const DEFAULT_LINES = ["TYPOGRAPHY", "SHAPED FOR", "PERMANENCE"];

export function HeroStaggeredWordmark({
  eyebrow = "MARROW PRESS · FOUNDRY & ARCHIVE",
  lines = DEFAULT_LINES,
  description = "Independent typefaces, architectural monographs, and bespoke digital flagships engineered with disciplined optical balance across print and screen.",
  primaryCtaLabel = "License typefaces",
  primaryCtaHref = "#typefaces",
  secondaryCtaLabel = "View specimens",
  secondaryCtaHref = "#specimens",
  locationLabel = "ZÜRICH · EST. 2019",
}: HeroStaggeredWordmarkProps) {
  const [replayKey, setReplayKey] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const safeLines = lines.length > 0 ? lines : DEFAULT_LINES;

  return (
    <section className="relative w-full overflow-hidden bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-24 lg:px-12">
        {/* Top Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-muted-foreground">
            {eyebrow}
          </span>
          <div className="flex items-center gap-4">
            <span className="hidden font-mono text-[11px] tracking-[0.14em] text-muted-foreground sm:inline">
              {locationLabel}
            </span>
            <button
              type="button"
              onClick={() => setReplayKey((prev) => prev + 1)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Replay
            </button>
          </div>
        </div>

        {/* Monumental Staggered Masked Wordmark */}
        <h1
          key={replayKey}
          className="mt-10 select-none text-[clamp(2.8rem,9.2vw,7.4rem)] font-bold uppercase leading-[0.9] tracking-[-0.055em] text-foreground sm:mt-14"
        >
          {safeLines.map((line, lineIdx) => {
            const words = line.trim().split(/\s+/);
            const isMiddleAccent = lineIdx === 1;

            return (
              <span
                key={`${line}-${lineIdx}`}
                className="flex flex-wrap items-baseline gap-x-[0.22em] overflow-hidden pb-[0.06em]"
              >
                {words.map((word, wordIdx) => {
                  const delay = lineIdx * 0.1 + wordIdx * 0.07;
                  return (
                    <span
                      key={`${word}-${wordIdx}`}
                      className="inline-block overflow-hidden"
                    >
                      <motion.span
                        initial={
                          prefersReducedMotion ? false : { y: "108%", opacity: 0.01 }
                        }
                        animate={{ y: "0%", opacity: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 260,
                          damping: 28,
                          mass: 0.9,
                          delay,
                        }}
                        className={`inline-block ${
                          isMiddleAccent ? "text-brand" : "text-foreground"
                        }`}
                      >
                        {word}
                      </motion.span>
                    </span>
                  );
                })}
              </span>
            );
          })}
        </h1>

        {/* Bottom Copy & Action Row */}
        <motion.div
          key={`footer-${replayKey}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.36 }}
          className="mt-12 flex flex-col justify-between gap-8 border-t border-border pt-8 lg:flex-row lg:items-end"
        >
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>

          <div className="flex shrink-0 flex-wrap items-center gap-3.5">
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
        </motion.div>
      </div>
    </section>
  );
}

export default HeroStaggeredWordmark;
