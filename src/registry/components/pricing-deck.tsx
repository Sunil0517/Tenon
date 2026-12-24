"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Layers } from "lucide-react";

export interface PricingDeckTier {
  id: string;
  name: string;
  label: string;
  price: string;
  cadence: string;
  tagline: string;
  sla: string;
  capacity: string;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
}

export interface PricingDeckProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  defaultTierId?: string;
  tiers?: PricingDeckTier[];
  className?: string;
}

const DEFAULT_TIERS: PricingDeckTier[] = [
  {
    id: "starter",
    name: "Starter",
    label: "Solo & Early Stage",
    price: "$24",
    cadence: "/ month",
    tagline: "Essential automation and reliable hosting for lean launches.",
    sla: "99.9% uptime target",
    capacity: "Up to 5 seats · 50k events/mo",
    ctaLabel: "Launch with Starter",
    ctaHref: "#deck-starter",
    features: [
      "Unified telemetry dashboard with 14-day retention",
      "Instant Git preview environments on every branch",
      "Automated TLS certificates & edge caching",
      "Email & community forum support within 24 hours",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    label: "Recommended for Teams",
    price: "$79",
    cadence: "/ month",
    tagline: "Collaborative controls and faster throughput as usage compounds.",
    sla: "99.95% uptime SLA",
    capacity: "Up to 25 seats · 1M events/mo",
    ctaLabel: "Start Growth trial",
    ctaHref: "#deck-growth",
    features: [
      "90-day searchable trace & deployment history",
      "Environment approvals & role-based permissions",
      "Slack, PagerDuty & webhook incident routing",
      "Priority engineering support with 2-hour response",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    label: "High-Volume & Regulated",
    price: "$249",
    cadence: "/ month",
    tagline: "Dedicated capacity, custom retention, and enterprise security posture.",
    sla: "99.99% contractual SLA",
    capacity: "Unlimited seats · 10M+ events/mo",
    ctaLabel: "Schedule architecture call",
    ctaHref: "#deck-scale",
    features: [
      "SAML SSO, SCIM provisioning & immutable audit logs",
      "Isolated regional compute in US, EU, or APAC",
      "Custom data residency & zero-retention pipelines",
      "Named solutions architect & quarterly reviews",
    ],
  },
];

export function PricingDeck({
  eyebrow = "Interactive Plan Deck",
  heading = "Bring the right tier into focus",
  subheading = "Step through each plan card to compare capacity, response guarantees, and what unlocks as your product matures.",
  defaultTierId = "growth",
  tiers = DEFAULT_TIERS,
  className = "",
}: PricingDeckProps) {
  const initialIndex = Math.max(
    0,
    tiers.findIndex((tier) => tier.id === defaultTierId)
  );
  const [activeIndex, setActiveIndex] = useState<number>(initialIndex);
  const prefersReducedMotion = useReducedMotion();

  const count = tiers.length;
  const activeTier = tiers[activeIndex] ?? tiers[0];

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % count);

  return (
    <section
      aria-labelledby="pricing-deck-heading"
      className={`w-full overflow-x-clip bg-background py-20 text-foreground sm:py-28 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left selector column */}
          <div className="lg:col-span-5">
            {eyebrow ? (
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-brand uppercase">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{eyebrow}</span>
              </p>
            ) : null}

            <h2
              id="pricing-deck-heading"
              className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              {heading}
            </h2>

            {subheading ? (
              <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
                {subheading}
              </p>
            ) : null}

            {/* Desktop vertical selector rail */}
            <div
              role="tablist"
              aria-label="Pricing tiers"
              className="mt-8 hidden space-y-2.5 lg:block"
            >
              {tiers.map((tier, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(index)}
                    className={`relative flex w-full items-center justify-between rounded-xl border px-5 py-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isActive
                        ? "border-brand/40 bg-card shadow-sm"
                        : "border-transparent bg-transparent hover:border-border hover:bg-muted/50"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="pricing-deck-active-rail"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                        className="absolute inset-y-2 left-0 w-1 rounded-full bg-brand"
                      />
                    ) : null}
                    <div className="pl-2">
                      <p
                        className={`text-sm font-semibold ${
                          isActive ? "text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {tier.name}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {tier.label}
                      </p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`text-lg font-semibold tabular-nums ${
                          isActive ? "text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {tier.price}
                      </span>
                      <span className="ml-1 text-xs text-muted-foreground">
                        {tier.cadence}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Mobile horizontal selector pills */}
            <div
              role="tablist"
              aria-label="Pricing tiers mobile"
              className="mt-7 flex gap-2 overflow-x-auto pb-1 lg:hidden"
            >
              {tiers.map((tier, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(index)}
                    className={`relative shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isActive
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tier.name} · {tier.price}
                  </button>
                );
              })}
            </div>

            {/* Step controls */}
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous pricing plan"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next pricing plan"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="ml-1 text-xs font-medium text-muted-foreground tabular-nums">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(count).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Right layered deck column */}
          <div className="lg:col-span-7">
            {/* Desktop interactive stacked deck */}
            <div className="relative hidden min-h-[455px] items-center justify-center pt-10 pb-6 lg:flex">
              {tiers.map((tier, index) => {
                const offset = (index - activeIndex + count) % count;
                const isFront = offset === 0;
                const translateY = offset * -22;
                const translateX = offset * 20;
                const scale = 1 - offset * 0.055;
                const zIndex = count - offset;
                const opacity = isFront ? 1 : Math.max(0.52, 1 - offset * 0.22);

                return (
                  <motion.article
                    key={tier.id}
                    initial={false}
                    animate={{
                      x: translateX,
                      y: translateY,
                      scale,
                      opacity,
                    }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 280, damping: 28 }
                    }
                    style={{ zIndex }}
                    onClick={!isFront ? () => setActiveIndex(index) : undefined}
                    role={isFront ? "tabpanel" : "button"}
                    tabIndex={isFront ? undefined : 0}
                    onKeyDown={
                      !isFront
                        ? (e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setActiveIndex(index);
                            }
                          }
                        : undefined
                    }
                    aria-label={isFront ? undefined : `Select ${tier.name} plan`}
                    className={`absolute inset-x-0 top-12 mx-auto w-[92%] max-w-lg rounded-3xl border p-8 transition-shadow ${
                      isFront
                        ? "border-brand/45 bg-card shadow-2xl shadow-foreground/10 ring-1 ring-brand/20"
                        : "cursor-pointer border-border bg-muted/90 shadow-lg hover:border-brand/30"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-semibold tracking-wider text-brand uppercase">
                          {tier.label}
                        </span>
                        <h3 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                          {tier.name}
                        </h3>
                      </div>
                      <div className="text-right">
                        <div className="text-4xl font-semibold tracking-tight text-foreground tabular-nums">
                          {tier.price}
                        </div>
                        <div className="text-xs text-muted-foreground">{tier.cadence}</div>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {tier.tagline}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-border bg-background/70 p-3.5 text-xs">
                      <div>
                        <span className="block text-muted-foreground">Capacity</span>
                        <span className="mt-0.5 block font-medium text-foreground">
                          {tier.capacity}
                        </span>
                      </div>
                      <div>
                        <span className="block text-muted-foreground">Reliability</span>
                        <span className="mt-0.5 block font-medium text-foreground">
                          {tier.sla}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-6 space-y-3 text-sm text-foreground">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7">
                      <a
                        href={tier.ctaHref}
                        tabIndex={isFront ? 0 : -1}
                        className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                          isFront
                            ? "bg-primary text-primary-foreground hover:opacity-90"
                            : "pointer-events-none border border-border bg-background text-muted-foreground"
                        }`}
                      >
                        <span>{tier.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Mobile smooth card view */}
            <div className="lg:hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.article
                  key={activeTier.id}
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }
                  }
                  transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
                  role="tabpanel"
                  className="rounded-3xl border border-brand/40 bg-card p-6 shadow-lg sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-xs font-semibold tracking-wider text-brand uppercase">
                        {activeTier.label}
                      </span>
                      <h3 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                        {activeTier.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-semibold tracking-tight text-foreground tabular-nums">
                        {activeTier.price}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {activeTier.cadence}
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {activeTier.tagline}
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-2.5 rounded-xl border border-border bg-muted/40 p-3.5 text-xs sm:grid-cols-2">
                    <div>
                      <span className="block text-muted-foreground">Capacity</span>
                      <span className="mt-0.5 block font-medium text-foreground">
                        {activeTier.capacity}
                      </span>
                    </div>
                    <div>
                      <span className="block text-muted-foreground">Reliability</span>
                      <span className="mt-0.5 block font-medium text-foreground">
                        {activeTier.sla}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm text-foreground">
                    {activeTier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={activeTier.ctaHref}
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>{activeTier.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PricingDeck;
