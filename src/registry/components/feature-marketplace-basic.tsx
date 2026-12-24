"use client";

import * as React from "react";
import {
  Activity,
  BarChart3,
  Bell,
  Check,
  Database,
  GitBranch,
  KeyRound,
  MessageSquare,
  Search,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface MarketplaceAppItem {
  id: string;
  name: string;
  category: string;
  description: string;
  status: "Installed" | "Available" | "Verified";
  setupTime: string;
  icon: LucideIcon;
}

export interface FeatureMarketplaceBasicProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  apps?: MarketplaceAppItem[];
  categories?: string[];
  className?: string;
}

const DEFAULT_APPS: MarketplaceAppItem[] = [
  {
    id: "quarry-db",
    name: "Quarry Warehouse",
    category: "Data",
    description:
      "Stream normalized workspace events into analytical tables with automatic schema migrations.",
    status: "Installed",
    setupTime: "2 min",
    icon: Database,
  },
  {
    id: "beacon-ops",
    name: "Beacon Alerts",
    category: "Messaging",
    description:
      "Route latency spikes, approval queues, and deploy summaries into active team channels.",
    status: "Installed",
    setupTime: "1 min",
    icon: Bell,
  },
  {
    id: "vault-key",
    name: "VaultKey SSO",
    category: "Security",
    description:
      "Synchronize enterprise identity groups and enforce short-lived session policies across projects.",
    status: "Verified",
    setupTime: "5 min",
    icon: ShieldCheck,
  },
  {
    id: "pulse-metrics",
    name: "Pulse Cohorts",
    category: "Analytics",
    description:
      "Measure trial activation and weekly expansion velocity without duplicating tracking code.",
    status: "Available",
    setupTime: "3 min",
    icon: BarChart3,
  },
  {
    id: "relay-chat",
    name: "Relay Threads",
    category: "Messaging",
    description:
      "Mirror inline design review comments back into team threads with two-way status updates.",
    status: "Verified",
    setupTime: "2 min",
    icon: MessageSquare,
  },
  {
    id: "branch-sync",
    name: "BranchSync Git",
    category: "Data",
    description:
      "Link pull requests, preview builds, and changelog entries directly to release milestones.",
    status: "Installed",
    setupTime: "1 min",
    icon: GitBranch,
  },
  {
    id: "secret-guard",
    name: "Cipher Rotator",
    category: "Security",
    description:
      "Schedule zero-downtime API token rotation with full environment audit trails.",
    status: "Available",
    setupTime: "4 min",
    icon: KeyRound,
  },
  {
    id: "signal-mail",
    name: "Signal Dispatch",
    category: "Messaging",
    description:
      "Trigger transactional lifecycle emails directly from verified webhook events.",
    status: "Available",
    setupTime: "3 min",
    icon: Send,
  },
  {
    id: "trace-live",
    name: "Trace Monitor",
    category: "Analytics",
    description:
      "Inspect endpoint health, p95 response curves, and throughput anomalies in real time.",
    status: "Verified",
    setupTime: "2 min",
    icon: Activity,
  },
];

const DEFAULT_CATEGORIES = ["All", "Data", "Messaging", "Security", "Analytics"];

const STATUS_STYLES: Record<MarketplaceAppItem["status"], string> = {
  Installed: "bg-accent text-brand border-brand/25",
  Verified: "bg-secondary text-foreground border-border",
  Available: "bg-background text-muted-foreground border-border",
};

export function FeatureMarketplaceBasic({
  eyebrow = "Integrations Directory",
  heading = "Connect your stack in minutes",
  subheading = "Filter curated plugins by category or search by workflow to see what plugs straight into your workspace.",
  apps = DEFAULT_APPS,
  categories = DEFAULT_CATEGORIES,
  className = "",
}: FeatureMarketplaceBasicProps) {
  const safeApps = apps.length > 0 ? apps : DEFAULT_APPS;
  const safeCategories = categories.length > 0 ? categories : DEFAULT_CATEGORIES;

  const [selectedCategory, setSelectedCategory] = React.useState<string>(safeCategories[0] ?? "All");
  const [query, setQuery] = React.useState("");

  const filteredApps = React.useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return safeApps.filter((app) => {
      const matchesCategory =
        selectedCategory === "All" || app.category === selectedCategory;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        app.name.toLowerCase().includes(normalizedQuery) ||
        app.description.toLowerCase().includes(normalizedQuery) ||
        app.category.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [safeApps, selectedCategory, query]);

  const resetFilters = () => {
    setSelectedCategory(safeCategories[0] ?? "All");
    setQuery("");
  };

  return (
    <section
      className={`w-full bg-background py-20 text-foreground md:py-28 ${className}`.trim()}
      aria-label={heading}
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 font-mono text-xs font-medium tracking-wider text-brand uppercase">
            {eyebrow}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {subheading}
          </p>
        </div>

        {/* Filter Bar */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div
            role="group"
            aria-label="Filter integrations by category"
            className="flex flex-wrap gap-2"
          >
            {safeCategories.map((category) => {
              const isSelected = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isSelected}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isSelected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-foreground/25 hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search plugins..."
              aria-label="Search plugins"
              className="h-10 w-full rounded-xl border border-input bg-card pr-9 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Result Count */}
        <p className="mb-4 font-mono text-xs text-muted-foreground tabular-nums">
          Showing {filteredApps.length} of {safeApps.length} integrations
        </p>

        {/* Plugin Grid */}
        {filteredApps.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredApps.map((app) => {
              const Icon = app.icon;
              return (
                <article
                  key={app.id}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/25 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-secondary text-foreground transition-colors group-hover:bg-accent group-hover:text-brand">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${STATUS_STYLES[app.status]}`}
                      >
                        {app.status === "Installed" && (
                          <Check className="h-3 w-3" aria-hidden="true" />
                        )}
                        {app.status}
                      </span>
                    </div>

                    <h3 className="mt-5 text-base font-semibold tracking-tight text-foreground">
                      {app.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {app.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                    <span className="font-mono uppercase tracking-wider text-[10px]">
                      {app.category}
                    </span>
                    <span className="font-mono tabular-nums">Setup ~{app.setupTime}</span>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/60 px-6 py-16 text-center">
            <p className="text-base font-semibold text-foreground">
              No matching integrations
            </p>
            <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
              Try a broader keyword or clear the active category filter to view every plugin.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default FeatureMarketplaceBasic;
