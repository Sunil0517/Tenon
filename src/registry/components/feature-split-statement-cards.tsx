"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Lock, ShieldCheck, Sparkles } from "lucide-react";

export interface StatementTrustCard {
  id: string;
  label: string;
  title: string;
  description: string;
  metric: string;
  icon: "shield" | "lock" | "check" | "sparkles";
}

export interface FeatureSplitStatementCardsProps {
  eyebrow?: string;
  statement?: string;
  supporting?: string;
  cards?: StatementTrustCard[];
  className?: string;
}

const DEFAULT_CARDS: StatementTrustCard[] = [
  { id: "c1", label: "Security", title: "End-to-end encryption", description: "Data protected in transit with TLS 1.3 and encrypted at rest using isolated rotating keys.", metric: "AES-256", icon: "lock" },
  { id: "c2", label: "Compliance", title: "Continuous audit readiness", description: "Immutable activity logs export cleanly to JSON or CSV for security reviews in seconds.", metric: "SOC 2 II", icon: "shield" },
  { id: "c3", label: "Reliability", title: "Multi-region redundancy", description: "Automated health checks and zero-downtime failover keep customer workflows responsive.", metric: "99.99%", icon: "check" },
  { id: "c4", label: "Governance", title: "Fine-grained team roles", description: "Assign editor, reviewer, or read-only scopes per workspace with SSO/SAML enforcement.", metric: "RBAC + SSO", icon: "sparkles" },
];

export function FeatureSplitStatementCards({
  eyebrow = "Trust Architecture",
  statement = "Security and speed should never force a trade-off.",
  supporting = "Every primitive is engineered so enterprise security teams say yes on the first review without slowing down product squads.",
  cards = DEFAULT_CARDS,
  className = "",
}: FeatureSplitStatementCardsProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const renderIcon = (icon: StatementTrustCard["icon"]) => {
    const cls = "h-4 w-4 text-brand";
    if (icon === "lock") return <Lock className={cls} aria-hidden="true" />;
    if (icon === "shield") return <ShieldCheck className={cls} aria-hidden="true" />;
    if (icon === "check") return <CheckCircle2 className={cls} aria-hidden="true" />;
    return <Sparkles className={cls} aria-hidden="true" />;
  };

  return (
    <section className={`w-full overflow-x-clip bg-background py-20 text-foreground sm:py-28 ${className}`}>
      <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-14">
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight leading-[1.12] text-foreground sm:text-4xl lg:text-[2.6rem]">
            {statement}
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {supporting}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {cards.map((card, idx) => (
            <motion.article
              key={card.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={prefersReduced ? { duration: 0.01 } : { duration: 0.45, delay: idx * 0.06 }}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs transition-colors hover:border-brand/40"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-muted">
                    {renderIcon(card.icon)}
                  </span>
                  <span className="rounded-md border border-border bg-secondary px-2 py-0.5 font-mono text-[11px] font-medium text-secondary-foreground">
                    {card.metric}
                  </span>
                </div>
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  {card.label}
                </p>
                <h3 className="mt-1.5 text-lg font-semibold text-card-foreground">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {card.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureSplitStatementCards;
