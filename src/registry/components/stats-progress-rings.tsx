"use client";

import React, { useEffect, useRef } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

export type RingTone = "brand" | "emerald" | "foreground" | "amber";

export interface ProgressRingItem {
  id: string;
  label: string;
  value: number;
  decimals?: number;
  suffix?: string;
  target: string;
  description: string;
  tone?: RingTone;
}

export interface StatsProgressRingsProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  items?: ProgressRingItem[];
  className?: string;
}

const DEFAULT_ITEMS: ProgressRingItem[] = [
  {
    id: "sla",
    label: "Platform SLA",
    value: 99.9,
    decimals: 1,
    suffix: "%",
    target: "Target ≥ 99.5%",
    description: "Contracted uptime sustained across primary compute clusters.",
    tone: "emerald",
  },
  {
    id: "cache",
    label: "Edge Cache Hit",
    value: 94.2,
    decimals: 1,
    suffix: "%",
    target: "Target ≥ 90%",
    description: "Share of read requests served straight from regional PoPs.",
    tone: "brand",
  },
  {
    id: "adoption",
    label: "Team Adoption",
    value: 87,
    decimals: 0,
    suffix: "%",
    target: "Avg. first 30 days",
    description: "Invited engineers shipping at least one workflow weekly.",
    tone: "foreground",
  },
  {
    id: "resolution",
    label: "First-Pass Resolution",
    value: 91.5,
    decimals: 1,
    suffix: "%",
    target: "Median reply 11m",
    description: "Support inquiries closed without escalation or follow-up.",
    tone: "amber",
  },
];

const TONE_STROKES: Record<RingTone, string> = {
  brand: "var(--brand)",
  emerald: "#10b981",
  foreground: "var(--foreground)",
  amber: "#f59e0b",
};

const TONE_BADGES: Record<RingTone, string> = {
  brand: "bg-brand/10 text-brand",
  emerald: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  foreground: "bg-muted text-foreground",
  amber: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
};

function formatValue(val: number, decimals: number, suffix: string): string {
  return `${val.toFixed(decimals)}${suffix}`;
}

interface RingCardProps {
  item: ProgressRingItem;
  index: number;
  inView: boolean;
  prefersReducedMotion: boolean | null;
}

function RingCard({ item, index, inView, prefersReducedMotion }: RingCardProps) {
  const valueRef = useRef<HTMLSpanElement>(null);
  const clamped = Math.max(0, Math.min(100, item.value));
  const decimals = item.decimals ?? 0;
  const suffix = item.suffix ?? "%";
  const tone = item.tone ?? "brand";
  const strokeColor = TONE_STROKES[tone];
  const radius = 56;
  const size = 148;
  const center = size / 2;

  useEffect(() => {
    const node = valueRef.current;
    if (!node) return;
    if (!inView || prefersReducedMotion) {
      node.textContent = formatValue(clamped, decimals, suffix);
      return;
    }

    const controls = animate(0, clamped, {
      duration: 1.05,
      delay: index * 0.09,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(latest) {
        if (valueRef.current) {
          valueRef.current.textContent = formatValue(latest, decimals, suffix);
        }
      },
    });

    return () => {
      controls.stop();
    };
  }, [clamped, decimals, inView, index, prefersReducedMotion, suffix]);

  return (
    <article className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center transition-colors hover:border-foreground/20 sm:p-7">
      <div className="relative flex h-[148px] w-[148px] items-center justify-center">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
          role="img"
          aria-label={`${item.label}: ${formatValue(clamped, decimals, suffix)}`}
        >
          {/* Subtle inner tick ring */}
          <circle
            cx={center}
            cy={center}
            r={radius - 11}
            fill="none"
            stroke="var(--border)"
            strokeWidth="1"
            strokeDasharray="2 6"
          />
          {/* Base track */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="var(--muted)"
            strokeWidth="7"
          />
          {/* Animated foreground arc */}
          <motion.circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth="7"
            strokeLinecap="round"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: inView || prefersReducedMotion ? clamped / 100 : 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    duration: 1.05,
                    delay: index * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
          />
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span
            ref={valueRef}
            className="text-2xl font-semibold tracking-tight text-foreground tabular-nums sm:text-3xl"
          >
            {formatValue(clamped, decimals, suffix)}
          </span>
        </div>
      </div>

      <h3 className="mt-5 text-base font-semibold tracking-tight text-foreground">
        {item.label}
      </h3>
      <span
        className={`mt-2 inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium tabular-nums ${TONE_BADGES[tone]}`}
      >
        {item.target}
      </span>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {item.description}
      </p>
    </article>
  );
}

export function StatsProgressRings({
  eyebrow = "Reliability & Adoption",
  title = "Precision gauges across every SLA promise",
  description = "Verified quarterly scores covering uptime, edge efficiency, active team adoption, and support responsiveness.",
  items = DEFAULT_ITEMS,
  className = "",
}: StatsProgressRingsProps) {
  const prefersReducedMotion = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const inView = useInView(gridRef, { once: true, amount: 0.25 });

  return (
    <section className={`w-full bg-background py-16 text-foreground sm:py-24 ${className}`.trim()}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-brand">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {title}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {items.map((item, idx) => (
            <RingCard
              key={item.id}
              item={item}
              index={idx}
              inView={inView}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsProgressRings;
