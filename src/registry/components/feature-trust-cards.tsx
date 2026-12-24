"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  CheckCircle2,
  FileCheck2,
  Lock,
  ShieldCheck,
} from "lucide-react";

export interface TrustCardItem {
  id: string;
  title: string;
  description: string;
  badge: string;
  metric: string;
  metricLabel: string;
  icon: "shield" | "lock" | "audit" | "uptime";
}

export interface FeatureTrustCardsProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  cards?: TrustCardItem[];
  complianceStandards?: string[];
  className?: string;
}

const ICON_MAP: Record<TrustCardItem["icon"], ReactNode> = {
  shield: <ShieldCheck className="h-5 w-5" aria-hidden="true" />,
  lock: <Lock className="h-5 w-5" aria-hidden="true" />,
  audit: <FileCheck2 className="h-5 w-5" aria-hidden="true" />,
  uptime: <Activity className="h-5 w-5" aria-hidden="true" />,
};

const DEFAULT_CARDS: TrustCardItem[] = [
  {
    id: "soc2",
    title: "Continuous Compliance",
    description:
      "Independently audited controls verified year-round with automated evidence snapshots available inside your security portal.",
    badge: "SOC 2 Type II",
    metric: "Annual",
    metricLabel: "External audit cycle",
    icon: "shield",
  },
  {
    id: "encryption",
    title: "Zero-Trust Encryption",
    description:
      "Customer payloads stay protected with TLS 1.3 in transit and AES-256 envelope encryption backed by customer-managed KMS keys.",
    badge: "AES-256 / TLS 1.3",
    metric: "256-bit",
    metricLabel: "Key rotation every 90d",
    icon: "lock",
  },
  {
    id: "audit-logs",
    title: "Immutable Audit Trails",
    description:
      "Every permission edit, token rotation, and data export writes to a tamper-evident ledger ready for SIEM streaming.",
    badge: "Tamper-Evident",
    metric: "7-year",
    metricLabel: "Retention window",
    icon: "audit",
  },
  {
    id: "sla",
    title: "Resilient Uptime SLA",
    description:
      "Active-active regional clusters isolate faults automatically with real-time public status reporting and contractual uptime guarantees.",
    badge: "Contractual SLA",
    metric: "99.99%",
    metricLabel: "Trailing 12m availability",
    icon: "uptime",
  },
];

const DEFAULT_STANDARDS = [
  "SOC 2 Type II",
  "ISO 27001",
  "GDPR Ready",
  "HIPAA BAA",
  "SAML 2.0 & SCIM",
];

export function FeatureTrustCards({
  eyebrow = "Security & Reliability",
  title = "Built to clear enterprise security reviews on day one",
  description = "Verifiable compliance posture, cryptographic isolation, and operational transparency baked into every workspace tier.",
  cards = DEFAULT_CARDS,
  complianceStandards = DEFAULT_STANDARDS,
  className = "",
}: FeatureTrustCardsProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className={`bg-background text-foreground w-full py-20 sm:py-28 ${className}`}
      aria-labelledby="feature-trust-cards-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-brand mb-3 text-xs font-semibold tracking-[0.14em] uppercase">
              {eyebrow}
            </p>
            <h2
              id="feature-trust-cards-heading"
              className="text-foreground text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              {title}
            </h2>
            <p className="text-muted-foreground mt-4 text-base leading-relaxed text-pretty">
              {description}
            </p>
          </div>

          <div className="border-border bg-card inline-flex items-center gap-2.5 self-start rounded-full border px-4 py-2 text-xs font-medium lg:self-end">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-foreground">All regions operational</span>
            <span className="text-muted-foreground font-mono tabular-nums">
              99.99%
            </span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => (
            <motion.article
              key={card.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.42,
                delay: shouldReduceMotion ? 0 : index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="border-border bg-card text-card-foreground hover:border-brand/40 flex flex-col rounded-2xl border p-6 transition-colors duration-200"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="border-border bg-muted text-foreground inline-flex h-10 w-10 items-center justify-center rounded-xl border">
                  {ICON_MAP[card.icon]}
                </span>
                <span className="border-border bg-background text-muted-foreground rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider uppercase">
                  {card.badge}
                </span>
              </div>

              <h3 className="text-foreground mt-5 text-base font-semibold tracking-tight">
                {card.title}
              </h3>
              <p className="text-muted-foreground mt-2 flex-1 text-sm leading-relaxed">
                {card.description}
              </p>

              <div className="mt-6 border-t border-border pt-4">
                <p className="text-foreground text-2xl font-semibold tracking-tight tabular-nums">
                  {card.metric}
                </p>
                <p className="text-muted-foreground mt-0.5 text-xs">
                  {card.metricLabel}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="border-border bg-muted/40 mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border px-5 py-4">
          <span className="text-muted-foreground text-xs font-medium tracking-wider uppercase">
            Verified Frameworks
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {complianceStandards.map((standard) => (
              <span
                key={standard}
                className="text-foreground/90 inline-flex items-center gap-1.5 text-xs font-medium"
              >
                <CheckCircle2
                  className="text-brand h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                {standard}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeatureTrustCards;
