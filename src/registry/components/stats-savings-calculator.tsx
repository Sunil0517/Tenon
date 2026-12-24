"use client";

import React, { useId, useMemo, useState } from "react";
import { Calculator, Clock, TrendingUp, Users } from "lucide-react";

export interface CalculatorPreset {
  id: string;
  label: string;
  teamSize: number;
  hourlyCost: number;
  hoursSaved: number;
}

export interface StatsSavingsCalculatorProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  defaultTeamSize?: number;
  defaultHourlyCost?: number;
  defaultHoursSaved?: number;
  annualPlatformCost?: number;
  presets?: CalculatorPreset[];
  className?: string;
}

const DEFAULT_PRESETS: CalculatorPreset[] = [
  { id: "startup", label: "Startup", teamSize: 12, hourlyCost: 85, hoursSaved: 3 },
  { id: "growth", label: "Growth", teamSize: 40, hourlyCost: 105, hoursSaved: 4 },
  { id: "enterprise", label: "Enterprise", teamSize: 120, hourlyCost: 125, hoursSaved: 5 },
];

const WORKING_WEEKS_PER_YEAR = 48;

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

function sliderFillStyle(value: number, min: number, max: number): React.CSSProperties {
  const pct = ((value - min) / Math.max(max - min, 1)) * 100;
  return {
    background: `linear-gradient(to right, var(--brand) 0%, var(--brand) ${pct}%, var(--muted) ${pct}%, var(--muted) 100%)`,
  };
}

export function StatsSavingsCalculator({
  eyebrow = "ROI Estimator",
  title = "Model your annual engineering savings",
  description = "Adjust team size, blended hourly rate, and reclaimed hours to estimate direct payroll savings and payback period.",
  defaultTeamSize = 40,
  defaultHourlyCost = 105,
  defaultHoursSaved = 4,
  annualPlatformCost = 24000,
  presets = DEFAULT_PRESETS,
  className = "",
}: StatsSavingsCalculatorProps) {
  const baseId = useId();
  const [teamSize, setTeamSize] = useState(defaultTeamSize);
  const [hourlyCost, setHourlyCost] = useState(defaultHourlyCost);
  const [hoursSaved, setHoursSaved] = useState(defaultHoursSaved);

  const metrics = useMemo(() => {
    const annualHoursReclaimed = teamSize * hoursSaved * WORKING_WEEKS_PER_YEAR;
    const annualGrossSavings = annualHoursReclaimed * hourlyCost;
    const annualNetSavings = annualGrossSavings - annualPlatformCost;
    const monthlySavings = annualGrossSavings / 12;
    const paybackDays =
      annualGrossSavings > 0
        ? Math.max(1, Math.round((annualPlatformCost / annualGrossSavings) * 365))
        : 0;
    const roiMultiple =
      annualPlatformCost > 0 ? annualGrossSavings / annualPlatformCost : 0;
    const costSharePct =
      annualGrossSavings > 0
        ? Math.min(100, Math.max(2, (annualPlatformCost / annualGrossSavings) * 100))
        : 100;

    return {
      annualHoursReclaimed,
      annualGrossSavings,
      annualNetSavings,
      monthlySavings,
      paybackDays,
      roiMultiple,
      costSharePct,
    };
  }, [annualPlatformCost, hourlyCost, hoursSaved, teamSize]);

  const activePresetId = presets.find(
    (p) =>
      p.teamSize === teamSize &&
      p.hourlyCost === hourlyCost &&
      p.hoursSaved === hoursSaved
  )?.id;

  return (
    <section className={`w-full bg-background py-16 text-foreground sm:py-24 ${className}`.trim()}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-brand">
              <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
              {eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {description}
            </p>
          </div>

          <div
            role="group"
            aria-label="Team size presets"
            className="inline-flex w-fit items-center gap-1 rounded-full border border-border bg-card p-1"
          >
            {presets.map((preset) => {
              const isActive = preset.id === activePresetId;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setTeamSize(preset.teamSize);
                    setHourlyCost(preset.hourlyCost);
                    setHoursSaved(preset.hoursSaved);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-12">
          {/* Controls */}
          <div className="flex flex-col justify-center gap-8 p-6 sm:p-8 lg:col-span-7">
            {/* Team size */}
            <div>
              <div className="mb-3 flex items-center justify-between gap-4">
                <label
                  htmlFor={`${baseId}-team`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground"
                >
                  <Users className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  Engineering team size
                </label>
                <span className="rounded-md border border-border bg-muted/60 px-2.5 py-1 font-mono text-sm font-semibold text-foreground tabular-nums">
                  {teamSize} people
                </span>
              </div>
              <input
                id={`${baseId}-team`}
                type="range"
                min={5}
                max={250}
                step={1}
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                style={sliderFillStyle(teamSize, 5, 250)}
                aria-valuetext={`${teamSize} engineers`}
                className="h-2 w-full cursor-pointer appearance-none rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-brand [&::-moz-range-thumb]:bg-card [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-brand [&::-webkit-slider-thumb]:bg-card [&::-webkit-slider-thumb]:shadow-sm"
              />
              <div className="mt-2 flex justify-between text-[11px] text-muted-foreground tabular-nums">
                <span>5</span>
                <span>125</span>
                <span>250</span>
              </div>
            </div>

            {/* Hourly cost */}
            <div>
              <div className="mb-3 flex items-center justify-between gap-4">
                <label
                  htmlFor={`${baseId}-cost`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground"
                >
                  <TrendingUp className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  Blended hourly cost
                </label>
                <span className="rounded-md border border-border bg-muted/60 px-2.5 py-1 font-mono text-sm font-semibold text-foreground tabular-nums">
                  ${hourlyCost}/hr
                </span>
              </div>
              <input
                id={`${baseId}-cost`}
                type="range"
                min={45}
                max={220}
                step={5}
                value={hourlyCost}
                onChange={(e) => setHourlyCost(Number(e.target.value))}
                style={sliderFillStyle(hourlyCost, 45, 220)}
                aria-valuetext={`$${hourlyCost} per hour`}
                className="h-2 w-full cursor-pointer appearance-none rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-brand [&::-moz-range-thumb]:bg-card [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-brand [&::-webkit-slider-thumb]:bg-card [&::-webkit-slider-thumb]:shadow-sm"
              />
              <div className="mt-2 flex justify-between text-[11px] text-muted-foreground tabular-nums">
                <span>$45/hr</span>
                <span>$130/hr</span>
                <span>$220/hr</span>
              </div>
            </div>

            {/* Hours saved */}
            <div>
              <div className="mb-3 flex items-center justify-between gap-4">
                <label
                  htmlFor={`${baseId}-hours`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground"
                >
                  <Clock className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  Weekly hours saved per engineer
                </label>
                <span className="rounded-md border border-border bg-muted/60 px-2.5 py-1 font-mono text-sm font-semibold text-foreground tabular-nums">
                  {hoursSaved} hrs/wk
                </span>
              </div>
              <input
                id={`${baseId}-hours`}
                type="range"
                min={1}
                max={12}
                step={0.5}
                value={hoursSaved}
                onChange={(e) => setHoursSaved(Number(e.target.value))}
                style={sliderFillStyle(hoursSaved, 1, 12)}
                aria-valuetext={`${hoursSaved} hours per week`}
                className="h-2 w-full cursor-pointer appearance-none rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-brand [&::-moz-range-thumb]:bg-card [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-brand [&::-webkit-slider-thumb]:bg-card [&::-webkit-slider-thumb]:shadow-sm"
              />
              <div className="mt-2 flex justify-between text-[11px] text-muted-foreground tabular-nums">
                <span>1 hr</span>
                <span>6 hrs</span>
                <span>12 hrs</span>
              </div>
            </div>

            <p className="border-t border-border pt-5 text-xs text-muted-foreground tabular-nums">
              Modeled on {WORKING_WEEKS_PER_YEAR} productive weeks/year against a{" "}
              {formatCurrency(annualPlatformCost)}/yr platform license.
            </p>
          </div>

          {/* Live output panel */}
          <div className="flex flex-col justify-between border-t border-border bg-muted/35 p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  Estimated annual savings
                </span>
                <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-xs font-semibold text-brand tabular-nums">
                  {metrics.roiMultiple.toFixed(1)}x ROI
                </span>
              </div>

              <div
                aria-live="polite"
                className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-foreground tabular-nums sm:text-5xl"
              >
                {formatCurrency(metrics.annualGrossSavings)}
              </div>
              <p className="mt-2 text-sm text-muted-foreground tabular-nums">
                {formatCurrency(Math.max(0, metrics.annualNetSavings))} net after platform cost
              </p>

              {/* Visual ratio bar */}
              <div className="mt-6">
                <div className="mb-2 flex items-center justify-between text-[11px] text-muted-foreground tabular-nums">
                  <span>License share ({metrics.costSharePct.toFixed(1)}%)</span>
                  <span>Reclaimed value</span>
                </div>
                <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-border">
                  <div
                    style={{ width: `${metrics.costSharePct}%` }}
                    className="h-full bg-foreground/65 motion-safe:transition-all motion-safe:duration-300"
                  />
                  <div className="h-full flex-1 bg-brand" />
                </div>
              </div>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-6">
              <div>
                <dt className="text-xs text-muted-foreground">Payback period</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                  {metrics.paybackDays} days
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Monthly value</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                  {formatCurrency(metrics.monthlySavings)}
                </dd>
              </div>
              <div className="col-span-2 border-t border-border pt-4">
                <dt className="text-xs text-muted-foreground">Engineering hours reclaimed / yr</dt>
                <dd className="mt-1 text-xl font-semibold tracking-tight text-foreground tabular-nums">
                  {Math.round(metrics.annualHoursReclaimed).toLocaleString("en-US")} hrs
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StatsSavingsCalculator;
