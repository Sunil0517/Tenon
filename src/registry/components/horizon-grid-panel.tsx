"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Globe, Layers, Radar, Terminal } from "lucide-react";

export interface HorizonGridPanelProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  className?: string;
}

const PANELS = [
  { id: "edge", icon: Globe, label: "Global Edge", value: "38 POPs", desc: "Static assets and previews cached close to every developer worldwide." },
  { id: "cli", icon: Terminal, label: "Instant Copy", value: "1 file", desc: "Self-contained TSX drops into any React 19 or Next.js route with zero bloat." },
  { id: "tokens", icon: Layers, label: "Theme Parity", value: "Light/Dark", desc: "Semantic variables align cleanly with Shadcn Tailwind v4 setups." },
  { id: "vitals", icon: Radar, label: "Observability", value: "< 50 ms", desc: "Lean bundles preserve snappy Core Web Vitals out of the box." },
];

export function HorizonGridPanel({
  eyebrow = "Horizon Grid",
  heading = "Engineered for speed across every layer",
  description = "A crisp architectural grid panel pairing subtle vanishing-point perspective lines with four balanced system pillars.",
  className = "",
}: HorizonGridPanelProps) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <section className={`relative w-full overflow-hidden bg-background py-20 text-foreground sm:py-28 ${className}`}>
      {/* Subtle architectural perspective grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 opacity-40 [mask-image:linear-gradient(to_top,black,transparent)]"
      >
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(to right, color-mix(in srgb, var(--border) 90%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--border) 90%, transparent) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            transform: "perspective(420px) rotateX(55deg)",
            transformOrigin: "bottom center",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {PANELS.map((panel, idx) => {
            const Icon = panel.icon;
            return (
              <motion.article
                key={panel.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={prefersReduced ? { duration: 0.01 } : { duration: 0.4, delay: idx * 0.06 }}
                className="flex flex-col justify-between bg-card/95 p-7 backdrop-blur-xs"
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-brand" aria-hidden="true" />
                  <span className="font-mono text-xs font-medium text-muted-foreground">
                    0{idx + 1}
                  </span>
                </div>
                <div className="mt-10">
                  <p className="text-2xl font-semibold tracking-tight tabular-nums text-foreground">
                    {panel.value}
                  </p>
                  <h3 className="mt-1 text-sm font-medium text-foreground">{panel.label}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {panel.desc}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HorizonGridPanel;
