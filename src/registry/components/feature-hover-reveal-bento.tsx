"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Globe, Layers, Shield, Sparkles, Zap } from "lucide-react";

export interface FeatureHoverRevealBentoProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  className?: string;
}

const LATENCY_BARS = [
  { region: "IAD", ms: 24, pct: 32 },
  { region: "FRA", ms: 31, pct: 44 },
  { region: "SIN", ms: 42, pct: 58 },
  { region: "NRT", ms: 38, pct: 52 },
  { region: "GRU", ms: 49, pct: 68 },
];

const SPARKLINE_POINTS = "0,34 22,28 44,30 66,18 88,22 110,12 132,14 154,6 176,10 200,3";

export function FeatureHoverRevealBento({
  eyebrow = "Interactive Bento",
  title = "Layers of capability waiting beneath the surface",
  description = "Hover any tile to uncover live metrics, architectural cues, and direct next actions across the platform.",
  className = "",
}: FeatureHoverRevealBentoProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className={`bg-background text-foreground w-full py-20 sm:py-28 ${className}`}
      aria-labelledby="feature-hover-reveal-bento-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-brand mb-3 text-xs font-semibold tracking-[0.14em] uppercase">
              {eyebrow}
            </p>
            <h2
              id="feature-hover-reveal-bento-heading"
              className="text-foreground text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              {title}
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-sm leading-relaxed sm:text-base">
            {description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6 lg:gap-5">
          {/* Tile 1: Wide feature with micro sparkline */}
          <motion.article
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="group border-border bg-card relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:border-brand/40 hover:shadow-md md:col-span-4 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="border-border bg-muted text-foreground inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors group-hover:border-brand/40 group-hover:text-brand">
                  <Zap className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-foreground mt-4 text-xl font-semibold tracking-tight sm:text-2xl">
                  Real-time throughput control
                </h3>
                <p className="text-muted-foreground mt-2 max-w-md text-sm leading-relaxed">
                  Shape traffic spikes gracefully with adaptive concurrency queues and automatic cold-start elimination.
                </p>
              </div>
              <span className="border-border bg-background text-foreground inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 group-hover:border-brand group-hover:bg-brand group-hover:text-brand-foreground">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </div>

            <div className="border-border bg-muted/40 mt-6 rounded-xl border p-4 transition-colors duration-300 group-hover:bg-accent/60">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground font-mono uppercase">
                  Requests / sec
                </span>
                <span className="text-foreground font-mono font-semibold tabular-nums">
                  148.4k{" "}
                  <span className="text-brand ml-1 opacity-75 transition-opacity group-hover:opacity-100">
                    +18.2%
                  </span>
                </span>
              </div>
              <svg
                viewBox="0 0 200 40"
                className="mt-3 h-10 w-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="bentoSparkGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="var(--brand)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d={`M0,40 L${SPARKLINE_POINTS.replace(/ /g, " L")} L200,40 Z`}
                  fill="url(#bentoSparkGrad)"
                  className="opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                />
                <polyline
                  points={SPARKLINE_POINTS}
                  fill="none"
                  stroke="var(--brand)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="text-muted-foreground mt-2 max-h-0 overflow-hidden text-xs opacity-0 transition-all duration-300 group-hover:max-h-10 group-hover:opacity-100">
                Zero dropped frames observed across 32 edge regions over the past 24 hours.
              </p>
            </div>
          </motion.article>

          {/* Tile 2: Tall photographic craft tile */}
          <motion.article
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="group border-border relative flex min-h-[290px] flex-col justify-end overflow-hidden rounded-2xl border md:col-span-2 md:row-span-2"
          >
            <img
              src="/media/portfolios/portfolio-11.webp"
              alt="Desk lamp illuminating textured sculpture and studio craft tools"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-zinc-950/92 via-zinc-950/45 to-zinc-950/15 transition-opacity duration-300 group-hover:from-zinc-950/95"
            />

            <div className="relative z-10 p-6 text-white">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-zinc-950/40 backdrop-blur-sm">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-white">
                Tactile studio precision
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                Every spacing unit, easing curve, and border contrast ships tuned for daylight and dark canvases.
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-white opacity-80 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                <span>Inspect design spec</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
            </div>
          </motion.article>

          {/* Tile 3: Edge latency micro-bars */}
          <motion.article
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group border-border bg-card flex min-h-[240px] flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:border-brand/40 hover:shadow-md md:col-span-2"
          >
            <div className="flex items-center justify-between">
              <span className="border-border bg-muted text-foreground inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors group-hover:text-brand">
                <Globe className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-muted-foreground font-mono text-[11px] uppercase">
                p95 Latency
              </span>
            </div>

            <div className="mt-5 space-y-2">
              {LATENCY_BARS.map((bar) => (
                <div key={bar.region} className="flex items-center gap-2.5 text-xs">
                  <span className="text-muted-foreground w-8 font-mono">
                    {bar.region}
                  </span>
                  <div className="bg-muted h-1.5 flex-1 overflow-hidden rounded-full">
                    <div
                      className="bg-foreground/70 group-hover:bg-brand h-full rounded-full transition-all duration-500"
                      style={{ width: `${bar.pct}%` }}
                    />
                  </div>
                  <span className="text-foreground w-9 text-right font-mono tabular-nums">
                    {bar.ms}ms
                  </span>
                </div>
              ))}
            </div>

            <p className="text-foreground mt-4 flex items-center justify-between text-xs font-medium">
              <span>Global mesh routing</span>
              <ArrowUpRight className="text-muted-foreground group-hover:text-brand h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </p>
          </motion.article>

          {/* Tile 4: Security card with hover reveal */}
          <motion.article
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="group border-border bg-card relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:border-brand/40 hover:shadow-md md:col-span-2"
          >
            <div className="flex items-center justify-between">
              <span className="border-border bg-muted text-foreground inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors group-hover:text-brand">
                <Shield className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="bg-brand/10 text-brand rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase">
                Verified
              </span>
            </div>

            <div className="mt-6">
              <h3 className="text-foreground text-lg font-semibold tracking-tight">
                Isolated by default
              </h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                Scoped permissions, KMS-backed encryption, and signed audit trails guard every tenant boundary.
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-border pt-3.5 text-xs">
              <span className="text-muted-foreground font-mono">
                SOC 2 Type II
              </span>
              <span className="text-brand inline-flex items-center gap-1 font-medium transition-transform group-hover:translate-x-0.5">
                Details
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </motion.article>

          {/* Tile 5: Bottom wide global lattice preview */}
          <motion.article
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="group border-border bg-card grid min-h-[200px] grid-cols-1 overflow-hidden rounded-2xl border transition-all duration-300 hover:border-brand/40 hover:shadow-md md:col-span-4 md:grid-cols-12"
          >
            <div className="flex flex-col justify-between p-6 md:col-span-6">
              <span className="border-border bg-muted text-foreground inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors group-hover:text-brand">
                <Layers className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="mt-5">
                <h3 className="text-foreground text-lg font-semibold tracking-tight sm:text-xl">
                  Composable regional topology
                </h3>
                <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                  Pin regulated workloads to compliant zones while broadcasting public assets globally.
                </p>
              </div>
            </div>
            <div className="border-border bg-muted/30 relative overflow-hidden border-t md:col-span-6 md:border-t-0 md:border-l">
              <img
                src="/media/features/global-latency.svg"
                alt="Isometric global edge network lattice showing routing arcs across seven regions"
                className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
            </div>
          </motion.article>

          {/* Tile 6: Minimal architectural accent */}
          <motion.article
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="group border-border relative flex min-h-[200px] flex-col justify-end overflow-hidden rounded-2xl border md:col-span-2"
          >
            <img
              src="/media/portfolios/portfolio-07.webp"
              alt="Minimal white pendant light hanging in a quiet architectural space"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/25 to-transparent"
            />
            <div className="relative z-10 flex items-end justify-between p-5 text-white">
              <div>
                <p className="font-mono text-[10px] tracking-widest text-zinc-300 uppercase">
                  Uptime
                </p>
                <p className="text-2xl font-semibold tabular-nums">99.99%</p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-white/90 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

export default FeatureHoverRevealBento;
