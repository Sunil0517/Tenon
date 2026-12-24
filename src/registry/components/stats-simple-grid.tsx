import React from "react";

export interface SimpleStatItem {
  label: string;
  value: string;
  delta?: string;
  deltaPositive?: boolean;
  caption: string;
}

export interface StatsSimpleGridProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  stats?: SimpleStatItem[];
  footnote?: string;
  className?: string;
}

const DEFAULT_STATS: SimpleStatItem[] = [
  {
    label: "Active Workspaces",
    value: "18,400",
    delta: "+24.6%",
    deltaPositive: true,
    caption: "Teams deploying weekly across 62 countries.",
  },
  {
    label: "Median Deploy Time",
    value: "11.4s",
    delta: "-38.0%",
    deltaPositive: true,
    caption: "Commit push to verified global edge release.",
  },
  {
    label: "Net Revenue Retention",
    value: "134%",
    delta: "+6.2pt",
    deltaPositive: true,
    caption: "Trailing 12-month cohort expansion rate.",
  },
  {
    label: "Support Response",
    value: "9 min",
    delta: "-14.5%",
    deltaPositive: true,
    caption: "Median first reply from an on-call engineer.",
  },
];

export function StatsSimpleGrid({
  eyebrow = "Platform Snapshot",
  title = "Clear metrics across growth and reliability",
  description = "A compact four-column summary framed with crisp hairlines and aligned tabular numerals.",
  stats = DEFAULT_STATS,
  footnote = "Figures reflect audited trailing 90-day platform averages.",
  className = "",
}: StatsSimpleGridProps) {
  return (
    <section className={`w-full bg-background py-16 text-foreground sm:py-24 ${className}`.trim()}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-brand">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h2>
          {description && (
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {description}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col justify-between bg-card p-6 sm:p-7"
            >
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                  {stat.label}
                </p>
                <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
                  <span className="text-4xl font-semibold tracking-[-0.03em] text-foreground tabular-nums">
                    {stat.value}
                  </span>
                  {stat.delta && (
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium tabular-nums ${
                        stat.deltaPositive === false
                          ? "bg-destructive/10 text-destructive"
                          : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                      }`}
                    >
                      {stat.delta}
                    </span>
                  )}
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {stat.caption}
              </p>
            </div>
          ))}
        </div>

        {footnote && (
          <p className="mt-4 text-xs text-muted-foreground">{footnote}</p>
        )}
      </div>
    </section>
  );
}

export default StatsSimpleGrid;
