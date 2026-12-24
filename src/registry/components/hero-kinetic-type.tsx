"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Terminal } from "lucide-react";

export interface HeroStatItem {
  value: string;
  label: string;
}

export interface HeroKineticTypeProps {
  badge?: string;
  prefix?: string;
  verbs?: string[];
  suffix?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  intervalMs?: number;
  stats?: HeroStatItem[];
}

export function HeroKineticType({
  badge = "Gridline System Engine",
  prefix = "One design graph to",
  verbs = ["compose", "validate", "document", "publish"],
  suffix = "every interface.",
  description = "Keep Figma tokens, React primitives, and accessibility contracts synchronized automatically across product squads.",
  primaryCtaLabel = "Explore the platform",
  primaryCtaHref = "#platform",
  secondaryCtaLabel = "Read the docs",
  secondaryCtaHref = "#docs",
  intervalMs = 2400,
  stats = [
    { value: "14ms", label: "Median token sync latency" },
    { value: "120+", label: "Accessible base primitives" },
    { value: "0", label: "Manual handoff spreadsheets" },
  ],
}: HeroKineticTypeProps) {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const safeVerbs = verbs.length > 0 ? verbs : ["ship"];

  useEffect(() => {
    if (prefersReducedMotion || safeVerbs.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % safeVerbs.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [intervalMs, prefersReducedMotion, safeVerbs.length]);

  const activeVerb = safeVerbs[index % safeVerbs.length];

  return (
    <section className="relative w-full overflow-hidden bg-background text-foreground">
      {/* Subtle Architectural Dot Grid */}
      <div
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(color-mix(in_srgb,var(--foreground)_10%,transparent)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_40%,black,transparent)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-20 sm:px-10 sm:pb-24 sm:pt-28 lg:px-12">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
          <Terminal className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
          <span>{badge}</span>
        </div>

        {/* Kinetic Masked Headline */}
        <h1 className="mt-8 max-w-5xl text-4xl font-semibold leading-[1.06] tracking-[-0.04em] text-foreground sm:text-6xl lg:text-[4.5rem]">
          <span className="block">{prefix}</span>
          <span className="relative inline-flex h-[1.15em] items-center overflow-hidden align-bottom text-brand">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={activeVerb}
                initial={prefersReducedMotion ? false : { y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { y: "-100%", opacity: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 340,
                  damping: 32,
                  mass: 0.9,
                }}
                className="inline-block pr-3"
              >
                {activeVerb}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="inline">{suffix}</span>
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-xl">
          {description}
        </p>

        {/* Action Row + Verb Progress Pills */}
        <div className="mt-9 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-3.5">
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

          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label="Select workflow verb"
          >
            {safeVerbs.map((verb, i) => {
              const isActive = i === index % safeVerbs.length;
              return (
                <button
                  key={verb}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setIndex(i)}
                  className={`rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                    isActive
                      ? "bg-brand text-brand-foreground"
                      : "border border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {verb}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Hairline Stat Strip */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-3 sm:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="font-mono text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {stat.value}
              </span>
              <span className="text-xs text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroKineticType;
