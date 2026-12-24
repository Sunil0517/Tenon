import React from "react";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";

export interface PricingClassicTier {
  id: string;
  name: string;
  tagline: string;
  price: string;
  interval?: string;
  badge?: string;
  highlighted?: boolean;
  ctaLabel: string;
  ctaHref: string;
  featuresHeading?: string;
  features: string[];
}

export interface PricingClassicProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  tiers?: PricingClassicTier[];
  footnote?: string;
  className?: string;
}

const DEFAULT_TIERS: PricingClassicTier[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For independent builders launching their first production app.",
    price: "$0",
    interval: "/ month",
    ctaLabel: "Start for free",
    ctaHref: "#signup-starter",
    featuresHeading: "Included in Starter:",
    features: [
      "Up to 3 active projects",
      "100 GB global edge bandwidth",
      "Automatic preview deployments",
      "Community forum support",
      "SSL certificates & custom domains",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "For product teams shipping continuously at production scale.",
    price: "$29",
    interval: "/ seat / month",
    badge: "Recommended",
    highlighted: true,
    ctaLabel: "Start 14-day trial",
    ctaHref: "#signup-pro",
    featuresHeading: "Everything in Starter, plus:",
    features: [
      "Unlimited projects & environments",
      "2 TB bandwidth with burst protection",
      "Role-based access & team approvals",
      "Real-time log streaming & alerts",
      "30-day instant rollback history",
      "Email support with 4-hour SLA",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For organizations requiring governance, residency, and uptime guarantees.",
    price: "Custom",
    interval: "annual contract",
    ctaLabel: "Contact sales",
    ctaHref: "#contact-sales",
    featuresHeading: "Everything in Pro, plus:",
    features: [
      "SAML SSO, SCIM provisioning & audit logs",
      "Dedicated regional infrastructure",
      "99.99% uptime SLA with credits",
      "SOC 2 Type II & HIPAA BAA support",
      "Solutions architect & onboarding",
    ],
  },
];

export function PricingClassic({
  eyebrow = "Pricing",
  heading = "Simple plans that scale with your team",
  subheading = "Start free while you explore, upgrade to predictable seat pricing when you launch, and add enterprise governance whenever procurement is ready.",
  tiers = DEFAULT_TIERS,
  footnote = "14-day free trial on Pro · No credit card required · Prices in USD",
  className = "",
}: PricingClassicProps) {
  return (
    <section
      aria-labelledby="pricing-classic-heading"
      className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow ? (
            <p className="inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h2
            id="pricing-classic-heading"
            className="mt-5 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            {heading}
          </h2>
          {subheading ? (
            <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {subheading}
            </p>
          ) : null}
        </div>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:mt-16 lg:grid-cols-3 lg:gap-7">
          {tiers.map((tier) => {
            const isHighlighted = Boolean(tier.highlighted);
            return (
              <article
                key={tier.id}
                className={`relative flex flex-col rounded-2xl border p-7 transition-shadow sm:p-8 ${
                  isHighlighted
                    ? "border-brand/50 bg-card shadow-lg shadow-brand/10 ring-1 ring-brand/30"
                    : "border-border bg-card shadow-sm hover:shadow-md"
                }`}
              >
                {isHighlighted ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-24 rounded-t-2xl bg-gradient-to-b from-brand/10 via-brand/[0.03] to-transparent"
                  />
                ) : null}

                <div className="relative flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    {tier.name}
                  </h3>
                  {tier.badge ? (
                    <span className="inline-flex shrink-0 items-center rounded-full bg-brand px-2.5 py-0.5 text-xs font-medium text-brand-foreground">
                      {tier.badge}
                    </span>
                  ) : null}
                </div>

                <p className="relative mt-2.5 min-h-[2.75rem] text-sm leading-relaxed text-muted-foreground">
                  {tier.tagline}
                </p>

                <div className="relative mt-6 flex items-baseline gap-2">
                  <span className="text-4xl font-semibold tracking-tight text-foreground tabular-nums sm:text-[2.75rem]">
                    {tier.price}
                  </span>
                  {tier.interval ? (
                    <span className="text-sm font-medium text-muted-foreground">
                      {tier.interval}
                    </span>
                  ) : null}
                </div>

                <div className="relative mt-7">
                  <a
                    href={tier.ctaHref}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card ${
                      isHighlighted
                        ? "bg-primary text-primary-foreground hover:opacity-90"
                        : "border border-border bg-background text-foreground hover:bg-accent hover:text-accent-foreground"
                    }`}
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="relative my-7 border-t border-border" />

                <div className="relative flex flex-1 flex-col">
                  {tier.featuresHeading ? (
                    <p className="text-xs font-semibold tracking-wide text-foreground uppercase">
                      {tier.featuresHeading}
                    </p>
                  ) : null}
                  <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                            isHighlighted
                              ? "bg-brand/15 text-brand"
                              : "bg-muted text-foreground"
                          }`}
                        >
                          <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                        </span>
                        <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {footnote ? (
          <p className="mt-10 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground sm:text-sm">
            <ShieldCheck className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span>{footnote}</span>
          </p>
        ) : null}
      </div>
    </section>
  );
}

export default PricingClassic;
