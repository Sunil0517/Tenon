"use client";

import React, { useId, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export type ChartPeriodKey = "7D" | "30D" | "90D" | "1Y";

export interface ChartDataPoint {
  label: string;
  value: number;
  previousValue?: number;
  note?: string;
}

export interface ChartPeriodSeries {
  key: ChartPeriodKey;
  headline: string;
  sublabel: string;
  delta: string;
  deltaDirection: "up" | "down";
  comparisonLabel: string;
  points: ChartDataPoint[];
}

export interface StatsInteractiveChartProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  periods?: ChartPeriodSeries[];
  defaultPeriod?: ChartPeriodKey;
  unitPrefix?: string;
  unitSuffix?: string;
  showComparison?: boolean;
  className?: string;
}

const DEFAULT_PERIODS: ChartPeriodSeries[] = [
  {
    key: "7D",
    headline: "$48,920",
    sublabel: "Net expansion revenue across the last 7 days",
    delta: "+12.4%",
    deltaDirection: "up",
    comparisonLabel: "vs. $43,520 prior week",
    points: [
      { label: "Mon", value: 5840, previousValue: 5320, note: "18 upgrades" },
      { label: "Tue", value: 6420, previousValue: 5790, note: "22 upgrades" },
      { label: "Wed", value: 6180, previousValue: 6040, note: "19 upgrades" },
      { label: "Thu", value: 7290, previousValue: 6210, note: "27 upgrades" },
      { label: "Fri", value: 7850, previousValue: 6680, note: "31 upgrades" },
      { label: "Sat", value: 7160, previousValue: 6510, note: "24 upgrades" },
      { label: "Sun", value: 8180, previousValue: 6970, note: "29 upgrades" },
    ],
  },
  {
    key: "30D",
    headline: "$214,600",
    sublabel: "Monthly recurring revenue added in the last 30 days",
    delta: "+18.9%",
    deltaDirection: "up",
    comparisonLabel: "vs. $180,480 prior 30 days",
    points: [
      { label: "May 01", value: 18400, previousValue: 16200, note: "Baseline close" },
      { label: "May 05", value: 21200, previousValue: 17900, note: "Seat expansion" },
      { label: "May 09", value: 20400, previousValue: 18600, note: "2 annual renewals" },
      { label: "May 13", value: 24800, previousValue: 19400, note: "Enterprise tier" },
      { label: "May 17", value: 26300, previousValue: 21100, note: "Self-serve surge" },
      { label: "May 21", value: 25100, previousValue: 22400, note: "Seasonal dip" },
      { label: "May 25", value: 28900, previousValue: 23800, note: "Team rollouts" },
      { label: "May 28", value: 31400, previousValue: 25200, note: "Q2 close wave" },
      { label: "May 30", value: 34200, previousValue: 26900, note: "Record week" },
    ],
  },
  {
    key: "90D",
    headline: "$612,400",
    sublabel: "Cumulative net new ARR over the trailing quarter",
    delta: "+26.3%",
    deltaDirection: "up",
    comparisonLabel: "vs. $484,880 prior quarter",
    points: [
      { label: "W1", value: 41200, previousValue: 35600, note: "Quarter kickoff" },
      { label: "W3", value: 46800, previousValue: 37400, note: "Launch week" },
      { label: "W5", value: 44900, previousValue: 39200, note: "Churn dip" },
      { label: "W7", value: 53400, previousValue: 41800, note: "Partner channel" },
      { label: "W9", value: 58900, previousValue: 45100, note: "Multi-year deals" },
      { label: "W11", value: 64200, previousValue: 49300, note: "Platform v3" },
      { label: "W13", value: 71800, previousValue: 54700, note: "Quarter close" },
    ],
  },
  {
    key: "1Y",
    headline: "$2.84M",
    sublabel: "Annualized recurring revenue trajectory across 12 months",
    delta: "+142%",
    deltaDirection: "up",
    comparisonLabel: "vs. $1.17M prior year",
    points: [
      { label: "Jun", value: 118000, previousValue: 74000, note: "Series A launch" },
      { label: "Aug", value: 142000, previousValue: 86000, note: "Usage billing" },
      { label: "Oct", value: 171000, previousValue: 98000, note: "EU region live" },
      { label: "Dec", value: 196000, previousValue: 114000, note: "Annual lock-ins" },
      { label: "Feb", value: 234000, previousValue: 132000, note: "SSO release" },
      { label: "Apr", value: 279000, previousValue: 151000, note: "Scale tier" },
      { label: "May", value: 312000, previousValue: 169000, note: "Run-rate peak" },
    ],
  },
];

const VIEW_WIDTH = 860;
const VIEW_HEIGHT = 280;
const PAD_LEFT = 56;
const PAD_RIGHT = 18;
const PAD_TOP = 20;
const PAD_BOTTOM = 36;
const PLOT_W = VIEW_WIDTH - PAD_LEFT - PAD_RIGHT;
const PLOT_H = VIEW_HEIGHT - PAD_TOP - PAD_BOTTOM;

interface PointXY {
  x: number;
  y: number;
}

function buildSmoothPath(coords: PointXY[]): string {
  if (coords.length === 0) return "";
  if (coords.length === 1) return `M ${coords[0].x} ${coords[0].y}`;

  let path = `M ${coords[0].x.toFixed(2)} ${coords[0].y.toFixed(2)}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[Math.max(i - 1, 0)];
    const p1 = coords[i];
    const p2 = coords[i + 1];
    const p3 = coords[Math.min(i + 2, coords.length - 1)];

    const tension = 0.18;
    const cp1x = p1.x + (p2.x - p0.x) * tension;
    const cp1y = p1.y + (p2.y - p0.y) * tension;
    const cp2x = p2.x - (p3.x - p1.x) * tension;
    const cp2y = p2.y - (p3.y - p1.y) * tension;

    path += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return path;
}

function formatCompact(value: number, prefix: string, suffix: string): string {
  if (value >= 1_000_000) {
    return `${prefix}${(value / 1_000_000).toFixed(2)}M${suffix}`;
  }
  if (value >= 1_000) {
    const rounded = value >= 100_000 ? (value / 1_000).toFixed(0) : (value / 1_000).toFixed(1);
    return `${prefix}${rounded}K${suffix}`;
  }
  return `${prefix}${value.toLocaleString("en-US")}${suffix}`;
}

function formatExact(value: number, prefix: string, suffix: string): string {
  return `${prefix}${Math.round(value).toLocaleString("en-US")}${suffix}`;
}

export function StatsInteractiveChart({
  eyebrow = "Revenue Velocity",
  title = "Compounding growth you can inspect down to the day",
  description = "Switch reporting windows and scrub across the curve to compare live performance against the prior period baseline.",
  periods = DEFAULT_PERIODS,
  defaultPeriod = "30D",
  unitPrefix = "$",
  unitSuffix = "",
  showComparison = true,
  className = "",
}: StatsInteractiveChartProps) {
  const prefersReducedMotion = useReducedMotion();
  const gradientId = useId().replace(/:/g, "");
  const [selectedKey, setSelectedKey] = useState<ChartPeriodKey>(defaultPeriod);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const activeSeries = useMemo(
    () => periods.find((p) => p.key === selectedKey) ?? periods[0],
    [periods, selectedKey]
  );

  const chartGeometry = useMemo(() => {
    const pts = activeSeries?.points ?? [];
    const allValues: number[] = [];
    for (const pt of pts) {
      allValues.push(pt.value);
      if (showComparison && typeof pt.previousValue === "number") {
        allValues.push(pt.previousValue);
      }
    }

    const rawMin = allValues.length > 0 ? Math.min(...allValues) : 0;
    const rawMax = allValues.length > 0 ? Math.max(...allValues) : 100;
    const span = Math.max(rawMax - rawMin, 1);
    const yMin = Math.max(0, Math.floor((rawMin - span * 0.16) / 100) * 100);
    const yMax = Math.ceil((rawMax + span * 0.14) / 100) * 100;
    const yRange = Math.max(yMax - yMin, 1);

    const toX = (idx: number) =>
      pts.length <= 1 ? PAD_LEFT + PLOT_W / 2 : PAD_LEFT + (idx / (pts.length - 1)) * PLOT_W;
    const toY = (val: number) => PAD_TOP + (1 - (val - yMin) / yRange) * PLOT_H;

    const primaryCoords: PointXY[] = pts.map((pt, idx) => ({
      x: toX(idx),
      y: toY(pt.value),
    }));

    const previousCoords: PointXY[] = showComparison
      ? pts
          .map((pt, idx) =>
            typeof pt.previousValue === "number"
              ? { x: toX(idx), y: toY(pt.previousValue) }
              : null
          )
          .filter((item): item is PointXY => item !== null)
      : [];

    const linePath = buildSmoothPath(primaryCoords);
    const baselineY = PAD_TOP + PLOT_H;
    const areaPath =
      primaryCoords.length > 0
        ? `${linePath} L ${primaryCoords[primaryCoords.length - 1].x.toFixed(2)} ${baselineY.toFixed(2)} L ${primaryCoords[0].x.toFixed(2)} ${baselineY.toFixed(2)} Z`
        : "";
    const previousPath =
      previousCoords.length === pts.length ? buildSmoothPath(previousCoords) : "";

    const ticks = [0, 0.33, 0.66, 1].map((t) => {
      const value = yMin + (1 - t) * yRange;
      return {
        y: PAD_TOP + t * PLOT_H,
        value,
      };
    });

    return { primaryCoords, previousCoords, linePath, areaPath, previousPath, ticks, baselineY };
  }, [activeSeries, showComparison]);

  if (!activeSeries || activeSeries.points.length === 0) {
    return null;
  }

  const activeIndex = hoveredIndex !== null && hoveredIndex < activeSeries.points.length ? hoveredIndex : null;
  const activePoint = activeIndex !== null ? activeSeries.points[activeIndex] : null;
  const activeCoord = activeIndex !== null ? chartGeometry.primaryCoords[activeIndex] : null;
  const activeDeltaPct =
    activePoint && typeof activePoint.previousValue === "number" && activePoint.previousValue > 0
      ? ((activePoint.value - activePoint.previousValue) / activePoint.previousValue) * 100
      : null;

  const handlePointerMove = (event: React.PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = ((event.clientX - rect.left) / Math.max(rect.width, 1)) * VIEW_WIDTH;
    const ratio = (relX - PAD_LEFT) / PLOT_W;
    const clamped = Math.max(0, Math.min(1, ratio));
    const idx = Math.round(clamped * (activeSeries.points.length - 1));
    setHoveredIndex(idx);
  };

  const tooltipPercentX = activeCoord ? (activeCoord.x / VIEW_WIDTH) * 100 : 50;
  const alignRight = tooltipPercentX > 68;
  const alignLeft = tooltipPercentX < 24;

  return (
    <section
      className={`w-full bg-background py-16 text-foreground sm:py-24 ${className}`.trim()}
      aria-labelledby={`chart-heading-${gradientId}`}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-brand">
              {eyebrow}
            </p>
            <h2
              id={`chart-heading-${gradientId}`}
              className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              {title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {description}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Chart time period"
            className="inline-flex w-fit items-center gap-1 rounded-full border border-border bg-card p-1"
          >
            {periods.map((period) => {
              const isSelected = period.key === activeSeries.key;
              return (
                <button
                  key={period.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedKey(period.key);
                    setHoveredIndex(null);
                  }}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isSelected
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={`period-pill-${gradientId}`}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 rounded-full bg-primary"
                    />
                  )}
                  <span className="relative z-10 tabular-nums">{period.key}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          {/* KPI header strip */}
          <div className="flex flex-col gap-4 border-b border-border px-6 py-6 sm:flex-row sm:items-end sm:justify-between sm:px-8">
            <div>
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-4xl font-semibold tracking-tight text-foreground tabular-nums sm:text-5xl">
                  {activePoint
                    ? formatExact(activePoint.value, unitPrefix, unitSuffix)
                    : activeSeries.headline}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium tabular-nums ${
                    (activeDeltaPct !== null ? activeDeltaPct >= 0 : activeSeries.deltaDirection === "up")
                      ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                      : "bg-destructive/10 text-destructive"
                  }`}
                >
                  {(activeDeltaPct !== null ? activeDeltaPct >= 0 : activeSeries.deltaDirection === "up") ? (
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {activeDeltaPct !== null
                    ? `${activeDeltaPct >= 0 ? "+" : ""}${activeDeltaPct.toFixed(1)}%`
                    : activeSeries.delta}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                {activePoint
                  ? `${activePoint.label}${activePoint.note ? ` · ${activePoint.note}` : ""}`
                  : activeSeries.sublabel}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
                Current ({activeSeries.key})
              </span>
              {showComparison && chartGeometry.previousPath && (
                <span className="inline-flex items-center gap-2">
                  <span
                    className="h-0.5 w-4 border-t border-dashed border-muted-foreground"
                    aria-hidden="true"
                  />
                  {activePoint && typeof activePoint.previousValue === "number"
                    ? `Prior (${formatExact(activePoint.previousValue, unitPrefix, unitSuffix)})`
                    : activeSeries.comparisonLabel}
                </span>
              )}
            </div>
          </div>

          {/* Pure SVG interactive chart */}
          <div className="relative px-3 pb-4 pt-6 sm:px-6">
            <svg
              viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
              className="h-[240px] w-full touch-none select-none sm:h-[280px]"
              role="img"
              aria-label={`${title} (${activeSeries.key} period)`}
              onPointerMove={handlePointerMove}
              onPointerLeave={() => setHoveredIndex(null)}
            >
              <defs>
                <linearGradient id={`area-${gradientId}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.24" />
                  <stop offset="85%" stopColor="var(--brand)" stopOpacity="0.02" />
                  <stop offset="100%" stopColor="var(--brand)" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Horizontal gridlines + Y labels */}
              {chartGeometry.ticks.map((tick, idx) => (
                <g key={idx}>
                  <line
                    x1={PAD_LEFT}
                    y1={tick.y}
                    x2={VIEW_WIDTH - PAD_RIGHT}
                    y2={tick.y}
                    stroke="var(--border)"
                    strokeWidth="1"
                  />
                  <text
                    x={PAD_LEFT - 10}
                    y={tick.y + 4}
                    textAnchor="end"
                    className="fill-muted-foreground text-[11px] tabular-nums"
                  >
                    {formatCompact(tick.value, unitPrefix, unitSuffix)}
                  </text>
                </g>
              ))}

              {/* Previous period comparison dashed line */}
              {showComparison && chartGeometry.previousPath && (
                <path
                  d={chartGeometry.previousPath}
                  fill="none"
                  stroke="var(--muted-foreground)"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              )}

              {/* Area fill */}
              <motion.path
                key={`area-${activeSeries.key}`}
                d={chartGeometry.areaPath}
                fill={`url(#area-${gradientId})`}
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.45, ease: "easeOut" }}
              />

              {/* Primary line */}
              <motion.path
                key={`line-${activeSeries.key}`}
                d={chartGeometry.linePath}
                fill="none"
                stroke="var(--brand)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
                }
              />

              {/* Crosshair + active dot */}
              {activeCoord && activePoint && (
                <g pointerEvents="none">
                  <line
                    x1={activeCoord.x}
                    y1={PAD_TOP}
                    x2={activeCoord.x}
                    y2={chartGeometry.baselineY}
                    stroke="var(--brand)"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  {showComparison &&
                    typeof activePoint.previousValue === "number" &&
                    chartGeometry.previousCoords[activeIndex ?? 0] && (
                      <circle
                        cx={chartGeometry.previousCoords[activeIndex ?? 0].x}
                        cy={chartGeometry.previousCoords[activeIndex ?? 0].y}
                        r="3.5"
                        fill="var(--card)"
                        stroke="var(--muted-foreground)"
                        strokeWidth="1.75"
                      />
                    )}
                  <circle
                    cx={activeCoord.x}
                    cy={activeCoord.y}
                    r="8"
                    fill="var(--brand)"
                    fillOpacity="0.18"
                  />
                  <circle
                    cx={activeCoord.x}
                    cy={activeCoord.y}
                    r="4.5"
                    fill="var(--card)"
                    stroke="var(--brand)"
                    strokeWidth="2.5"
                  />
                </g>
              )}

              {/* X-axis labels */}
              {activeSeries.points.map((pt, idx) => {
                const coord = chartGeometry.primaryCoords[idx];
                if (!coord) return null;
                const isActive = idx === activeIndex;
                return (
                  <text
                    key={`${activeSeries.key}-${pt.label}`}
                    x={coord.x}
                    y={VIEW_HEIGHT - 10}
                    textAnchor="middle"
                    className={`text-[11px] tabular-nums transition-colors ${
                      isActive ? "fill-foreground font-medium" : "fill-muted-foreground"
                    }`}
                  >
                    {pt.label}
                  </text>
                );
              })}
            </svg>

            {/* Floating tooltip card */}
            {activeCoord && activePoint && (
              <div
                style={{
                  left: `${tooltipPercentX}%`,
                  top: `${Math.max(12, (activeCoord.y / VIEW_HEIGHT) * 70)}%`,
                }}
                className={`pointer-events-none absolute z-10 w-44 rounded-xl border border-border bg-popover/95 px-3.5 py-2.5 shadow-lg backdrop-blur-sm transition-transform duration-150 ${
                  alignRight
                    ? "-translate-x-full -translate-y-1/2"
                    : alignLeft
                      ? "translate-x-2 -translate-y-1/2"
                      : "-translate-x-1/2 -translate-y-full"
                }`}
              >
                <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  {activePoint.label}
                </p>
                <p className="mt-1 text-base font-semibold text-foreground tabular-nums">
                  {formatExact(activePoint.value, unitPrefix, unitSuffix)}
                </p>
                {typeof activePoint.previousValue === "number" && (
                  <p className="mt-0.5 text-[11px] text-muted-foreground tabular-nums">
                    Prior: {formatExact(activePoint.previousValue, unitPrefix, unitSuffix)}
                  </p>
                )}
                {activePoint.note && (
                  <p className="mt-1.5 border-t border-border pt-1.5 text-[11px] text-muted-foreground">
                    {activePoint.note}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default StatsInteractiveChart;
