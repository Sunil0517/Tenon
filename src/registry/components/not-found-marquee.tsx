"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Home, ArrowUpRight } from "lucide-react";

export interface NotFoundMarqueeProps {
  tickerText?: string;
  heading?: string;
  description?: string;
  homeHref?: string;
  docsHref?: string;
}

export function NotFoundMarquee({
  tickerText = "PAGE NOT FOUND · 404 · OFF THE MAP · ",
  heading = "You wandered outside the grid",
  description = "The address may have moved or been renamed. Pick a working route below and we'll get you right back on track.",
  homeHref = "/",
  docsHref = "/components",
}: NotFoundMarqueeProps) {
  const prefersReduced = useReducedMotion();
  const track = Array.from({ length: 6 }, () => tickerText).join("");

  return (
    <section className="flex min-h-[540px] w-full flex-col justify-between overflow-hidden bg-background py-12 text-foreground">
      {/* Top marquee band */}
      <div className="overflow-hidden border-y border-border bg-muted/40 py-4">
        <motion.div
          className="flex w-max whitespace-nowrap font-mono text-2xl font-bold tracking-widest text-foreground/20 sm:text-4xl"
          animate={prefersReduced ? undefined : { x: ["0%", "-50%"] }}
          transition={
            prefersReduced
              ? undefined
              : { repeat: Number.POSITIVE_INFINITY, duration: 24, ease: "linear" }
          }
        >
          <span className="pr-8">{track}</span>
          <span className="pr-8" aria-hidden="true">
            {track}
          </span>
        </motion.div>
      </div>

      {/* Center copy */}
      <div className="mx-auto max-w-2xl px-6 py-12 text-center">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          {heading}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={homeHref}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Take me home
          </a>
          <a
            href={docsHref}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Browse components
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Bottom reverse marquee band */}
      <div className="overflow-hidden border-y border-border bg-brand/5 py-3">
        <motion.div
          className="flex w-max whitespace-nowrap font-mono text-sm font-semibold tracking-[0.22em] text-brand"
          animate={prefersReduced ? undefined : { x: ["-50%", "0%"] }}
          transition={
            prefersReduced
              ? undefined
              : { repeat: Number.POSITIVE_INFINITY, duration: 28, ease: "linear" }
          }
        >
          <span className="pr-6">{track}</span>
          <span className="pr-6" aria-hidden="true">
            {track}
          </span>
        </motion.div>
      </div>
    </section>
  );
}

export default NotFoundMarquee;
