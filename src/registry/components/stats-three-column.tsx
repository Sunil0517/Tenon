import React from "react";

export interface ThreeColumnStat {
  value: string;
  label: string;
  description: string;
  benchmark?: string;
}

export interface StatsThreeColumnProps {
  eyebrow?: string;
  title?: string;
  stats?: ThreeColumnStat[];
  className?: string;
}

const DEFAULT_STATS: ThreeColumnStat[] = [
  {
    value: "3.8×",
    label: "Faster release throughput",
    description:
      "Teams merge and verify production changes daily without waiting on fragile shared staging windows.",
    benchmark: "Median after 60 days",
  },
  {
    value: "62%",
    label: "Lower infrastructure waste",
    description:
      "Automatic right-sizing and ephemeral preview teardown eliminate idle compute across off-peak hours.",
    benchmark: "Audited cloud spend",
  },
  {
    value: "99.99%",
    label: "Multi-region availability",
    description:
      "Active-active routing shifts customer traffic around regional faults in under two hundred milliseconds.",
    benchmark: "Trailing 12 months",
  },
];

export function StatsThreeColumn({
  eyebrow = "Measured Impact",
  title = "Three outcomes that define every rollout",
  stats = DEFAULT_STATS,
  className = "",
}: StatsThreeColumnProps) {
  return (
    <section className={`w-full bg-background py-16 text-foreground sm:py-24 ${className}`.trim()}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-2xl sm:mb-16">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-brand">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">
          {stats.map((stat, idx) => (
            <article
              key={stat.label}
              className="group flex flex-col border-t border-border pt-6"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="h-[2px] w-10 bg-foreground transition-colors group-hover:bg-brand" aria-hidden="true" />
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              <p className="text-5xl font-semibold leading-none tracking-[-0.04em] text-foreground tabular-nums sm:text-6xl lg:text-7xl">
                {stat.value}
              </p>

              <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                {stat.label}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {stat.description}
              </p>

              {stat.benchmark && (
                <p className="mt-auto pt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  {stat.benchmark}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsThreeColumn;
