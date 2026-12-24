import React from "react";
import { Check, Minus } from "lucide-react";

export type ComparisonCellValue = boolean | string;

export interface ComparisonPlan {
  id: string;
  name: string;
  price: string;
  cadence: string;
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
}

export interface ComparisonFeatureRow {
  label: string;
  hint?: string;
  values: Record<string, ComparisonCellValue>;
}

export interface ComparisonCategoryGroup {
  name: string;
  rows: ComparisonFeatureRow[];
}

export interface PricingComparisonTableProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  plans?: ComparisonPlan[];
  groups?: ComparisonCategoryGroup[];
  className?: string;
}

const DEFAULT_PLANS: ComparisonPlan[] = [
  {
    id: "starter",
    name: "Starter",
    price: "$0",
    cadence: "forever",
    ctaLabel: "Get started",
    ctaHref: "#starter",
  },
  {
    id: "pro",
    name: "Pro",
    price: "$29",
    cadence: "/ seat / mo",
    ctaLabel: "Start trial",
    ctaHref: "#pro",
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    cadence: "annual billing",
    ctaLabel: "Contact sales",
    ctaHref: "#enterprise",
  },
];

const DEFAULT_GROUPS: ComparisonCategoryGroup[] = [
  {
    name: "Core Platform",
    rows: [
      {
        label: "Active workspaces",
        values: { starter: "Up to 3", pro: "Unlimited", enterprise: "Unlimited" },
      },
      {
        label: "Global edge bandwidth",
        values: { starter: "100 GB", pro: "2 TB", enterprise: "Custom quota" },
      },
      {
        label: "Instant rollbacks",
        hint: "Restore any prior deployment in under two seconds.",
        values: { starter: "7 days", pro: "30 days", enterprise: "365 days" },
      },
      {
        label: "Custom domains & TLS",
        values: { starter: true, pro: true, enterprise: true },
      },
      {
        label: "Dedicated compute regions",
        values: { starter: false, pro: false, enterprise: true },
      },
    ],
  },
  {
    name: "Collaboration",
    rows: [
      {
        label: "Preview branch deployments",
        values: { starter: true, pro: true, enterprise: true },
      },
      {
        label: "Team roles & approvals",
        values: { starter: false, pro: true, enterprise: true },
      },
      {
        label: "Comment threads on releases",
        values: { starter: false, pro: true, enterprise: true },
      },
      {
        label: "Guest read-only seats",
        values: { starter: "5 seats", pro: "Unlimited", enterprise: "Unlimited" },
      },
      {
        label: "Dedicated solutions engineer",
        values: { starter: false, pro: false, enterprise: true },
      },
    ],
  },
  {
    name: "Security & Compliance",
    rows: [
      {
        label: "Encrypted secrets vault",
        values: { starter: true, pro: true, enterprise: true },
      },
      {
        label: "SAML SSO & SCIM provisioning",
        values: { starter: false, pro: false, enterprise: true },
      },
      {
        label: "Immutable audit trail",
        values: { starter: false, pro: "30 days", enterprise: "7 years" },
      },
      {
        label: "SOC 2 Type II & HIPAA BAA",
        values: { starter: false, pro: false, enterprise: true },
      },
      {
        label: "Uptime SLA guarantee",
        values: { starter: "Best effort", pro: "99.9%", enterprise: "99.99%" },
      },
    ],
  },
];

function renderCellValue(value: ComparisonCellValue, planName: string, rowLabel: string) {
  if (typeof value === "boolean") {
    return value ? (
      <span className="inline-flex items-center justify-center">
        <span className="sr-only">
          {planName} includes {rowLabel}
        </span>
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand/15 text-brand">
          <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
        </span>
      </span>
    ) : (
      <span className="inline-flex items-center justify-center">
        <span className="sr-only">
          {planName} does not include {rowLabel}
        </span>
        <Minus className="h-4 w-4 text-muted-foreground/50" aria-hidden="true" />
      </span>
    );
  }

  return (
    <span className="text-sm font-medium text-foreground tabular-nums">{value}</span>
  );
}

export function PricingComparisonTable({
  eyebrow = "Compare Plans",
  heading = "Every capability side by side",
  subheading = "Review infrastructure limits, collaboration workflows, and compliance guarantees across all tiers before you commit.",
  plans = DEFAULT_PLANS,
  groups = DEFAULT_GROUPS,
  className = "",
}: PricingComparisonTableProps) {
  return (
    <section
      aria-labelledby="pricing-comparison-heading"
      className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {eyebrow ? (
            <p className="text-xs font-semibold tracking-widest text-brand uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h2
            id="pricing-comparison-heading"
            className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {heading}
          </h2>
          {subheading ? (
            <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
              {subheading}
            </p>
          ) : null}
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-card shadow-sm">
          <div className="overflow-x-auto md:overflow-visible">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <caption className="sr-only">
                Detailed plan comparison matrix across Core Platform, Collaboration, and Security & Compliance.
              </caption>
              <thead>
                <tr className="border-b border-border">
                  <th
                    scope="col"
                    className="sticky top-0 z-10 w-[34%] rounded-tl-2xl bg-card/95 px-6 py-6 align-bottom backdrop-blur-sm"
                  >
                    <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      Features &amp; Limits
                    </span>
                  </th>
                  {plans.map((plan, idx) => {
                    const isLast = idx === plans.length - 1;
                    return (
                      <th
                        key={plan.id}
                        scope="col"
                        className={`sticky top-0 z-10 w-[22%] px-5 py-6 align-top backdrop-blur-sm ${
                          plan.highlighted
                            ? "bg-brand/[0.06] ring-inset"
                            : "bg-card/95"
                        } ${isLast ? "rounded-tr-2xl" : ""}`}
                      >
                        <div className="flex flex-col items-start gap-1">
                          <div className="flex items-center gap-2">
                            <span className="text-base font-semibold text-foreground">
                              {plan.name}
                            </span>
                            {plan.highlighted ? (
                              <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-semibold tracking-wide text-brand-foreground uppercase">
                                Popular
                              </span>
                            ) : null}
                          </div>
                          <div className="mt-1 flex items-baseline gap-1.5">
                            <span className="text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                              {plan.price}
                            </span>
                            <span className="text-xs font-normal text-muted-foreground">
                              {plan.cadence}
                            </span>
                          </div>
                          <a
                            href={plan.ctaHref}
                            className={`mt-4 inline-flex w-full items-center justify-center rounded-lg px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                              plan.highlighted
                                ? "bg-primary text-primary-foreground hover:opacity-90"
                                : "border border-border bg-background text-foreground hover:bg-accent"
                            }`}
                          >
                            {plan.ctaLabel}
                          </a>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {groups.map((group) => (
                  <React.Fragment key={group.name}>
                    <tr className="bg-muted/60">
                      <th
                        scope="colgroup"
                        colSpan={plans.length + 1}
                        className="px-6 py-3 text-xs font-semibold tracking-wider text-foreground uppercase"
                      >
                        {group.name}
                      </th>
                    </tr>
                    {group.rows.map((row) => (
                      <tr
                        key={`${group.name}-${row.label}`}
                        className="transition-colors hover:bg-muted/30"
                      >
                        <th
                          scope="row"
                          className="px-6 py-4 text-sm font-medium text-foreground"
                        >
                          <div>{row.label}</div>
                          {row.hint ? (
                            <p className="mt-0.5 text-xs font-normal text-muted-foreground">
                              {row.hint}
                            </p>
                          ) : null}
                        </th>
                        {plans.map((plan) => (
                          <td
                            key={plan.id}
                            className={`px-5 py-4 text-center ${
                              plan.highlighted ? "bg-brand/[0.035]" : ""
                            }`}
                          >
                            {renderCellValue(
                              row.values[plan.id] ?? false,
                              plan.name,
                              row.label
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PricingComparisonTable;
