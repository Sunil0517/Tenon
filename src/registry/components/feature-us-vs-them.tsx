"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, X } from "lucide-react";

export interface ComparisonPoint {
  criterion: string;
  them: string;
  us: string;
}

export interface FeatureUsVsThemProps {
  eyebrow?: string;
  heading?: string;
  themLabel?: string;
  usLabel?: string;
  points?: ComparisonPoint[];
  className?: string;
}

const DEFAULT_POINTS: ComparisonPoint[] = [
  { criterion: "Code ownership", them: "Locked behind private wrapper package", us: "Single clean standalone TSX file" },
  { criterion: "Dark mode support", them: "Manual class overrides per block", us: "Automatic semantic CSS tokens" },
  { criterion: "AI tool compatibility", them: "Screenshots yield generic approximations", us: "Tailored structured Markdown prompts" },
  { criterion: "Media reliability", them: "Hotlinked external demo buckets", us: "Bundled local open-license assets" },
  { criterion: "Server Component safety", them: "Forces client directive everywhere", us: "Zero-JS static markup when possible" },
];

export function FeatureUsVsThem({
  eyebrow = "Why Teams Switch",
  heading = "Compare the old workflow against clean standalone code",
  themLabel = "Legacy UI Kits",
  usLabel = "Tenon Approach",
  points = DEFAULT_POINTS,
  className = "",
}: FeatureUsVsThemProps) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <section className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}>
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {heading}
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={prefersReduced ? { duration: 0.01 } : { duration: 0.45 }}
            className="rounded-2xl border border-border bg-muted/40 p-6 sm:p-8"
          >
            <h3 className="text-lg font-semibold text-muted-foreground">{themLabel}</h3>
            <ul className="mt-6 space-y-5 divide-y divide-border/70">
              {points.map((pt) => (
                <li key={pt.criterion} className="pt-5 first:pt-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                    {pt.criterion}
                  </p>
                  <p className="mt-1.5 flex items-start gap-2.5 text-sm text-muted-foreground">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border bg-background">
                      <X className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
                    </span>
                    {pt.them}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={prefersReduced ? { duration: 0.01 } : { duration: 0.45, delay: 0.08 }}
            className="rounded-2xl border border-brand/45 bg-card p-6 shadow-sm sm:p-8"
          >
            <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <span>{usLabel}</span>
              <span className="rounded-full bg-brand/10 px-2 py-0.5 font-mono text-[10px] font-medium text-brand">
                Recommended
              </span>
            </h3>
            <ul className="mt-6 space-y-5 divide-y divide-border">
              {points.map((pt) => (
                <li key={pt.criterion} className="pt-5 first:pt-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand">
                    {pt.criterion}
                  </p>
                  <p className="mt-1.5 flex items-start gap-2.5 text-sm font-medium text-foreground">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    {pt.us}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default FeatureUsVsThem;
