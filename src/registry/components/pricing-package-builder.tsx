"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Minus, Plus, SlidersHorizontal } from "lucide-react";

export interface BuilderAddon {
  id: string;
  name: string;
  description: string;
  pricingType: "flat" | "perSeat";
  monthlyRate: number;
  tag?: string;
}

export interface PricingPackageBuilderProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  baseSeatMonthlyRate?: number;
  minSeats?: number;
  maxSeats?: number;
  seatStep?: number;
  defaultSeats?: number;
  annualDiscountRate?: number;
  addons?: BuilderAddon[];
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  className?: string;
}

const DEFAULT_ADDONS: BuilderAddon[] = [
  {
    id: "sso-audit",
    name: "SSO & Audit Logs",
    description: "SAML 2.0 single sign-on, SCIM directory sync, and 7-year immutable export logs.",
    pricingType: "flat",
    monthlyRate: 190,
    tag: "Compliance",
  },
  {
    id: "priority-support",
    name: "Priority Support",
    description: "Dedicated Slack channel with 15-minute incident response and onboarding reviews.",
    pricingType: "perSeat",
    monthlyRate: 6,
    tag: "24/7 SLA",
  },
  {
    id: "dedicated-region",
    name: "Dedicated Region",
    description: "Isolated single-tenant compute in US, EU, or APAC with customer-managed keys.",
    pricingType: "flat",
    monthlyRate: 450,
    tag: "Residency",
  },
];

const SEAT_PRESETS = [10, 25, 50, 100, 200];

function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function PricingPackageBuilder({
  eyebrow = "Interactive Estimator",
  heading = "Build a plan around your exact footprint",
  subheading = "Slide to match your team size, toggle the governance add-ons you need today, and preview live monthly or annual pricing with automatic volume discounts.",
  baseSeatMonthlyRate = 28,
  minSeats = 5,
  maxSeats = 200,
  seatStep = 5,
  defaultSeats = 25,
  annualDiscountRate = 0.2,
  addons = DEFAULT_ADDONS,
  ctaLabel = "Start 14-day pilot",
  ctaHref = "#pilot",
  secondaryLabel = "Request custom invoice",
  secondaryHref = "#invoice",
  className = "",
}: PricingPackageBuilderProps) {
  const [seats, setSeats] = useState<number>(defaultSeats);
  const [isAnnual, setIsAnnual] = useState<boolean>(true);
  const [selectedAddons, setSelectedAddons] = useState<Record<string, boolean>>({
    "sso-audit": true,
    "priority-support": false,
    "dedicated-region": false,
  });
  const prefersReducedMotion = useReducedMotion();

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const clampSeats = (val: number) =>
    Math.min(maxSeats, Math.max(minSeats, Math.round(val / seatStep) * seatStep));

  const sliderProgress = ((seats - minSeats) / Math.max(1, maxSeats - minSeats)) * 100;

  const estimate = useMemo(() => {
    const volumeDiscountRate = seats >= 100 ? 0.15 : seats >= 50 ? 0.1 : 0;
    const rawSeatsMonthly = seats * baseSeatMonthlyRate;
    const volumeDiscountMonthly = rawSeatsMonthly * volumeDiscountRate;
    const netSeatsMonthly = rawSeatsMonthly - volumeDiscountMonthly;

    const activeAddons = addons
      .filter((addon) => Boolean(selectedAddons[addon.id]))
      .map((addon) => ({
        ...addon,
        lineMonthly:
          addon.pricingType === "flat"
            ? addon.monthlyRate
            : addon.monthlyRate * seats,
      }));

    const addonsMonthly = activeAddons.reduce((sum, item) => sum + item.lineMonthly, 0);
    const monthlySubtotal = netSeatsMonthly + addonsMonthly;
    const annualSavingsMonthly = isAnnual ? monthlySubtotal * annualDiscountRate : 0;
    const effectiveMonthly = monthlySubtotal - annualSavingsMonthly;
    const annualTotal = effectiveMonthly * 12;

    return {
      volumeDiscountRate,
      rawSeatsMonthly,
      volumeDiscountMonthly,
      activeAddons,
      monthlySubtotal,
      annualSavingsMonthly,
      effectiveMonthly,
      annualTotal,
      effectivePerSeat: effectiveMonthly / seats,
    };
  }, [addons, annualDiscountRate, baseSeatMonthlyRate, isAnnual, seats, selectedAddons]);

  const validPresets = SEAT_PRESETS.filter((p) => p >= minSeats && p <= maxSeats);

  return (
    <section
      aria-labelledby="pricing-package-builder-heading"
      className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            {eyebrow ? (
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-brand uppercase">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{eyebrow}</span>
              </p>
            ) : null}
            <h2
              id="pricing-package-builder-heading"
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

          {/* Billing cadence switch */}
          <div
            role="radiogroup"
            aria-label="Estimate billing frequency"
            className="inline-flex shrink-0 self-start rounded-full border border-border bg-muted p-1 md:self-auto"
          >
            {[
              { id: "monthly", label: "Monthly", annual: false },
              {
                id: "annual",
                label: `Annual (-${Math.round(annualDiscountRate * 100)}%)`,
                annual: true,
              },
            ].map((option) => {
              const active = isAnnual === option.annual;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setIsAnnual(option.annual)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm ${
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="pricing-builder-cadence-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 rounded-full border border-border bg-card shadow-sm"
                    />
                  ) : null}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left configuration controls */}
          <div className="space-y-6 lg:col-span-7">
            {/* Team seats slider card */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <label
                    htmlFor="builder-seats-slider"
                    className="text-base font-semibold text-foreground"
                  >
                    Team seats
                  </label>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    10% off at 50+ seats · 15% off at 100+ seats
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Decrease seats"
                    onClick={() => setSeats((s) => clampSeats(s - seatStep))}
                    disabled={seats <= minSeats}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="min-w-[4.5rem] rounded-lg border border-border bg-muted/60 px-3 py-1.5 text-center text-sm font-semibold text-foreground tabular-nums">
                    {seats}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase seats"
                    onClick={() => setSeats((s) => clampSeats(s + seatStep))}
                    disabled={seats >= maxSeats}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-6">
                <input
                  id="builder-seats-slider"
                  type="range"
                  min={minSeats}
                  max={maxSeats}
                  step={seatStep}
                  value={seats}
                  onChange={(e) => setSeats(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, var(--brand) 0%, var(--brand) ${sliderProgress}%, var(--muted) ${sliderProgress}%, var(--muted) 100%)`,
                  }}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-brand [&::-moz-range-thumb]:bg-card [&::-moz-range-thumb]:shadow-sm [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-brand [&::-webkit-slider-thumb]:bg-card [&::-webkit-slider-thumb]:shadow-sm"
                />

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {validPresets.map((preset) => {
                      const active = seats === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setSeats(preset)}
                          className={`rounded-md border px-2.5 py-1 text-xs font-medium tabular-nums transition-colors ${
                            active
                              ? "border-brand/50 bg-brand/10 text-brand"
                              : "border-border bg-background text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {preset} seats
                        </button>
                      );
                    })}
                  </div>
                  {estimate.volumeDiscountRate > 0 ? (
                    <span className="rounded-full bg-brand/15 px-2.5 py-0.5 text-xs font-semibold text-brand">
                      {Math.round(estimate.volumeDiscountRate * 100)}% volume discount active
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            {/* Toggleable add-ons */}
            <div className="space-y-3">
              <h3 className="px-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Optional Add-Ons
              </h3>
              {addons.map((addon) => {
                const enabled = Boolean(selectedAddons[addon.id]);
                const priceLabel =
                  addon.pricingType === "flat"
                    ? `+${formatUsd(addon.monthlyRate)} / mo`
                    : `+${formatUsd(addon.monthlyRate)} / seat / mo`;

                return (
                  <button
                    key={addon.id}
                    type="button"
                    role="switch"
                    aria-checked={enabled}
                    onClick={() => toggleAddon(addon.id)}
                    className={`flex w-full items-start justify-between gap-4 rounded-2xl border p-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      enabled
                        ? "border-brand/50 bg-card shadow-sm ring-1 ring-brand/20"
                        : "border-border bg-card/70 hover:border-border hover:bg-card"
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          enabled
                            ? "border-brand bg-brand text-brand-foreground"
                            : "border-border bg-background text-transparent"
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-foreground">
                            {addon.name}
                          </span>
                          {addon.tag ? (
                            <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground uppercase">
                              {addon.tag}
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                          {addon.description}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 text-sm font-semibold text-foreground tabular-nums">
                      {priceLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right live summary panel */}
          <aside className="rounded-3xl border border-border bg-card p-7 shadow-lg sm:p-8 lg:sticky lg:top-8 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                Estimated Total
              </p>
              <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-foreground">
                {isAnnual ? "Annual billing" : "Monthly billing"}
              </span>
            </div>

            <div className="mt-5 flex items-baseline gap-2">
              <div className="relative h-14 overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={`${Math.round(estimate.effectiveMonthly)}-${isAnnual}`}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
                    className="block text-5xl font-semibold tracking-tight text-foreground tabular-nums"
                  >
                    {formatUsd(estimate.effectiveMonthly)}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="text-sm text-muted-foreground">/ month</span>
            </div>

            <p className="mt-1.5 text-xs text-muted-foreground tabular-nums">
              {formatUsd(estimate.effectivePerSeat)} effective per seat ·{" "}
              {isAnnual
                ? `${formatUsd(estimate.annualTotal)} billed annually`
                : "Cancel or change anytime"}
            </p>

            <div className="my-6 border-t border-border" />

            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">
                  Base seats ({seats} × {formatUsd(baseSeatMonthlyRate)})
                </dt>
                <dd className="font-medium text-foreground tabular-nums">
                  {formatUsd(estimate.rawSeatsMonthly)}
                </dd>
              </div>

              {estimate.volumeDiscountMonthly > 0 ? (
                <div className="flex items-center justify-between gap-4 text-brand">
                  <dt>
                    Volume discount ({Math.round(estimate.volumeDiscountRate * 100)}%)
                  </dt>
                  <dd className="font-medium tabular-nums">
                    -{formatUsd(estimate.volumeDiscountMonthly)}
                  </dd>
                </div>
              ) : null}

              {estimate.activeAddons.map((addon) => (
                <div key={addon.id} className="flex items-center justify-between gap-4">
                  <dt className="text-muted-foreground">{addon.name}</dt>
                  <dd className="font-medium text-foreground tabular-nums">
                    +{formatUsd(addon.lineMonthly)}
                  </dd>
                </div>
              ))}

              {isAnnual ? (
                <div className="flex items-center justify-between gap-4 border-t border-border pt-3 text-brand">
                  <dt>
                    Annual commitment savings ({Math.round(annualDiscountRate * 100)}%)
                  </dt>
                  <dd className="font-medium tabular-nums">
                    -{formatUsd(estimate.annualSavingsMonthly)}/mo
                  </dd>
                </div>
              ) : null}
            </dl>

            <div className="mt-7 flex flex-col gap-3">
              <a
                href={ctaHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={secondaryHref}
                className="inline-flex w-full items-center justify-center rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {secondaryLabel}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default PricingPackageBuilder;
