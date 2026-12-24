import { ArrowUpRight, Check } from "lucide-react";

export interface SplitFeatureRow {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  metricLabel: string;
  metricValue: string;
  imageSrc: string;
  imageAlt: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface FeatureSplitDefaultProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  rows?: SplitFeatureRow[];
  className?: string;
}

const DEFAULT_ROWS: SplitFeatureRow[] = [
  {
    id: "revenue-analytics",
    eyebrow: "Revenue Clarity",
    title: "See retention shifts weeks before renewal reviews",
    description:
      "Replace brittle spreadsheet exports with live cohort curves, net dollar retention breakdowns, and automatic anomaly flags tied directly to account usage.",
    bullets: [
      "Real-time MRR movement across expansion, contraction, and churn",
      "Self-serve filtering by segment, billing cadence, and region",
      "Scheduled executive digests delivered to Slack or email",
    ],
    metricLabel: "Forecast accuracy",
    metricValue: "98.4%",
    imageSrc: "/media/features/analytics-dashboard.svg",
    imageAlt:
      "Analytics dashboard interface displaying revenue metrics, expansion spline chart, and segment breakdown",
    ctaLabel: "Explore analytics",
    ctaHref: "#analytics",
  },
  {
    id: "workflow-orchestration",
    eyebrow: "Process Automation",
    title: "Map multi-step approvals on a visual canvas",
    description:
      "Connect webhooks, conditional routing, and human sign-offs in one readable flow so operations teams can update logic without filing engineering tickets.",
    bullets: [
      "Deterministic branch conditions with instant dry-run previews",
      "Versioned flow snapshots with full reviewer audit history",
      "Automatic retries with configurable backoff and dead-letter alerts",
    ],
    metricLabel: "Manual triage reduced",
    metricValue: "64%",
    imageSrc: "/media/features/workflow-canvas.svg",
    imageAlt:
      "Connected node graph workflow automation board with conditional branching and inspector panel",
    ctaLabel: "View workflow engine",
    ctaHref: "#workflows",
  },
  {
    id: "design-system",
    eyebrow: "Shared Primitives",
    title: "Keep product surfaces aligned from tokens to code",
    description:
      "Publish semantic color, spacing, and typography primitives from a single source of truth so every web view and internal tool inherits updates consistently.",
    bullets: [
      "Automatic light and dark contrast checks before publishing",
      "Zero-runtime CSS variable exports for Tailwind v4 and native apps",
      "Visual diff summaries attached directly to each token release",
    ],
    metricLabel: "UI handoff speed",
    metricValue: "3.2×",
    imageSrc: "/media/features/design-tokens.svg",
    imageAlt:
      "Layered design system cards illustrating typography scale, color tokens, spacing bars, and dark primitives",
    ctaLabel: "Inspect token spec",
    ctaHref: "#tokens",
  },
];

export function FeatureSplitDefault({
  eyebrow = "Workflow Walkthrough",
  title = "Focused tooling for every stage of delivery",
  description = "Move from signal to shipped decision with alternating modules engineered for dense technical context without visual clutter.",
  rows = DEFAULT_ROWS,
  className = "",
}: FeatureSplitDefaultProps) {
  return (
    <section
      className={`bg-background text-foreground w-full py-20 sm:py-28 ${className}`}
      aria-labelledby="feature-split-default-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-brand mb-3 text-xs font-semibold tracking-[0.14em] uppercase">
            {eyebrow}
          </p>
          <h2
            id="feature-split-default-heading"
            className="text-foreground text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            {title}
          </h2>
          <p className="text-muted-foreground mt-4 text-base leading-relaxed text-pretty sm:text-lg">
            {description}
          </p>
        </div>

        <div className="mt-16 divide-y divide-border border-t border-border">
          {rows.map((row, index) => {
            const mediaFirst = index % 2 === 1;
            return (
              <article
                key={row.id}
                className="grid grid-cols-1 items-center gap-10 py-14 first:pt-14 last:pb-2 lg:grid-cols-12 lg:gap-14 lg:py-20"
              >
                <div
                  className={`flex flex-col lg:col-span-5 ${
                    mediaFirst ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-muted-foreground font-mono text-xs tabular-nums">
                      0{index + 1}
                    </span>
                    <span className="bg-border h-px w-6" aria-hidden="true" />
                    <span className="text-brand text-xs font-semibold tracking-[0.12em] uppercase">
                      {row.eyebrow}
                    </span>
                  </div>

                  <h3 className="text-foreground mt-4 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                    {row.title}
                  </h3>
                  <p className="text-muted-foreground mt-4 text-base leading-relaxed">
                    {row.description}
                  </p>

                  <ul className="mt-6 space-y-3" role="list">
                    {row.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="text-foreground/90 flex items-start gap-3 text-sm leading-relaxed"
                      >
                        <span className="bg-brand/10 text-brand mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                    <div>
                      <p className="text-muted-foreground text-xs tracking-wide uppercase">
                        {row.metricLabel}
                      </p>
                      <p className="text-foreground mt-0.5 text-2xl font-semibold tracking-tight tabular-nums">
                        {row.metricValue}
                      </p>
                    </div>
                    {row.ctaLabel && row.ctaHref ? (
                      <a
                        href={row.ctaHref}
                        className="border-border bg-card text-foreground hover:bg-accent inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors"
                      >
                        {row.ctaLabel}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 ${
                    mediaFirst ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="border-border bg-muted/40 overflow-hidden rounded-2xl border p-3 sm:p-4">
                    <div className="border-border/80 bg-card overflow-hidden rounded-xl border shadow-sm">
                      <img
                        src={row.imageSrc}
                        alt={row.imageAlt}
                        className="aspect-[16/10] w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeatureSplitDefault;
