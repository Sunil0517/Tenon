import type { ReactNode } from "react";
import {
  Activity,
  GitBranch,
  Layers,
  Lock,
  Sparkles,
  Zap,
} from "lucide-react";

export interface CenteredGridFeatureItem {
  id: string;
  title: string;
  description: string;
  icon: "zap" | "layers" | "shield" | "activity" | "branch" | "sparkles";
  metric?: string;
}

export interface FeatureCenteredGridProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  features?: CenteredGridFeatureItem[];
  className?: string;
}

const ICON_MAP: Record<CenteredGridFeatureItem["icon"], ReactNode> = {
  zap: <Zap className="h-5 w-5" aria-hidden="true" />,
  layers: <Layers className="h-5 w-5" aria-hidden="true" />,
  shield: <Lock className="h-5 w-5" aria-hidden="true" />,
  activity: <Activity className="h-5 w-5" aria-hidden="true" />,
  branch: <GitBranch className="h-5 w-5" aria-hidden="true" />,
  sparkles: <Sparkles className="h-5 w-5" aria-hidden="true" />,
};

const DEFAULT_FEATURES: CenteredGridFeatureItem[] = [
  {
    id: "sub-50ms",
    title: "Sub-50ms Edge Routing",
    description:
      "Requests resolve at the nearest regional PoP with zero cold-start penalties and automatic failover across health-checked nodes.",
    icon: "zap",
    metric: "38ms p95",
  },
  {
    id: "typed-contracts",
    title: "End-to-End Schema Safety",
    description:
      "Generate strict TypeScript interfaces and runtime validators straight from your API definitions before a single pull request merges.",
    icon: "layers",
    metric: "Zero drift",
  },
  {
    id: "isolated-workspaces",
    title: "Scoped Access Controls",
    description:
      "Grant least-privilege roles per environment, service, and secret namespace with automatic key rotation built into every deploy.",
    icon: "shield",
    metric: "RBAC + SSO",
  },
  {
    id: "live-telemetry",
    title: "Unified Trace Telemetry",
    description:
      "Correlate structured logs, database queries, and frontend vitals in a single timeline so regressions surface before customers notice.",
    icon: "activity",
    metric: "1s granularity",
  },
  {
    id: "preview-branches",
    title: "Ephemeral Review Environments",
    description:
      "Spin up isolated full-stack previews for every branch complete with seeded test records and shareable comment links.",
    icon: "branch",
    metric: "<12s boot",
  },
  {
    id: "smart-rollbacks",
    title: "Instant Canary Rollbacks",
    description:
      "Shift production traffic progressively from 5% to 100% and revert automatically when error budgets cross your defined threshold.",
    icon: "sparkles",
    metric: "1-click revert",
  },
];

export function FeatureCenteredGrid({
  eyebrow = "Platform Capabilities",
  title = "Everything product teams need to ship with calm precision",
  description = "A cohesive foundation for routing, observability, and release safety—engineered to stay invisible until you need clarity.",
  features = DEFAULT_FEATURES,
  className = "",
}: FeatureCenteredGridProps) {
  return (
    <section
      className={`bg-background text-foreground w-full py-20 sm:py-28 ${className}`}
      aria-labelledby="feature-centered-grid-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-brand mb-3 text-xs font-semibold tracking-[0.14em] uppercase">
            {eyebrow}
          </p>
          <h2
            id="feature-centered-grid-heading"
            className="text-foreground text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
          >
            {title}
          </h2>
          <p className="text-muted-foreground mt-4 text-base leading-relaxed text-pretty sm:text-lg">
            {description}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <article
              key={feature.id}
              className="group bg-card text-card-foreground relative flex flex-col p-7 transition-colors duration-200 hover:bg-accent/50 sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="border-border bg-muted text-foreground inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors duration-200 group-hover:border-brand/40 group-hover:text-brand">
                  {ICON_MAP[feature.icon]}
                </span>
                <span className="text-muted-foreground font-mono text-[11px] tracking-wider uppercase tabular-nums">
                  {feature.metric ?? `0${index + 1}`}
                </span>
              </div>

              <h3 className="text-foreground mt-6 text-lg font-semibold tracking-tight">
                {feature.title}
              </h3>
              <p className="text-muted-foreground mt-2.5 text-sm leading-relaxed">
                {feature.description}
              </p>

              <span
                aria-hidden="true"
                className="bg-brand/0 group-hover:bg-brand absolute inset-x-0 top-0 h-px transition-colors duration-300"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureCenteredGrid;
