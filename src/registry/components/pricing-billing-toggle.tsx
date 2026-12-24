"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export type BillingInterval = "monthly" | "annual";

export interface PricingToggleTier {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  unitLabel: string;
  badge?: string;
  highlighted?: boolean;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
}

export interface PricingBillingToggleProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  discountBadge?: string;
  defaultInterval?: BillingInterval;
  tiers?: PricingToggleTier[];
  note?: string;
  className?: string;
}

const DEFAULT_TIERS: PricingToggleTier[] = [
  {
    id: "core",
    name: "Core",
    description: "Reliable fundamentals for small studios and focused product squads.",
    monthlyPrice: 19,
    annualPrice: 15,
    unitLabel: "per seat / month",
    ctaLabel: "Choose Core",
    ctaHref: "#checkout-core",
    features: [
      "Up to 10 workspace members",
      "Unlimited shared docs & specs",
      "Automated daily snapshots",
      "Slack & webhook notifications",
      "Standard email support",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    description: "Workflow automation and analytics for scaling cross-functional teams.",
    monthlyPrice: 49,
    annualPrice: 39,
    unitLabel: "per seat / month",
    badge: "Most popular",
    highlighted: true,
    ctaLabel: "Start free trial",
    ctaHref: "#checkout-growth",
    features: [
      "Unlimited members & guest viewers",
      "Custom approval workflows & rules",
      "Historical usage & velocity reports",
      "Priority queue with 2-hour SLA",
      "API access & sandbox environments",
      "90-day version retention",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    description: "Dedicated throughput, regional data controls, and audit-ready security.",
    monthlyPrice: 119,
    annualPrice: 95,
    unitLabel: "per seat / month",
    ctaLabel: "Talk to our team",
    ctaHref: "#checkout-scale",
    features: [
      "SAML SSO & automated SCIM sync",
      "Fine-grained export & retention logs",
      "EU or US isolated storage clusters",
      "Dedicated customer engineer",
      "99.99% contractual uptime SLA",
      "Annual invoicing & purchase orders",
    ],
  },
];

export function PricingBillingToggle({
  eyebrow = "Transparent Pricing",
  heading = "Pay monthly or save 20% annually",
  subheading = "Every plan includes unlimited API reads, automatic encryption, and clean export formats—with zero per-record overage surprises.",
  discountBadge = "Save 20%",
  defaultInterval = "annual",
  tiers = DEFAULT_TIERS,
  note = "Switch billing frequency or adjust seat counts anytime. Prorated credits apply automatically.",
  className = "",
}: PricingBillingToggleProps) {
  const [interval, setInterval] = useState<BillingInterval>(defaultInterval);
  const prefersReducedMotion = useReducedMotion();

  const isAnnual = interval === "annual";

  return (
    <section
      aria-labelledby="pricing-billing-toggle-heading"
      className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow ? (
            <p className="text-xs font-semibold tracking-widest text-brand uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h2
            id="pricing-billing-toggle-heading"
            className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            {heading}
          </h2>
          {subheading ? (
            <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {subheading}
            </p>
          ) : null}

          <div className="mt-9 flex justify-center">
            <div
              role="radiogroup"
              aria-label="Billing frequency"
              className="inline-flex items-center rounded-full border border-border bg-muted p-1"
            >
              {(["monthly", "annual"] as const).map((option) => {
                const active = interval === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setInterval(option)}
                    className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      active
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId="pricing-billing-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 34 }
                        }
                        className="absolute inset-0 rounded-full border border-border bg-card shadow-sm"
                      />
                    ) : null}
                    <span className="relative z-10 capitalize">{option}</span>
                    {option === "annual" && discountBadge ? (
                      <span className="relative z-10 rounded-full bg-brand/15 px-2 py-0.5 text-[11px] font-semibold text-brand">
                        {discountBadge}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:mt-14 lg:grid-cols-3 lg:gap-7">
          {tiers.map((tier) => {
            const activePrice = isAnnual ? tier.annualPrice : tier.monthlyPrice;
            const annualTotal = tier.annualPrice * 12;
            const highlighted = Boolean(tier.highlighted);

            return (
              <article
                key={tier.id}
                className={`relative flex flex-col rounded-2xl border p-7 sm:p-8 ${
                  highlighted
                    ? "border-brand/50 bg-card shadow-lg shadow-brand/10 ring-1 ring-brand/25"
                    : "border-border bg-card shadow-sm"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    {tier.name}
                  </h3>
                  {tier.badge ? (
                    <span className="inline-flex items-center rounded-full bg-brand px-2.5 py-0.5 text-xs font-medium text-brand-foreground">
                      {tier.badge}
                    </span>
                  ) : null}
                </div>

                <p className="mt-2.5 min-h-[2.75rem] text-sm leading-relaxed text-muted-foreground">
                  {tier.description}
                </p>

                <div className="mt-6">
                  <div className="flex items-baseline gap-2">
                    <div className="relative flex h-12 items-baseline overflow-hidden">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={`${tier.id}-${interval}`}
                          initial={
                            prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }
                          }
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { duration: 0.2, ease: "easeOut" }
                          }
                          className="text-4xl font-semibold tracking-tight text-foreground tabular-nums sm:text-[2.75rem]"
                        >
                          ${activePrice}
                        </motion.span>
                      </AnimatePresence>
                    </div>

                    {isAnnual ? (
                      <span className="text-sm text-muted-foreground line-through tabular-nums">
                        ${tier.monthlyPrice}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-1 text-xs font-medium text-muted-foreground">
                    {tier.unitLabel} ·{" "}
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={`${tier.id}-caption-${interval}`}
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
                      >
                        {isAnnual ? `billed $${annualTotal}/yr` : "billed monthly"}
                      </motion.span>
                    </AnimatePresence>
                  </p>
                </div>

                <div className="mt-7">
                  <a
                    href={tier.ctaHref}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card ${
                      highlighted
                        ? "bg-primary text-primary-foreground hover:opacity-90"
                        : "border border-border bg-background text-foreground hover:bg-accent hover:text-accent-foreground"
                    }`}
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <ul className="mt-7 flex-1 space-y-3 border-t border-border pt-7 text-sm text-muted-foreground">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          highlighted ? "text-brand" : "text-foreground"
                        }`}
                        strokeWidth={2.25}
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {note ? (
          <p className="mt-9 text-center text-xs text-muted-foreground sm:text-sm">
            {note}
          </p>
        ) : null}
      </div>
    </section>
  );
}

export default PricingBillingToggle;
