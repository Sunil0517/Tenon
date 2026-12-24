"use client";

import { useId, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, CircleDashed, Clock3 } from "lucide-react";

export type ReleaseStatus = "Shipped" | "In Progress" | "Planned";

export interface ReleaseEntry {
  id: string;
  version: string;
  date: string;
  status: ReleaseStatus;
  title: string;
  summary: string;
  notes: string[];
}

export interface ContentChangelogRoadmapProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  entries?: ReleaseEntry[];
  className?: string;
}

const DEFAULT_ENTRIES: ReleaseEntry[] = [
  {
    id: "rel-30",
    version: "v3.0",
    date: "Q2 2027",
    status: "Planned",
    title: "Composable edge pipelines & multi-region preview",
    summary:
      "Bring isolated preview environments closer to your users with zero-config regional failover and live trace sampling.",
    notes: [
      "Deterministic region pinning per deployment branch.",
      "Inline latency heatmaps inside pull request checks.",
      "Automated rollback policies tied to error-budget thresholds.",
    ],
  },
  {
    id: "rel-25",
    version: "v2.5",
    date: "Jan 2027",
    status: "In Progress",
    title: "Role-scoped audit exports & webhook replay",
    summary:
      "Security and platform teams gain granular event filtering, signed CSV exports, and one-click failed delivery replay.",
    notes: [
      "Filter webhook logs by status code, event type, or endpoint.",
      "Scheduled daily digest exports to encrypted object storage.",
      "Granular read-only auditor workspace role.",
    ],
  },
  {
    id: "rel-24",
    version: "v2.4",
    date: "Dec 18, 2026",
    status: "Shipped",
    title: "Semantic diff viewer & instant token sync",
    summary:
      "Inspect structural config changes side by side and propagate updated design tokens across linked packages in seconds.",
    notes: [
      "Added syntax-aware JSON and CSS variable diff highlighting.",
      "Cut incremental rebuild times by 38% for large workspaces.",
      "Keyboard shortcut palette for switching branches and logs.",
    ],
  },
  {
    id: "rel-23",
    version: "v2.3",
    date: "Nov 09, 2026",
    status: "Shipped",
    title: "Adaptive rate limits & alert routing rules",
    summary:
      "Protect public APIs with burst-aware quotas while routing critical threshold breaches straight to on-call teams.",
    notes: [
      "Per-route sliding window limits editable without redeploying.",
      "Quiet-hours suppression for non-urgent staging alerts.",
      "Expanded CLI output with structured JSON error payloads.",
    ],
  },
  {
    id: "rel-22",
    version: "v2.2",
    date: "Sep 27, 2026",
    status: "Shipped",
    title: "Workspace dark theme & improved accessibility",
    summary:
      "Complete contrast audit across data tables, drawers, and form controls with full reduced-motion support.",
    notes: [
      "Upgraded secondary text tokens to exceed 4.5:1 contrast.",
      "Added roving tabindex navigation across dense command lists.",
      "Reduced client bundle overhead by removing legacy polyfills.",
    ],
  },
];

const FILTERS: ReadonlyArray<"All" | ReleaseStatus> = [
  "All",
  "Shipped",
  "In Progress",
  "Planned",
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function StatusBadge({ status }: { status: ReleaseStatus }) {
  if (status === "Shipped") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
        Shipped
      </span>
    );
  }
  if (status === "In Progress") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-brand">
        <Clock3 className="h-3 w-3" aria-hidden="true" />
        In Progress
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-2.5 py-0.5 font-mono text-[11px] font-medium text-secondary-foreground">
      <CircleDashed className="h-3 w-3" aria-hidden="true" />
      Planned
    </span>
  );
}

export function ContentChangelogRoadmap({
  eyebrow = "Changelog & Roadmap",
  heading = "Shipping steadily, in public",
  subtitle = "Follow recent production releases alongside active work and upcoming milestones.",
  entries = DEFAULT_ENTRIES,
  className = "",
}: ContentChangelogRoadmapProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const tabGroupId = useId();
  const [filter, setFilter] = useState<"All" | ReleaseStatus>("All");

  const visibleEntries = useMemo(() => {
    if (filter === "All") return entries;
    return entries.filter((entry) => entry.status === filter);
  }, [entries, filter]);

  return (
    <section
      className={`w-full bg-background py-20 text-foreground sm:py-24 ${className}`}
      aria-labelledby="changelog-roadmap-heading"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">
              {eyebrow}
            </p>
            <h2
              id="changelog-roadmap-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
              {subtitle}
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter releases by status"
          className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-xl border border-border bg-muted/60 p-1"
        >
          {FILTERS.map((status) => {
            const active = filter === status;
            return (
              <button
                key={status}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(status)}
                className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm ${
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`${tabGroupId}-filter-pill`}
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 430, damping: 34 }
                    }
                    className="absolute inset-0 rounded-lg border border-border bg-card shadow-xs"
                  />
                )}
                <span className="relative z-10">{status}</span>
              </button>
            );
          })}
        </div>

        <div className="relative mt-10">
          <div
            className="absolute bottom-2 left-[5px] top-2 w-px bg-border sm:left-[124px]"
            aria-hidden="true"
          />

          <div className="space-y-10">
            <AnimatePresence mode="popLayout">
              {visibleEntries.map((entry) => (
                <motion.article
                  key={entry.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: prefersReduced ? 0 : 0.28, ease: EASE_OUT }}
                  className="relative grid gap-4 pl-7 sm:grid-cols-[104px_1fr] sm:gap-10 sm:pl-0"
                >
                  <span
                    className={`absolute left-0 top-2 h-[11px] w-[11px] rounded-full border-2 border-background sm:left-[119px] ${
                      entry.status === "Shipped"
                        ? "bg-emerald-500"
                        : entry.status === "In Progress"
                          ? "bg-brand"
                          : "bg-muted-foreground/60"
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end sm:gap-1 sm:pt-0.5 sm:text-right">
                    <span className="rounded-md border border-border bg-card px-2 py-0.5 font-mono text-xs font-semibold text-foreground">
                      {entry.version}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {entry.date}
                    </span>
                  </div>

                  <div className="rounded-xl border border-border bg-card p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <StatusBadge status={entry.status} />
                    </div>
                    <h3 className="mt-3 text-lg font-semibold tracking-tight text-card-foreground sm:text-xl">
                      {entry.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {entry.summary}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-border/70 pt-4">
                      {entry.notes.map((note, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-foreground/90"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                            aria-hidden="true"
                          />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContentChangelogRoadmap;
