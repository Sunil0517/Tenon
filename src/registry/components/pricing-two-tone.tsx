import React from "react";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";

export interface TwoTonePlan {
  name: string;
  eyebrow: string;
  price: string;
  cadence: string;
  summary: string;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
  footnote?: string;
}

export interface PricingTwoToneProps {
  heading?: string;
  subheading?: string;
  communityPlan?: TwoTonePlan;
  proPlan?: TwoTonePlan;
  className?: string;
}

const DEFAULT_COMMUNITY: TwoTonePlan = {
  eyebrow: "Open Source",
  name: "Community",
  price: "$0",
  cadence: "MIT licensed, forever free",
  summary:
    "Self-host the complete engine on your own infrastructure with full source access, CLI tooling, and zero feature gates on core APIs.",
  ctaLabel: "Read self-hosting docs",
  ctaHref: "#community",
  features: [
    "Full core runtime under MIT license",
    "Docker image & Helm deployment chart",
    "Unlimited local projects & pipelines",
    "Active community discussions & plugins",
    "Export data in open JSON & CSV formats",
  ],
  footnote: "No account or telemetry required.",
};

const DEFAULT_PRO: TwoTonePlan = {
  eyebrow: "Managed Cloud",
  name: "Pro Team",
  price: "$32",
  cadence: "per seat / month, billed annually",
  summary:
    "Let our platform handle zero-downtime upgrades, global backups, SSO, and round-the-clock incident response so your team stays focused on product.",
  ctaLabel: "Start 14-day Pro trial",
  ctaHref: "#pro-team",
  features: [
    "Managed multi-region clusters & failover",
    "Automated hourly backups & point-in-time recovery",
    "SAML SSO, role permissions & audit history",
    "Zero-downtime version upgrades handled for you",
    "Priority Slack channel with core engineers",
    "99.95% uptime SLA with transparent status page",
  ],
  footnote: "Migrate seamlessly from self-hosted in minutes.",
};

export function PricingTwoTone({
  heading = "Two ways to run in production",
  subheading = "Choose the freedom of self-hosted open source or the quiet confidence of our fully managed team cloud.",
  communityPlan = DEFAULT_COMMUNITY,
  proPlan = DEFAULT_PRO,
  className = "",
}: PricingTwoToneProps) {
  return (
    <section
      aria-labelledby="pricing-two-tone-heading"
      className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              id="pricing-two-tone-heading"
              className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              {heading}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-pretty text-base leading-relaxed text-muted-foreground lg:text-right">
              {subheading}
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-8">
          {/* Light / Transparent Open-Source Card */}
          <article className="flex flex-col justify-between rounded-3xl border border-border bg-transparent p-8 sm:p-10">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                  {communityPlan.eyebrow}
                </span>
                <span className="rounded-full border border-border px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                  Self-hosted
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {communityPlan.name}
              </h3>

              <div className="mt-5 flex items-baseline gap-2.5">
                <span className="text-5xl font-semibold tracking-tight text-foreground tabular-nums">
                  {communityPlan.price}
                </span>
                <span className="text-sm text-muted-foreground">
                  {communityPlan.cadence}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {communityPlan.summary}
              </p>

              <div className="my-8 border-t border-border" />

              <ul className="space-y-3.5 text-sm text-foreground">
                {communityPlan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-foreground">
                      <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span className="leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <a
                href={communityPlan.ctaHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{communityPlan.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              {communityPlan.footnote ? (
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  {communityPlan.footnote}
                </p>
              ) : null}
            </div>
          </article>

          {/* High-Contrast Inverted Pro Team Card */}
          <article className="flex flex-col justify-between rounded-3xl border border-primary bg-primary p-8 text-primary-foreground shadow-xl sm:p-10">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold tracking-widest text-primary-foreground/75 uppercase">
                  {proPlan.eyebrow}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-foreground/15 px-3 py-0.5 text-[11px] font-medium text-primary-foreground">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Recommended
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-primary-foreground sm:text-3xl">
                {proPlan.name}
              </h3>

              <div className="mt-5 flex items-baseline gap-2.5">
                <span className="text-5xl font-semibold tracking-tight text-primary-foreground tabular-nums">
                  {proPlan.price}
                </span>
                <span className="text-sm text-primary-foreground/75">
                  {proPlan.cadence}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
                {proPlan.summary}
              </p>

              <div className="my-8 border-t border-primary-foreground/15" />

              <ul className="space-y-3.5 text-sm text-primary-foreground">
                {proPlan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-foreground/15 text-primary-foreground">
                      <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span className="leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <a
                href={proPlan.ctaHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary-foreground px-5 py-3 text-sm font-semibold text-primary transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
              >
                <span>{proPlan.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              {proPlan.footnote ? (
                <p className="mt-3 text-center text-xs text-primary-foreground/70">
                  {proPlan.footnote}
                </p>
              ) : null}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default PricingTwoTone;
