"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Lock, Server, ShieldCheck } from "lucide-react";

export interface PricingOverlayGuarantee {
  title: string;
  description: string;
}

export interface PricingPremiumOverlayProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  planName?: string;
  price?: string;
  cadence?: string;
  billingNote?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  includedItems?: string[];
  guarantees?: PricingOverlayGuarantee[];
  backgroundImage?: string;
  className?: string;
}

const DEFAULT_INCLUDED: string[] = [
  "Unlimited production environments & branches",
  "SAML SSO, SCIM & granular team permissions",
  "Dedicated single-tenant EU or US data region",
  "24/7 incident escalation with 15-minute SLA",
  "SOC 2 Type II report, DPA & HIPAA BAA",
  "Automated daily immutable backups (365 days)",
];

const DEFAULT_GUARANTEES: PricingOverlayGuarantee[] = [
  {
    title: "Zero overage penalties",
    description: "Traffic spikes never trigger surprise multiplier fees mid-month.",
  },
  {
    title: "Contractual 99.99% SLA",
    description: "Measured externally and backed by automatic service credits.",
  },
  {
    title: "Predictable annual lock",
    description: "Add seats on a prorated basis while locking your per-seat rate.",
  },
];

export function PricingPremiumOverlay({
  eyebrow = "Enterprise Edition",
  heading = "Calm, predictable pricing for mission-critical teams",
  subheading = "One transparent seat-based license with every security control, regional deployment option, and uptime guarantee included from day one.",
  planName = "Unified Enterprise Seat",
  price = "$64",
  cadence = "/ seat / month",
  billingNote = "Billed annually · Minimum 15 seats · Custom volume bands available",
  primaryCtaLabel = "Request enterprise quote",
  primaryCtaHref = "#enterprise-quote",
  secondaryCtaLabel = "Review security pack",
  secondaryCtaHref = "#security",
  includedItems = DEFAULT_INCLUDED,
  guarantees = DEFAULT_GUARANTEES,
  backgroundImage = "/media/heroes/hero-dark-02.webp",
  className = "",
}: PricingPremiumOverlayProps) {
  const prefersReducedMotion = useReducedMotion();

  const guaranteeIcons = [ShieldCheck, Server, Lock];

  return (
    <section
      aria-labelledby="pricing-premium-overlay-heading"
      className={`w-full bg-background py-16 sm:py-24 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-zinc-800/80 bg-[#090a0c] text-zinc-50 shadow-2xl">
          {/* Architectural local backdrop */}
          <img
            src={backgroundImage}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45"
          />

          {/* Layered dark scrims for calm contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#090a0c]/95 via-[#090a0c]/80 to-[#090a0c]/60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(108,140,255,0.14),transparent_55%)]"
          />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: "easeOut" }}
            className="relative z-10 p-8 sm:p-12 lg:p-16"
          >
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Left narrative & guarantees */}
              <div className="lg:col-span-7">
                {eyebrow ? (
                  <p className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium tracking-wider text-zinc-200 uppercase backdrop-blur-sm">
                    {eyebrow}
                  </p>
                ) : null}

                <h2
                  id="pricing-premium-overlay-heading"
                  className="mt-5 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
                >
                  {heading}
                </h2>

                <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-zinc-300">
                  {subheading}
                </p>

                <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
                  {guarantees.map((guarantee, idx) => {
                    const Icon = guaranteeIcons[idx % guaranteeIcons.length];
                    return (
                      <div key={guarantee.title}>
                        <Icon
                          className="h-4 w-4 text-[#8ea8ff]"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <h3 className="mt-3 text-sm font-semibold text-white">
                          {guarantee.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                          {guarantee.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right architectural pricing panel */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-white/15 bg-zinc-950/75 p-7 shadow-xl backdrop-blur-md sm:p-8">
                  <p className="text-xs font-semibold tracking-widest text-zinc-400 uppercase">
                    {planName}
                  </p>

                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-5xl font-semibold tracking-tight text-white tabular-nums">
                      {price}
                    </span>
                    <span className="text-sm text-zinc-400">{cadence}</span>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {billingNote}
                  </p>

                  <div className="my-6 border-t border-white/10" />

                  <ul className="space-y-3 text-sm text-zinc-200">
                    {includedItems.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#8ea8ff]">
                          <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                        </span>
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-col gap-3">
                    <a
                      href={primaryCtaHref}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                    >
                      <span>{primaryCtaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={secondaryCtaHref}
                      className="inline-flex w-full items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                    >
                      {secondaryCtaLabel}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default PricingPremiumOverlay;
