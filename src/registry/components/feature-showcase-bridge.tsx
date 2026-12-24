"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Database, Layers, Sparkles } from "lucide-react";

export interface FeatureShowcaseBridgeProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  leftTitle?: string;
  leftDescription?: string;
  rightTitle?: string;
  rightDescription?: string;
  bridgeLabel?: string;
  className?: string;
}

export function FeatureShowcaseBridge({
  eyebrow = "Unified Pipeline",
  heading = "Bridge raw design tokens to production React cleanly",
  description = "One transparent compilation layer keeps visual systems, source files, and AI prompt specifications permanently aligned.",
  leftTitle = "Design Source",
  leftDescription = "Tokens, typography ramps, layout rules, and dark-mode contrast pairs.",
  rightTitle = "Production Output",
  rightDescription = "Standalone TypeScript files, live previews, and structured AI prompts.",
  bridgeLabel = "Zero-config sync",
  className = "",
}: FeatureShowcaseBridgeProps) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <section className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>

        <div className="mt-14 grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">
          <div className="rounded-2xl border border-border bg-card p-7 shadow-xs">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-muted text-foreground">
              <Database className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-lg font-semibold text-card-foreground">{leftTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {leftDescription}
            </p>
            <div className="mt-5 space-y-2 border-t border-border pt-4 font-mono text-xs text-muted-foreground">
              <div className="flex justify-between">
                <span>--color-brand</span>
                <span className="text-foreground">#3B5BDB</span>
              </div>
              <div className="flex justify-between">
                <span>--radius</span>
                <span className="text-foreground">0.625rem</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-3 py-2 lg:w-44">
            <span className="rounded-full border border-brand/30 bg-brand/10 px-3 py-1 font-mono text-[11px] font-medium text-brand">
              {bridgeLabel}
            </span>
            <div className="relative flex h-12 w-full items-center justify-center">
              <div className="h-px w-full bg-border lg:block hidden" />
              <div className="w-px h-12 bg-border lg:hidden" />
              {!prefersReduced && (
                <motion.span
                  aria-hidden="true"
                  className="absolute hidden h-2 w-2 rounded-full bg-brand shadow-[0_0_12px_var(--brand)] lg:block"
                  initial={{ left: "0%" }}
                  animate={{ left: "100%" }}
                  transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                />
              )}
              <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border border-brand/40 bg-card text-brand shadow-xs">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <ArrowRight className="hidden h-4 w-4 text-muted-foreground lg:block" aria-hidden="true" />
          </div>

          <div className="rounded-2xl border border-brand/35 bg-card p-7 shadow-xs">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 text-brand">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-lg font-semibold text-card-foreground">{rightTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {rightDescription}
            </p>
            <div className="mt-5 space-y-2 border-t border-border pt-4 font-mono text-xs text-muted-foreground">
              <div className="flex justify-between">
                <span>components/*.tsx</span>
                <span className="text-emerald-600 dark:text-emerald-400">Compiled</span>
              </div>
              <div className="flex justify-between">
                <span>prompts/*.md</span>
                <span className="text-emerald-600 dark:text-emerald-400">Synced</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeatureShowcaseBridge;
