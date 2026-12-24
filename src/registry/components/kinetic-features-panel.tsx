"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Gauge, Palette, ShieldCheck, Sparkles } from "lucide-react";

export interface KineticFeatureItem {
  id: string;
  label: string;
  headline: string;
  copy: string;
  badge: string;
  stat: string;
}

export interface KineticFeaturesPanelProps {
  eyebrow?: string;
  heading?: string;
  items?: KineticFeatureItem[];
  className?: string;
}

const DEFAULT_ITEMS: KineticFeatureItem[] = [
  { id: "speed", label: "Sub-second loads", headline: "Zero wasted JavaScript on static sections", copy: "Keep landing pages effortless to parse by shipping interactive client islands only where motion or state genuinely lives.", badge: "Performance", stat: "99 Lighthouse" },
  { id: "tokens", label: "Semantic theming", headline: "One CSS variable file governs every hue", copy: "Swap palettes globally across light and dark mode without hunting through dozens of hardcoded utility classes.", badge: "Design Tokens", stat: "16 Variables" },
  { id: "motion", label: "Kinetic polish", headline: "Springs tuned for restraint, never distraction", copy: "Every reveal and hover indicator honors prefers-reduced-motion out of the box with crisp accessible fallbacks.", badge: "Motion Craft", stat: "60fps Composited" },
  { id: "safety", label: "Clean-room code", headline: "Strict TypeScript with zero vendor lock-in", copy: "Copy standalone files directly into your app repository with verified local assets and MIT licensing.", badge: "Open Source", stat: "MIT License" },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function KineticFeaturesPanel({
  eyebrow = "Kinetic Panel",
  heading = "Fluid interaction meets disciplined engineering",
  items = DEFAULT_ITEMS,
  className = "",
}: KineticFeaturesPanelProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const prefersReduced = useReducedMotion() ?? false;
  const active = items.find((i) => i.id === activeId) ?? items[0];
  const icons = [Gauge, Palette, Sparkles, ShieldCheck];
  const activeIdx = Math.max(items.findIndex((i) => i.id === active?.id), 0);
  const ActiveIcon = icons[activeIdx % icons.length];

  if (!active) return null;

  return (
    <section className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {heading}
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-2 lg:col-span-5" role="tablist" aria-label="Kinetic features">
            {items.map((item, idx) => {
              const selected = item.id === active.id;
              const Icon = icons[idx % icons.length];
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(item.id)}
                  className={`relative flex items-center justify-between overflow-hidden rounded-xl border px-5 py-4 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    selected
                      ? "border-brand/50 bg-card text-foreground shadow-xs"
                      : "border-border bg-transparent text-muted-foreground hover:bg-card/60 hover:text-foreground"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="kinetic-panel-bar"
                      aria-hidden="true"
                      className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-brand"
                      transition={
                        prefersReduced
                          ? { duration: 0.01 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                    />
                  )}
                  <span className="flex items-center gap-3">
                    <Icon className={`h-4 w-4 ${selected ? "text-brand" : ""}`} aria-hidden="true" />
                    <span className="text-sm font-medium sm:text-base">{item.label}</span>
                  </span>
                  <span className="font-mono text-[11px] tabular-nums opacity-65">0{idx + 1}</span>
                </button>
              );
            })}
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 sm:p-10 lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand/10 blur-3xl"
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -14 }}
                transition={prefersReduced ? { duration: 0.01 } : { duration: 0.24, ease: EASE_OUT }}
                className="relative z-10 flex h-full flex-col justify-between gap-10"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 text-brand">
                      <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-border bg-muted px-3 py-1 font-mono text-[11px] text-foreground">
                      {active.badge}
                    </span>
                  </div>
                  <h3 className="mt-7 text-2xl font-semibold tracking-tight text-card-foreground sm:text-3xl">
                    {active.headline}
                  </h3>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {active.copy}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-border pt-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      Benchmark
                    </p>
                    <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums text-foreground">
                      {active.stat}
                    </p>
                  </div>
                  <a
                    href={`#${active.id}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Explore
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default KineticFeaturesPanel;
