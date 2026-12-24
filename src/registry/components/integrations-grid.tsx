import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  BellRing,
  Blocks,
  CreditCard,
  Database,
  FileText,
  GitBranch,
  KeyRound,
  Workflow,
} from "lucide-react";

export type IntegrationIconName =
  | "workflow"
  | "file-text"
  | "git-branch"
  | "credit-card"
  | "blocks"
  | "database"
  | "key-round"
  | "bell-ring";

export type IntegrationStatus = "Native" | "Verified" | "Beta" | "Webhook";

export interface IntegrationItem {
  id: string;
  name: string;
  description: string;
  category: string;
  status: IntegrationStatus;
  icon: IntegrationIconName;
  href?: string;
}

export interface IntegrationsGridProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  items?: IntegrationItem[];
  className?: string;
}

const ICON_MAP: Record<IntegrationIconName, LucideIcon> = {
  workflow: Workflow,
  "file-text": FileText,
  "git-branch": GitBranch,
  "credit-card": CreditCard,
  blocks: Blocks,
  database: Database,
  "key-round": KeyRound,
  "bell-ring": BellRing,
};

const STATUS_CLASS_MAP: Record<IntegrationStatus, string> = {
  Native: "border-brand/25 bg-brand/10 text-brand",
  Verified: "border-border bg-secondary text-secondary-foreground",
  Beta: "border-border bg-muted text-muted-foreground",
  Webhook: "border-border bg-background text-muted-foreground",
};

const DEFAULT_ITEMS: IntegrationItem[] = [
  {
    id: "kestrel-sync",
    name: "Kestrel Sync",
    description: "Stream event triggers and deployment hooks across workspaces.",
    category: "Automation",
    status: "Native",
    icon: "workflow",
    href: "#kestrel-sync",
  },
  {
    id: "fieldnote-docs",
    name: "Fieldnote Docs",
    description: "Sync technical specs and release changelogs automatically.",
    category: "Knowledge",
    status: "Verified",
    icon: "file-text",
    href: "#fieldnote-docs",
  },
  {
    id: "gridline-ci",
    name: "Gridline CI",
    description: "Mirror build statuses, check runs, and preview environments.",
    category: "DevOps",
    status: "Native",
    icon: "git-branch",
    href: "#gridline-ci",
  },
  {
    id: "ledgerly-billing",
    name: "Ledgerly",
    description: "Reconcile usage metering, invoices, and plan entitlements.",
    category: "Billing",
    status: "Verified",
    icon: "credit-card",
    href: "#ledgerly-billing",
  },
  {
    id: "trellis-tasks",
    name: "Trellis",
    description: "Route escalated incidents straight into sprint boards.",
    category: "Planning",
    status: "Verified",
    icon: "blocks",
    href: "#trellis-tasks",
  },
  {
    id: "quarry-sql",
    name: "Quarry Store",
    description: "Export structured audit logs to your analytical warehouse.",
    category: "Data",
    status: "Beta",
    icon: "database",
    href: "#quarry-sql",
  },
  {
    id: "harbor-sso",
    name: "Harbor Auth",
    description: "Provision roles and enforce directory-backed single sign-on.",
    category: "Security",
    status: "Native",
    icon: "key-round",
    href: "#harbor-sso",
  },
  {
    id: "sable-alerts",
    name: "Sable Pager",
    description: "Deliver latency alerts and threshold digests via webhook.",
    category: "Monitoring",
    status: "Webhook",
    icon: "bell-ring",
    href: "#sable-alerts",
  },
];

export function IntegrationsGrid({
  eyebrow = "Integrations",
  heading = "Connect the stack your team already runs",
  description = "Drop-in connectors for CI pipelines, warehouses, identity providers, and billing systems with zero glue scripts.",
  actionLabel = "Browse directory",
  actionHref = "#directory",
  items = DEFAULT_ITEMS,
  className = "",
}: IntegrationsGridProps) {
  return (
    <section
      className={`w-full bg-background py-16 text-foreground md:py-24 ${className}`.trim()}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            {eyebrow ? (
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                {eyebrow}
              </p>
            ) : null}
            {heading ? (
              <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                {heading}
              </h2>
            ) : null}
            {description ? (
              <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
                {description}
              </p>
            ) : null}
          </div>

          {actionLabel ? (
            <a
              href={actionHref}
              className="group inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:self-auto"
            >
              <span>{actionLabel}</span>
              <ArrowUpRight
                className="h-4 w-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                aria-hidden="true"
              />
            </a>
          ) : null}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = ICON_MAP[item.icon];
            const badgeClass = STATUS_CLASS_MAP[item.status];
            return (
              <a
                key={item.id}
                href={item.href ?? `#${item.id}`}
                className="group flex h-full flex-col justify-between bg-card p-6 transition-colors duration-200 hover:bg-accent/60 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-muted/70 text-foreground transition-colors group-hover:border-foreground/20 group-hover:bg-background">
                      <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium leading-4 ${badgeClass}`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-semibold tracking-tight text-foreground">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-3.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                    {item.category}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default IntegrationsGrid;
