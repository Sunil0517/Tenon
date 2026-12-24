import {
  CheckCircle2,
  Clock,
  Lock,
  RefreshCw,
  Shield,
  Sliders,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface OffsetChecklistItem {
  id: string;
  title: string;
  description: string;
  meta: string;
  icon: LucideIcon;
}

export interface FeatureOffsetChecklistProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  items?: OffsetChecklistItem[];
  className?: string;
}

const DEFAULT_ITEMS: OffsetChecklistItem[] = [
  {
    id: "zero-config-tls",
    title: "Automatic certificate rotation",
    description:
      "Every custom domain provisions and renews TLS certificates without manual DNS chores or expiry reminders.",
    meta: "Included",
    icon: Lock,
  },
  {
    id: "scoped-permissions",
    title: "Role-scoped workspace controls",
    description:
      "Grant view, edit, or publish rights per environment so contractors and reviewers only see what they need.",
    meta: "RBAC",
    icon: Shield,
  },
  {
    id: "instant-rollback",
    title: "One-click atomic rollbacks",
    description:
      "Pin production traffic to any prior verified build instantly while preserving database and config snapshots.",
    meta: "< 5 sec",
    icon: RefreshCw,
  },
  {
    id: "audit-history",
    title: "Immutable activity timeline",
    description:
      "Capture every token change, permission update, and release approval in an exportable compliance log.",
    meta: "365 days",
    icon: Clock,
  },
  {
    id: "environment-rules",
    title: "Granular runtime configuration",
    description:
      "Manage preview, staging, and production variables separately with encrypted storage and diff previews.",
    meta: "Encrypted",
    icon: Sliders,
  },
  {
    id: "sla-readiness",
    title: "Continuous uptime verification",
    description:
      "Synthetic health probes check regional endpoints every minute and alert your team before errors escalate.",
    meta: "99.98% SLA",
    icon: CheckCircle2,
  },
];

export function FeatureOffsetChecklist({
  eyebrow = "Enterprise Readiness",
  heading = "Quiet reliability built into every default",
  description = "Skip months of boilerplate hardening. Core security, observability, and rollback safeguards ship enabled out of the box.",
  items = DEFAULT_ITEMS,
  className = "",
}: FeatureOffsetChecklistProps) {
  const safeItems = items.length > 0 ? items : DEFAULT_ITEMS;

  return (
    <section
      className={`w-full bg-background py-20 text-foreground md:py-28 ${className}`.trim()}
      aria-label={heading}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Left Intro Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p className="mb-3 font-mono text-xs font-medium tracking-wider text-brand uppercase">
                {eyebrow}
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {heading}
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                {description}
              </p>

              <div className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2 text-xs text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
                <span className="font-mono font-medium text-foreground tabular-nums">
                  {safeItems.length} built-in safeguards
                </span>
              </div>
            </div>
          </div>

          {/* Right Hairline Checklist */}
          <div className="lg:col-span-7">
            <ul className="divide-y divide-border border-y border-border">
              {safeItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.id}
                    className="flex items-start gap-5 py-7 transition-colors hover:bg-card/50 sm:px-3"
                  >
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-brand shadow-xs">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                          {item.title}
                        </h3>
                        <span className="rounded-full bg-secondary px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">
                          {item.meta}
                        </span>
                      </div>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeatureOffsetChecklist;
