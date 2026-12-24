import { ArrowRight, Check, Gauge, Shield, Workflow } from "lucide-react";

export interface BentoHighlightItem {
  title: string;
  description: string;
}

export interface BentoTwoRowProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  workflowTitle?: string;
  workflowDescription?: string;
  workflowImage?: string;
  workflowAlt?: string;
  highlightsTitle?: string;
  highlights?: BentoHighlightItem[];
  highlightsFooter?: string;
  latencyLabel?: string;
  latencyValue?: string;
  latencySummary?: string;
  latencyStats?: Array<{ label: string; value: string }>;
  apiTitle?: string;
  apiDescription?: string;
  apiImage?: string;
  apiAlt?: string;
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
}

const DEFAULT_HIGHLIGHTS: BentoHighlightItem[] = [
  {
    title: "Deterministic rollbacks",
    description: "Every branch snapshot pins schema, routes, and edge rules together.",
  },
  {
    title: "Scoped review gates",
    description: "Require sign-off only on paths touching billing or identity.",
  },
  {
    title: "Zero-config previews",
    description: "Isolated URLs spin up per commit with synthetic seed fixtures.",
  },
];

const DEFAULT_LATENCY_STATS = [
  { label: "p50 edge", value: "18 ms" },
  { label: "p95 edge", value: "42 ms" },
  { label: "Cache hit", value: "94.6%" },
];

export function BentoTwoRow({
  eyebrow = "Workflow Overview",
  heading = "Two architectural rows. Every critical signal in reach.",
  subheading = "Pair visual system plates with concise operational summaries so buyers grasp depth before scrolling further.",
  workflowTitle = "Visual Branching Automation",
  workflowDescription = "Compose multi-step approvals, webhook relays, and scheduled checks directly on a shared execution canvas.",
  workflowImage = "/media/features/workflow-canvas.svg",
  workflowAlt = "Connected node graph workflow automation board with conditional branching and property inspector",
  highlightsTitle = "Operational Guarantees",
  highlights = DEFAULT_HIGHLIGHTS,
  highlightsFooter = "SOC 2 Type II controls enabled by default.",
  latencyLabel = "Edge Observability",
  latencyValue = "18 ms",
  latencySummary = "Median response time across 38 points of presence under peak launch load.",
  latencyStats = DEFAULT_LATENCY_STATS,
  apiTitle = "Real-Time Endpoint Diagnostics",
  apiDescription = "Inspect latency percentiles, error spikes, and throughput histograms right beside your workflow rules.",
  apiImage = "/media/features/api-metrics.svg",
  apiAlt = "API observability console featuring latency percentile sparklines, throughput histogram, and endpoint health table",
  ctaLabel = "Read architecture guide",
  ctaHref = "#architecture",
  className = "",
}: BentoTwoRowProps) {
  return (
    <section
      aria-labelledby="bento-two-row-heading"
      className={`w-full bg-background py-16 text-foreground md:py-24 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
              {eyebrow}
            </p>
            <h2
              id="bento-two-row-heading"
              className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
              {subheading}
            </p>
          </div>
          <a
            href={ctaHref}
            className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {ctaLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="flex flex-col gap-5">
          {/* Row 1: 2/3 + 1/3 */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card lg:col-span-2">
              <div className="flex items-start justify-between gap-4 p-6 pb-4 md:p-7 md:pb-5">
                <div className="max-w-lg">
                  <div className="mb-2 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                    <Workflow className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                    01 / Orchestration
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-card-foreground">
                    {workflowTitle}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {workflowDescription}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 md:px-7 md:pb-7">
                <div className="overflow-hidden rounded-xl border border-border bg-muted/40">
                  <img
                    src={workflowImage}
                    alt={workflowAlt}
                    className="aspect-[16/9] w-full object-cover object-center lg:aspect-[16/8.5]"
                  />
                </div>
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 md:p-7">
              <div>
                <div className="mb-2 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                  <Shield className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  Reliability
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-card-foreground">
                  {highlightsTitle}
                </h3>

                <ul className="mt-6 divide-y divide-border/80">
                  {highlights.map((item) => (
                    <li key={item.title} className="flex items-start gap-3 py-4 first:pt-0 last:pb-0">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-medium text-card-foreground">{item.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 border-t border-border pt-4 font-mono text-[11px] text-muted-foreground">
                {highlightsFooter}
              </p>
            </article>
          </div>

          {/* Row 2: 1/3 + 2/3 */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <article className="flex flex-col justify-between rounded-2xl border border-border bg-muted/40 p-6 md:p-7">
              <div>
                <div className="mb-2 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                  <Gauge className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  {latencyLabel}
                </div>
                <p className="mt-3 text-5xl font-semibold tracking-tight tabular-nums text-foreground">
                  {latencyValue}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {latencySummary}
                </p>
              </div>

              <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-border pt-5">
                {latencyStats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {stat.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold tabular-nums text-foreground">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>

            <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card lg:col-span-2">
              <div className="p-6 pb-4 md:p-7 md:pb-5">
                <div className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                  02 / Observability
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-card-foreground">
                  {apiTitle}
                </h3>
                <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-muted-foreground">
                  {apiDescription}
                </p>
              </div>
              <div className="px-6 pb-6 md:px-7 md:pb-7">
                <div className="overflow-hidden rounded-xl border border-border bg-muted/40">
                  <img
                    src={apiImage}
                    alt={apiAlt}
                    className="aspect-[16/9] w-full object-cover object-top lg:aspect-[16/8.5]"
                  />
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BentoTwoRow;
