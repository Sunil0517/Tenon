import { Fragment } from "react";
import { Check, Minus } from "lucide-react";

export type MatrixCellValue = boolean | string;

export interface MatrixRow {
  feature: string;
  description?: string;
  tiers: [MatrixCellValue, MatrixCellValue, MatrixCellValue];
}

export interface MatrixGroup {
  id: string;
  title: string;
  rows: MatrixRow[];
}

export interface MatrixTier {
  name: string;
  badge?: string;
  highlighted?: boolean;
}

export interface FeatureCapabilityMatrixProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  tiers?: [MatrixTier, MatrixTier, MatrixTier];
  groups?: MatrixGroup[];
  className?: string;
}

const DEFAULT_TIERS: [MatrixTier, MatrixTier, MatrixTier] = [
  { name: "Starter" },
  { name: "Growth", badge: "Popular", highlighted: true },
  { name: "Enterprise", badge: "Custom SLA" },
];

const DEFAULT_GROUPS: MatrixGroup[] = [
  {
    id: "runtime",
    title: "Core Runtime & Delivery",
    rows: [
      {
        feature: "Global Edge Regions",
        description: "Multi-region routing with automatic health failover",
        tiers: ["8 regions", "24 regions", "32+ dedicated"],
      },
      {
        feature: "Zero-Downtime Rollouts",
        description: "Progressive canary shifting with instant rollback",
        tiers: [true, true, true],
      },
      {
        feature: "Preview Environments",
        description: "Ephemeral full-stack branch deploys on every PR",
        tiers: ["5 active", "Unlimited", "Unlimited"],
      },
      {
        feature: "Custom Routing Rules",
        description: "Geo-aware rewrites, headers, and rate limits",
        tiers: [false, true, true],
      },
    ],
  },
  {
    id: "security",
    title: "Security & Governance",
    rows: [
      {
        feature: "TLS 1.3 & AES-256 Encryption",
        tiers: [true, true, true],
      },
      {
        feature: "SAML 2.0 SSO & SCIM",
        description: "Directory sync for Okta, Entra ID, and Google",
        tiers: [false, true, true],
      },
      {
        feature: "Customer-Managed KMS Keys",
        tiers: [false, false, true],
      },
      {
        feature: "Immutable Audit Log Retention",
        tiers: ["30 days", "1 year", "7 years"],
      },
    ],
  },
  {
    id: "observability",
    title: "Observability & Support",
    rows: [
      {
        feature: "Structured Log Streaming",
        description: "Export to Datadog, Axiom, or OpenTelemetry",
        tiers: [true, true, true],
      },
      {
        feature: "Anomaly & Drift Alerts",
        tiers: [false, true, true],
      },
      {
        feature: "Dedicated Slack Channel",
        tiers: [false, false, true],
      },
      {
        feature: "Contractual Uptime SLA",
        tiers: ["99.9%", "99.95%", "99.99%"],
      },
    ],
  },
];

function CellRenderer({
  value,
  highlighted,
}: {
  value: MatrixCellValue;
  highlighted?: boolean;
}) {
  if (value === true) {
    return (
      <span
        className={`inline-flex h-6 w-6 items-center justify-center rounded-full ${
          highlighted
            ? "bg-brand text-brand-foreground"
            : "bg-muted text-foreground"
        }`}
        aria-label="Included"
      >
        <Check className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    );
  }
  if (value === false) {
    return (
      <span
        className="text-muted-foreground/50 inline-flex h-6 w-6 items-center justify-center"
        aria-label="Not included"
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </span>
    );
  }
  return (
    <span
      className={`text-sm font-medium tabular-nums ${
        highlighted ? "text-foreground" : "text-foreground/85"
      }`}
    >
      {value}
    </span>
  );
}

export function FeatureCapabilityMatrix({
  eyebrow = "Capability Matrix",
  title = "Compare every platform pillar side by side",
  description = "A transparent breakdown of runtime capacity, governance controls, and support guarantees across every workspace tier.",
  tiers = DEFAULT_TIERS,
  groups = DEFAULT_GROUPS,
  className = "",
}: FeatureCapabilityMatrixProps) {
  return (
    <section
      className={`bg-background text-foreground w-full py-20 sm:py-28 ${className}`}
      aria-labelledby="feature-capability-matrix-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-brand mb-3 text-xs font-semibold tracking-[0.14em] uppercase">
            {eyebrow}
          </p>
          <h2
            id="feature-capability-matrix-heading"
            className="text-foreground text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            {title}
          </h2>
          <p className="text-muted-foreground mt-4 text-base leading-relaxed text-pretty">
            {description}
          </p>
        </div>

        <div className="border-border bg-card mt-12 overflow-hidden rounded-2xl border">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-border border-b">
                  <th
                    scope="col"
                    className="bg-card text-muted-foreground sticky left-0 z-10 w-[40%] px-6 py-5 text-xs font-semibold tracking-wider uppercase"
                  >
                    Capability
                  </th>
                  {tiers.map((tier) => (
                    <th
                      key={tier.name}
                      scope="col"
                      className={`w-[20%] px-5 py-5 text-center align-bottom ${
                        tier.highlighted ? "bg-brand/[0.05]" : "bg-card"
                      }`}
                    >
                      <div className="flex flex-col items-center gap-1.5">
                        {tier.badge ? (
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider uppercase ${
                              tier.highlighted
                                ? "bg-brand text-brand-foreground"
                                : "border-border bg-muted text-muted-foreground border"
                            }`}
                          >
                            {tier.badge}
                          </span>
                        ) : null}
                        <span className="text-foreground text-sm font-semibold">
                          {tier.name}
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-border">
                {groups.map((group) => (
                  <Fragment key={group.id}>
                    <tr className="bg-muted/45">
                      <th
                        scope="colgroup"
                        colSpan={4}
                        className="text-foreground px-6 py-3 font-mono text-xs font-semibold tracking-wider uppercase"
                      >
                        {group.title}
                      </th>
                    </tr>
                    {group.rows.map((row) => (
                      <tr
                        key={row.feature}
                        className="hover:bg-accent/40 transition-colors"
                      >
                        <th
                          scope="row"
                          className="bg-card sticky left-0 z-10 px-6 py-4 font-normal"
                        >
                          <p className="text-foreground text-sm font-medium">
                            {row.feature}
                          </p>
                          {row.description ? (
                            <p className="text-muted-foreground mt-0.5 text-xs leading-relaxed">
                              {row.description}
                            </p>
                          ) : null}
                        </th>
                        {row.tiers.map((cell, tierIndex) => {
                          const tier = tiers[tierIndex];
                          return (
                            <td
                              key={`${row.feature}-${tier.name}`}
                              className={`px-5 py-4 text-center ${
                                tier.highlighted ? "bg-brand/[0.04]" : ""
                              }`}
                            >
                              <CellRenderer
                                value={cell}
                                highlighted={tier.highlighted}
                              />
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeatureCapabilityMatrix;
