"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, TrendingUp } from "lucide-react";

export interface GrowthMilestone {
  id: string;
  quarter: string;
  metric: string;
  label: string;
  detail: string;
  x: number;
  y: number;
}

export interface HeroGrowthPathProps {
  badge?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  milestones?: GrowthMilestone[];
}

const DEFAULT_MILESTONES: GrowthMilestone[] = [
  {
    id: "q1",
    quarter: "Q1",
    metric: "$1.2M",
    label: "Annual recurring base",
    detail: "Self-serve telemetry cohort hits 118% net retention.",
    x: 68,
    y: 232,
  },
  {
    id: "q2",
    quarter: "Q2",
    metric: "$2.9M",
    label: "Multi-seat expansion",
    detail: "Automated usage alerts cut expansion cycle time by 34%.",
    x: 215,
    y: 186,
  },
  {
    id: "q3",
    quarter: "Q3",
    metric: "$5.4M",
    label: "Enterprise rollouts",
    detail: "SOC 2 Type II unlocks 14 global platform contracts.",
    x: 365,
    y: 120,
  },
  {
    id: "q4",
    quarter: "Q4",
    metric: "$9.8M",
    label: "Forecasted run rate",
    detail: "Live scenario modeling keeps board variance under 1.8%.",
    x: 520,
    y: 44,
  },
];

const CURVE_PATH =
  "M 24 252 C 110 248, 145 208, 215 186 C 285 164, 300 142, 365 120 C 425 99, 465 66, 520 44";

const AREA_PATH = `${CURVE_PATH} L 520 278 L 24 278 Z`;

export function HeroGrowthPath({
  badge = "Harborline Forecasting",
  headline = "See every compounding inflection before the quarter closes.",
  description = "Unify billing cohorts, pipeline velocity, and expansion signals into one living trajectory model built for finance and revenue teams.",
  primaryCtaLabel = "Build your forecast",
  primaryCtaHref = "#forecast",
  secondaryCtaLabel = "Explore sample model",
  secondaryCtaHref = "#model",
  milestones = DEFAULT_MILESTONES,
}: HeroGrowthPathProps) {
  const safeMilestones = milestones.length > 0 ? milestones : DEFAULT_MILESTONES;
  const [activeId, setActiveId] = useState(
    safeMilestones[safeMilestones.length - 1].id
  );
  const prefersReducedMotion = useReducedMotion();
  const gradientId = useId();
  const areaGradId = useId();

  const activeMilestone =
    safeMilestones.find((item) => item.id === activeId) ?? safeMilestones[0];

  return (
    <section className="relative w-full overflow-hidden bg-background text-foreground">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 sm:px-10 sm:py-24 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Left Copy */}
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
            <TrendingUp className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            <span>{badge}</span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-5xl">
            {headline}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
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
        </div>

        {/* Right Trajectory Card */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-[0_28px_80px_-34px_rgba(15,17,21,0.22)] dark:shadow-[0_28px_80px_-34px_rgba(0,0,0,0.82)] sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Selected milestone · {activeMilestone.quarter}
                </p>
                <div className="mt-1 min-h-[2.75rem] overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeMilestone.id}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-wrap items-baseline gap-3"
                    >
                      <span className="font-mono text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                        {activeMilestone.metric}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {activeMilestone.label}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="flex items-center gap-1 rounded-full border border-border bg-muted/60 p-1">
                {safeMilestones.map((item) => {
                  const isActive = item.id === activeMilestone.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      className={`rounded-full px-3 py-1 font-mono text-xs transition-colors ${
                        isActive
                          ? "bg-brand text-brand-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {item.quarter}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive SVG Growth Curve */}
            <div className="relative mt-5">
              <svg
                viewBox="0 0 560 304"
                className="h-auto w-full overflow-visible"
                role="img"
                aria-label="Interactive upward revenue growth trajectory with selectable quarterly milestones"
              >
                <defs>
                  <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="var(--brand)" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id={areaGradId} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="var(--brand)" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Horizontal Grid Lines */}
                {[70, 138, 206, 274].map((yPos) => (
                  <line
                    key={yPos}
                    x1="24"
                    x2="536"
                    y1={yPos}
                    y2={yPos}
                    stroke="var(--border)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                ))}

                {/* Soft Area Fill */}
                <motion.path
                  d={AREA_PATH}
                  fill={`url(#${areaGradId})`}
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.35 }}
                />

                {/* Animated Growth Path */}
                <motion.path
                  d={CURVE_PATH}
                  fill="none"
                  stroke={`url(#${gradientId})`}
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={prefersReducedMotion ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Interactive Milestone Dots */}
                {safeMilestones.map((item) => {
                  const isActive = item.id === activeMilestone.id;
                  return (
                    <g
                      key={item.id}
                      onClick={() => setActiveId(item.id)}
                      onMouseEnter={() => setActiveId(item.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${item.quarter}: ${item.metric}`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveId(item.id);
                        }
                      }}
                    >
                      {isActive && (
                        <>
                          <line
                            x1={item.x}
                            x2={item.x}
                            y1={item.y}
                            y2="278"
                            stroke="var(--brand)"
                            strokeOpacity="0.35"
                            strokeWidth="1.25"
                            strokeDasharray="3 4"
                          />
                          <circle
                            cx={item.x}
                            cy={item.y}
                            r="15"
                            fill="var(--brand)"
                            fillOpacity="0.16"
                          />
                        </>
                      )}
                      <circle
                        cx={item.x}
                        cy={item.y}
                        r={isActive ? 7 : 5.5}
                        fill={isActive ? "var(--brand)" : "var(--card)"}
                        stroke="var(--brand)"
                        strokeWidth="2.5"
                      />
                      <text
                        x={item.x}
                        y="292"
                        textAnchor="middle"
                        className="fill-muted-foreground font-mono text-[11px]"
                      >
                        {item.quarter}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Active Milestone Note */}
            <div className="mt-5 rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
              {activeMilestone.detail}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroGrowthPath;
