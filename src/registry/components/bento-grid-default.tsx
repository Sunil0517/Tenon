import {
  Activity,
  ArrowUpRight,
  GitBranch,
  Layers,
  ShieldCheck,
  Terminal,
  Webhook,
  Workflow,
  Zap,
} from "lucide-react";

export interface BentoFeedItem {
  id: string;
  label: string;
  detail: string;
  time: string;
  status: "healthy" | "info" | "accent";
}

export interface BentoIntegrationItem {
  name: string;
  category: string;
  icon: "git" | "webhook" | "terminal" | "layers" | "shield" | "workflow";
}

export interface BentoGridDefaultProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  analyticsImage?: string;
  analyticsAlt?: string;
  analyticsTitle?: string;
  analyticsDescription?: string;
  metricLabel?: string;
  metricValue?: string;
  metricDelta?: string;
  metricCaption?: string;
  sparkline?: number[];
  feedTitle?: string;
  feedItems?: BentoFeedItem[];
  integrationsTitle?: string;
  integrationsSubtitle?: string;
  integrations?: BentoIntegrationItem[];
  statementEyebrow?: string;
  statement?: string;
  statementCtaLabel?: string;
  statementCtaHref?: string;
  className?: string;
}

const DEFAULT_SPARKLINE = [42, 58, 51, 66, 63, 78, 74, 89, 84, 94, 91, 98];

const DEFAULT_FEED: BentoFeedItem[] = [
  {
    id: "evt-1",
    label: "us-east-1 promoted",
    detail: "build 4.18.2 passed canary checks",
    time: "2m ago",
    status: "healthy",
  },
  {
    id: "evt-2",
    label: "Schema guard verified",
    detail: "0 breaking fields across 14 endpoints",
    time: "18m ago",
    status: "accent",
  },
  {
    id: "evt-3",
    label: "Edge cache purged",
    detail: "312 routes invalidated globally",
    time: "1h ago",
    status: "info",
  },
];

const DEFAULT_INTEGRATIONS: BentoIntegrationItem[] = [
  { name: "Git Sync", category: "VCS", icon: "git" },
  { name: "Webhooks", category: "Events", icon: "webhook" },
  { name: "CLI Runner", category: "Local", icon: "terminal" },
  { name: "Tokens", category: "System", icon: "layers" },
  { name: "RBAC", category: "Access", icon: "shield" },
  { name: "Pipelines", category: "CI/CD", icon: "workflow" },
];

function IntegrationIcon({ kind }: { kind: BentoIntegrationItem["icon"] }) {
  const iconClass = "h-4 w-4 text-foreground/80";
  switch (kind) {
    case "git":
      return <GitBranch className={iconClass} aria-hidden="true" />;
    case "webhook":
      return <Webhook className={iconClass} aria-hidden="true" />;
    case "terminal":
      return <Terminal className={iconClass} aria-hidden="true" />;
    case "layers":
      return <Layers className={iconClass} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case "workflow":
      return <Workflow className={iconClass} aria-hidden="true" />;
  }
}

export function BentoGridDefault({
  eyebrow = "Platform Architecture",
  heading = "Everything your release team reads, wired into one surface.",
  description = "Combine live revenue telemetry, deployment health, and ecosystem connectors in an asymmetric layout built for rapid scanning.",
  analyticsImage = "/media/features/analytics-dashboard.svg",
  analyticsAlt = "Architectural analytics dashboard UI showing revenue KPIs, expansion spline chart, and segment breakdown",
  analyticsTitle = "Unified Product Telemetry",
  analyticsDescription = "Track net retention, segment expansion, and release velocity without hopping between dashboards.",
  metricLabel = "Global Availability",
  metricValue = "99.98%",
  metricDelta = "+0.04%",
  metricCaption = "Rolling 90-day uptime across seven routing regions.",
  sparkline = DEFAULT_SPARKLINE,
  feedTitle = "Live Release Stream",
  feedItems = DEFAULT_FEED,
  integrationsTitle = "Connected Primitives",
  integrationsSubtitle = "Native adapters for your core delivery stack.",
  integrations = DEFAULT_INTEGRATIONS,
  statementEyebrow = "Design Principle",
  statement = "Built for teams that measure clarity in milliseconds.",
  statementCtaLabel = "Explore specifications",
  statementCtaHref = "#specifications",
  className = "",
}: BentoGridDefaultProps) {
  const maxPoint = Math.max(...sparkline, 1);

  return (
    <section
      aria-labelledby="bento-default-heading"
      className={`w-full bg-background py-16 text-foreground md:py-24 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
            {eyebrow}
          </p>
          <h2
            id="bento-default-heading"
            className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {/* Wide Analytics Plate */}
          <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-200 hover:border-foreground/25 md:col-span-2">
            <div className="flex flex-col gap-1.5 p-6 pb-4">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold tracking-tight text-card-foreground">
                  {analyticsTitle}
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
                  <Activity className="h-3 w-3 text-brand" aria-hidden="true" />
                  Live view
                </span>
              </div>
              <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
                {analyticsDescription}
              </p>
            </div>
            <div className="px-6 pb-6">
              <div className="overflow-hidden rounded-xl border border-border bg-muted/40">
                <img
                  src={analyticsImage}
                  alt={analyticsAlt}
                  className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02] md:aspect-[21/10]"
                />
              </div>
            </div>
          </article>

          {/* Compact Metric Tile */}
          <article className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-colors duration-200 hover:border-foreground/25">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                  {metricLabel}
                </span>
                <span className="rounded-full bg-brand/10 px-2 py-0.5 font-mono text-[11px] font-medium text-brand">
                  {metricDelta}
                </span>
              </div>
              <p className="mt-4 text-4xl font-semibold tracking-tight tabular-nums text-card-foreground lg:text-5xl">
                {metricValue}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {metricCaption}
              </p>
            </div>

            <div className="mt-8">
              <div
                aria-hidden="true"
                className="flex h-20 items-end justify-between gap-1.5 rounded-xl border border-border/80 bg-muted/40 p-3"
              >
                {sparkline.map((point, index) => {
                  const pct = Math.max(18, Math.round((point / maxPoint) * 100));
                  const isTail = index >= sparkline.length - 3;
                  return (
                    <span
                      key={index}
                      className={`w-full rounded-sm transition-all duration-300 ${
                        isTail ? "bg-brand" : "bg-foreground/20"
                      }`}
                      style={{ height: `${pct}%` }}
                    />
                  );
                })}
              </div>
              <div className="mt-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                <span>Day 01</span>
                <span>Day 90</span>
              </div>
            </div>
          </article>

          {/* Activity Feed Tile */}
          <article className="flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors duration-200 hover:border-foreground/25">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-sm font-semibold tracking-tight text-card-foreground">
                {feedTitle}
              </h3>
              <span className="inline-flex h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
            </div>
            <ul className="flex flex-1 flex-col divide-y divide-border/80">
              {feedItems.map((item) => {
                const dotClass =
                  item.status === "healthy"
                    ? "bg-emerald-500"
                    : item.status === "accent"
                      ? "bg-brand"
                      : "bg-muted-foreground/60";
                return (
                  <li key={item.id} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
                    <span
                      aria-hidden="true"
                      className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${dotClass}`}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="truncate text-sm font-medium text-card-foreground">
                          {item.label}
                        </p>
                        <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted-foreground">
                          {item.time}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </article>

          {/* Integrations Tile */}
          <article className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-colors duration-200 hover:border-foreground/25">
            <div>
              <h3 className="text-sm font-semibold tracking-tight text-card-foreground">
                {integrationsTitle}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {integrationsSubtitle}
              </p>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {integrations.map((integration) => (
                <div
                  key={integration.name}
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-muted/40 px-3 py-2.5 transition-colors duration-150 hover:bg-accent"
                >
                  <IntegrationIcon kind={integration.icon} />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-card-foreground">
                      {integration.name}
                    </p>
                    <p className="truncate font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {integration.category}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* Typography Statement Tile */}
          <article className="group flex flex-col justify-between rounded-2xl border border-border bg-primary p-6 text-primary-foreground transition-colors duration-200">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-primary-foreground/70">
                {statementEyebrow}
              </span>
              <Zap className="h-4 w-4 text-primary-foreground/80" aria-hidden="true" />
            </div>

            <p className="my-8 text-balance text-2xl font-semibold leading-[1.2] tracking-tight lg:text-[26px]">
              {statement}
            </p>

            <a
              href={statementCtaHref}
              className="inline-flex w-fit items-center gap-1.5 border-b border-primary-foreground/30 pb-1 text-sm font-medium text-primary-foreground transition-colors hover:border-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              {statementCtaLabel}
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

export default BentoGridDefault;
