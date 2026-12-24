"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";

export interface HeroTypeWindowProps {
  badge?: string;
  leadText?: string;
  phrases?: string[];
  trailText?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  intervalMs?: number;
}

const DEFAULT_PHRASES = [
  "customer interviews",
  "field transcripts",
  "usability sessions",
  "support signals",
];

export function HeroTypeWindow({
  badge = "Quarry Research Studio",
  leadText = "Turn scattered",
  phrases = DEFAULT_PHRASES,
  trailText = "into decisions teams trust.",
  description = "Cluster qualitative notes, trace every insight back to its original timestamp, and share concise briefs your product squads actually read.",
  primaryCtaLabel = "Start synthesizing",
  primaryCtaHref = "#start",
  secondaryCtaLabel = "Explore sample brief",
  secondaryCtaHref = "#sample",
  intervalMs = 2800,
}: HeroTypeWindowProps) {
  const safePhrases = phrases.length > 0 ? phrases : DEFAULT_PHRASES;
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || safePhrases.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safePhrases.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [intervalMs, prefersReducedMotion, safePhrases.length]);

  const currentIdx = activeIndex % safePhrases.length;
  const activePhrase = safePhrases[currentIdx];

  return (
    <section className="relative w-full overflow-hidden bg-background text-foreground">
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[380px] -translate-y-1/2 bg-[radial-gradient(ellipse_55%_55%_at_50%_50%,color-mix(in_srgb,var(--brand)_9%,transparent),transparent_72%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-6 py-24 text-center sm:px-10 sm:py-32 lg:px-12">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
          <Compass className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
          <span>{badge}</span>
        </div>

        {/* Editorial Headline with Hairline Rounded Phrase Window */}
        <h1 className="mx-auto mt-8 max-w-4xl text-4xl font-medium leading-[1.22] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[4rem]">
          <span>{leadText}</span>
          <span className="mx-2 my-1 inline-flex min-h-[1.35em] items-center justify-center rounded-full border border-border bg-card px-5 py-1 align-middle shadow-[0_12px_34px_-18px_rgba(15,17,21,0.2)] dark:shadow-[0_12px_34px_-18px_rgba(0,0,0,0.75)] sm:px-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={activePhrase}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, filter: "blur(6px)", y: 8 }
                }
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, filter: "blur(6px)", y: -8 }
                }
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block whitespace-nowrap font-semibold text-brand"
              >
                {activePhrase}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="block sm:mt-1">{trailText}</span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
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

        {/* Subtle Phrase Selector Strip */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Preview input source"
        >
          {safePhrases.map((phrase, idx) => {
            const isActive = idx === currentIdx;
            return (
              <button
                key={phrase}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-full px-3 py-1 text-xs transition-colors ${
                  isActive
                    ? "border border-brand/50 bg-accent font-medium text-brand"
                    : "border border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {phrase}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HeroTypeWindow;
