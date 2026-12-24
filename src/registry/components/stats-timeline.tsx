import React from "react";

export interface TimelineMilestoneStat {
  id: string;
  stage: string;
  date: string;
  headlineMetric: string;
  metricLabel: string;
  secondaryMetric: string;
  description: string;
  /** Relative scale value from 0 to 100 rendered as a horizontal bar marker. */
  scalePercent: number;
}

export interface StatsTimelineProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  milestones?: TimelineMilestoneStat[];
  className?: string;
}

const DEFAULT_MILESTONES: TimelineMilestoneStat[] = [
  {
    id: "launch",
    stage: "Launch",
    date: "Q2 2023",
    headlineMetric: "$140K",
    metricLabel: "Annual recurring revenue",
    secondaryMetric: "48 design partners",
    description: "Shipped the initial runtime engine and onboarded early infrastructure teams.",
    scalePercent: 14,
  },
  {
    id: "seed",
    stage: "Seed",
    date: "Q4 2023",
    headlineMetric: "$1.6M",
    metricLabel: "Annual recurring revenue",
    secondaryMetric: "320 active orgs",
    description: "Added automated rollbacks, team RBAC, and our first European edge cluster.",
    scalePercent: 32,
  },
  {
    id: "series-a",
    stage: "Series A",
    date: "Q1 2025",
    headlineMetric: "$8.9M",
    metricLabel: "Annual recurring revenue",
    secondaryMetric: "1,480 active orgs",
    description: "Expanded enterprise compliance with SOC 2 Type II and multi-region failover.",
    scalePercent: 64,
  },
  {
    id: "series-b",
    stage: "Series B",
    date: "Q4 2026",
    headlineMetric: "$29.4M",
    metricLabel: "Annual recurring revenue",
    secondaryMetric: "4,900 active orgs",
    description: "Operating across 38 global PoPs serving over 840M authenticated calls each month.",
    scalePercent: 100,
  },
];

export function StatsTimeline({
  eyebrow = "Growth Trajectory",
  title = "Compounding scale from first commit to Series B",
  description = "Key operating milestones charting revenue expansion, customer adoption, and global platform readiness.",
  milestones = DEFAULT_MILESTONES,
  className = "",
}: StatsTimelineProps) {
  return (
    <section className={`w-full bg-background py-16 text-foreground sm:py-24 ${className}`.trim()}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-brand">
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

        {/* Desktop horizontal marker rail */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[9px] hidden h-px bg-border lg:block"
          />

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {milestones.map((milestone, idx) => {
              const isLatest = idx === milestones.length - 1;
              const barWidth = Math.max(6, Math.min(100, milestone.scalePercent));

              return (
                <article key={milestone.id} className="relative flex flex-col">
                  {/* Timeline node marker */}
                  <div className="mb-5 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                        isLatest
                          ? "border-brand bg-brand/15"
                          : "border-border bg-background"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isLatest ? "bg-brand" : "bg-foreground/70"
                        }`}
                      />
                    </span>
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {milestone.date}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-border lg:hidden"
                    />
                  </div>

                  <div className="flex flex-1 flex-col rounded-2xl border border-border bg-card p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          isLatest
                            ? "bg-brand/10 text-brand"
                            : "bg-muted text-foreground"
                        }`}
                      >
                        {milestone.stage}
                      </span>
                      <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <p className="mt-5 text-4xl font-semibold tracking-[-0.03em] text-foreground tabular-nums">
                      {milestone.headlineMetric}
                    </p>
                    <p className="mt-1 text-xs font-medium text-muted-foreground">
                      {milestone.metricLabel}
                    </p>

                    {/* Proportional horizontal bar marker */}
                    <div className="mt-5">
                      <div className="mb-1.5 flex items-center justify-between text-[11px] text-muted-foreground tabular-nums">
                        <span>Relative scale</span>
                        <span>{barWidth}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                        <div
                          style={{ width: `${barWidth}%` }}
                          className={`h-full rounded-full ${
                            isLatest ? "bg-brand" : "bg-foreground/75"
                          }`}
                        />
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                      {milestone.description}
                    </p>

                    <div className="mt-auto pt-5">
                      <p className="border-t border-border pt-4 font-mono text-xs text-foreground tabular-nums">
                        {milestone.secondaryMetric}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default StatsTimeline;
