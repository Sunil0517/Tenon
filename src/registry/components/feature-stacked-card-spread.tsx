"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Layers } from "lucide-react";

export interface SpreadCardItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  rotateDeg: number;
  offsetX: number;
}

export interface FeatureStackedCardSpreadProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  cards?: SpreadCardItem[];
  className?: string;
}

const DEFAULT_CARDS: SpreadCardItem[] = [
  { id: "s1", index: "01", title: "Telemetry", subtitle: "Latency & SLO tracing", imageSrc: "/media/features/api-metrics.svg", imageAlt: "API latency sparklines plate", rotateDeg: -9, offsetX: -120 },
  { id: "s2", index: "02", title: "Dashboards", subtitle: "Unified KPI overviews", imageSrc: "/media/features/analytics-dashboard.svg", imageAlt: "Analytics dashboard overview plate", rotateDeg: -3, offsetX: -40 },
  { id: "s3", index: "03", title: "Automation", subtitle: "Composable workflow graphs", imageSrc: "/media/features/workflow-canvas.svg", imageAlt: "Workflow automation node graph plate", rotateDeg: 3, offsetX: 40 },
  { id: "s4", index: "04", title: "Tokens", subtitle: "Theme parity everywhere", imageSrc: "/media/features/design-tokens.svg", imageAlt: "Design tokens specimen plate", rotateDeg: 9, offsetX: 120 },
];

export function FeatureStackedCardSpread({
  eyebrow = "Modular Suite",
  heading = "Four focused modules that fan open on demand",
  description = "Hover the deck or select Spread to inspect every layer of the workspace simultaneously.",
  cards = DEFAULT_CARDS,
  className = "",
}: FeatureStackedCardSpreadProps) {
  const [spread, setSpread] = useState(false);
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <section className={`w-full overflow-hidden bg-background py-20 text-foreground sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
          <button
            type="button"
            onClick={() => setSpread((prev) => !prev)}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-brand/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Layers className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            {spread ? "Stack cards" : "Spread cards"}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Desktop interactive fan deck */}
        <div
          onMouseEnter={() => setSpread(true)}
          onMouseLeave={() => setSpread(false)}
          className="relative mx-auto mt-14 hidden h-[330px] max-w-4xl items-center justify-center md:flex"
        >
          {cards.map((card, idx) => {
            const targetX = spread ? (idx - (cards.length - 1) / 2) * 215 : card.offsetX * 0.45;
            const targetRotate = spread ? 0 : card.rotateDeg;
            const targetY = spread ? 0 : Math.abs(idx - 1.5) * 10;
            return (
              <motion.article
                key={card.id}
                animate={
                  prefersReduced
                    ? { x: (idx - 1.5) * 210, rotate: 0, y: 0 }
                    : { x: targetX, rotate: targetRotate, y: targetY }
                }
                transition={
                  prefersReduced
                    ? { duration: 0.01 }
                    : { type: "spring", stiffness: 220, damping: 24, mass: 0.9 }
                }
                style={{ zIndex: idx + 1 }}
                className="absolute w-[235px] overflow-hidden rounded-2xl border border-border bg-card shadow-lg"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-border bg-muted/40">
                  <img
                    src={card.imageSrc}
                    alt={card.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand">
                    {card.index} · Module
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-card-foreground">{card.title}</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">{card.subtitle}</p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Mobile clean 2x2 grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:hidden">
          {cards.map((card) => (
            <article key={card.id} className="overflow-hidden rounded-2xl border border-border bg-card">
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-border bg-muted/40">
                <img src={card.imageSrc} alt={card.imageAlt} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand">{card.index} · Module</p>
                <h3 className="mt-1 text-base font-semibold text-card-foreground">{card.title}</h3>
                <p className="mt-0.5 text-xs text-muted-foreground">{card.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureStackedCardSpread;
