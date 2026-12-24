import { ArrowRight, Check, X } from "lucide-react";

export interface ComparisonSide {
  label: string;
  title: string;
  subtitle: string;
  badge: string;
  points: string[];
  footerMetricLabel: string;
  footerMetricValue: string;
}

export interface TransformationDelta {
  label: string;
  value: string;
}

export interface FeatureBeforeAfterSplitCardsProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  before?: ComparisonSide;
  after?: ComparisonSide;
  deltas?: TransformationDelta[];
  className?: string;
}

const DEFAULT_BEFORE: ComparisonSide = {
  label: "Before",
  title: "Fragmented manual releases",
  subtitle: "Context split across spreadsheets, ad-hoc scripts, and chat threads.",
  badge: "Legacy flow",
  points: [
    "Engineers copy environment secrets manually across three dashboards",
    "QA waits hours for shared staging branches to free up before testing",
    "Post-deploy checks rely on refreshing raw logs across disconnected tabs",
    "Rollbacks trigger late-night incident bridges and manual database fixes",
  ],
  footerMetricLabel: "Weekly release overhead",
  footerMetricValue: "14.5 hrs",
};

const DEFAULT_AFTER: ComparisonSide = {
  label: "After",
  title: "Predictable automated delivery",
  subtitle: "Every branch, check, and canary shift orchestrated in one calm workflow.",
  badge: "Unified platform",
  points: [
    "Scoped ephemeral tokens inject automatically at build and runtime",
    "Every pull request boots an isolated preview environment in seconds",
    "Live traces and error budgets verify health directly inside each deploy",
    "Automated canary rollbacks recover in under 10 seconds with full audit trails",
  ],
  footerMetricLabel: "Weekly release overhead",
  footerMetricValue: "1.8 hrs",
};

const DEFAULT_DELTAS: TransformationDelta[] = [
  { label: "Deploy frequency", value: "+4.6×" },
  { label: "Failed change rate", value: "-78%" },
  { label: "Mean time to recover", value: "<10s" },
];

export function FeatureBeforeAfterSplitCards({
  eyebrow = "Workflow Shift",
  title = "Leave brittle hand-offs behind",
  description = "Compare the everyday friction of stitched-together tooling against a single deterministic release workflow.",
  before = DEFAULT_BEFORE,
  after = DEFAULT_AFTER,
  deltas = DEFAULT_DELTAS,
  className = "",
}: FeatureBeforeAfterSplitCardsProps) {
  return (
    <section
      className={`bg-background text-foreground w-full py-20 sm:py-28 ${className}`}
      aria-labelledby="feature-before-after-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-brand mb-3 text-xs font-semibold tracking-[0.14em] uppercase">
            {eyebrow}
          </p>
          <h2
            id="feature-before-after-heading"
            className="text-foreground text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            {title}
          </h2>
          <p className="text-muted-foreground mt-4 text-base leading-relaxed text-pretty sm:text-lg">
            {description}
          </p>
        </div>

        <div className="relative mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Center transition indicator on desktop */}
          <div
            aria-hidden="true"
            className="border-border bg-card text-foreground absolute top-1/2 left-1/2 z-10 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border shadow-sm lg:flex"
          >
            <ArrowRight className="h-4 w-4" />
          </div>

          {/* Before card */}
          <article className="border-border bg-muted/45 text-foreground flex flex-col rounded-2xl border border-dashed p-7 sm:p-9">
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground font-mono text-xs font-semibold tracking-[0.12em] uppercase">
                {before.label}
              </span>
              <span className="border-border bg-background/70 text-muted-foreground rounded-full border px-3 py-1 font-mono text-[11px]">
                {before.badge}
              </span>
            </div>

            <h3 className="text-foreground/85 mt-5 text-2xl font-semibold tracking-tight">
              {before.title}
            </h3>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              {before.subtitle}
            </p>

            <ul className="mt-7 flex-1 space-y-4" role="list">
              {before.points.map((point) => (
                <li
                  key={point}
                  className="text-muted-foreground flex items-start gap-3 text-sm leading-relaxed"
                >
                  <span className="border-border bg-background text-muted-foreground mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border">
                    <X className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-border pt-6">
              <p className="text-muted-foreground text-xs tracking-wide uppercase">
                {before.footerMetricLabel}
              </p>
              <p className="text-foreground/75 mt-1 text-3xl font-semibold tracking-tight tabular-nums">
                {before.footerMetricValue}
              </p>
            </div>
          </article>

          {/* After card */}
          <article className="border-brand/40 bg-card text-card-foreground ring-brand/10 flex flex-col rounded-2xl border p-7 shadow-sm ring-1 sm:p-9">
            <div className="flex items-center justify-between gap-3">
              <span className="text-brand font-mono text-xs font-semibold tracking-[0.12em] uppercase">
                {after.label}
              </span>
              <span className="bg-brand/10 text-brand rounded-full px-3 py-1 font-mono text-[11px] font-medium">
                {after.badge}
              </span>
            </div>

            <h3 className="text-foreground mt-5 text-2xl font-semibold tracking-tight">
              {after.title}
            </h3>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              {after.subtitle}
            </p>

            <ul className="mt-7 flex-1 space-y-4" role="list">
              {after.points.map((point) => (
                <li
                  key={point}
                  className="text-foreground flex items-start gap-3 text-sm leading-relaxed"
                >
                  <span className="bg-brand text-brand-foreground mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-border pt-6">
              <p className="text-muted-foreground text-xs tracking-wide uppercase">
                {after.footerMetricLabel}
              </p>
              <p className="text-brand mt-1 text-3xl font-semibold tracking-tight tabular-nums">
                {after.footerMetricValue}
              </p>
            </div>
          </article>
        </div>

        {/* Summary deltas */}
        <div className="border-border bg-card mt-6 grid grid-cols-1 divide-y divide-border rounded-2xl border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {deltas.map((delta) => (
            <div
              key={delta.label}
              className="flex items-center justify-between px-6 py-4 sm:flex-col sm:items-center sm:justify-center sm:py-5"
            >
              <span className="text-muted-foreground text-xs tracking-wide uppercase">
                {delta.label}
              </span>
              <span className="text-foreground text-xl font-semibold tracking-tight tabular-nums sm:mt-1">
                {delta.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureBeforeAfterSplitCards;
