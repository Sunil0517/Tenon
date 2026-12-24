"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bell, CheckCircle2, Clock, Smartphone, Sparkles, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface PhoneUseCaseItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  metric: string;
  screenHeading: string;
  screenEyebrow: string;
  previewImage: string;
  previewAlt: string;
  highlights: string[];
  icon: LucideIcon;
}

export interface FeaturePhoneUseCasesProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  useCases?: PhoneUseCaseItem[];
  className?: string;
}

const DEFAULT_USE_CASES: PhoneUseCaseItem[] = [
  {
    id: "standup",
    title: "Daily Pulse",
    subtitle: "Morning digest in seconds",
    description:
      "Review velocity metrics, open blockers, and upcoming releases directly from your lock screen digest.",
    metric: "94% on target",
    screenEyebrow: "TODAY · 09:00",
    screenHeading: "Sprint Velocity",
    previewImage: "/media/features/mobile-app-shell.svg",
    previewAlt: "Dual mobile app shell showing sprint velocity and deployment metrics",
    highlights: ["Design review · 09:30", "API migration · Live", "Release notes · 14:15"],
    icon: Clock,
  },
  {
    id: "approvals",
    title: "Instant Approvals",
    subtitle: "Sign off from anywhere",
    description:
      "Inspect release diffs, verify reviewer checks, and promote staging builds safely with one biometric tap.",
    metric: "1-tap promote",
    screenEyebrow: "APPROVAL QUEUE",
    screenHeading: "Pending Releases",
    previewImage: "/media/features/feature-07.webp",
    previewAlt: "Clean mobile workflow environment prepared for quick release review",
    highlights: ["v2.4.0 · All checks green", "iOS build #418 · Ready", "Edge cache · Synced"],
    icon: CheckCircle2,
  },
  {
    id: "alerts",
    title: "Smart Alerts",
    subtitle: "Zero noisy pings",
    description:
      "Receive contextual notifications grouped by incident severity with one-tap escalation to on-call channels.",
    metric: "< 15s triage",
    screenEyebrow: "LIVE MONITOR",
    screenHeading: "Active Signals",
    previewImage: "/media/features/feature-08.webp",
    previewAlt: "Modern workspace setup representing focused real-time monitoring",
    highlights: ["p95 latency · 42 ms", "Error budget · 99.98%", "Regions · 7 healthy"],
    icon: Bell,
  },
  {
    id: "growth",
    title: "Revenue Snapshot",
    subtitle: "Boardroom numbers live",
    description:
      "Track net upgrades, trial conversions, and enterprise renewals cleanly formatted for small screens.",
    metric: "+18.4% MoM",
    screenEyebrow: "REVENUE · 30D",
    screenHeading: "Net Expansion",
    previewImage: "/media/features/feature-09.webp",
    previewAlt: "Minimal business analytics scene displaying steady team momentum",
    highlights: ["Net MRR · $142.8k", "Active teams · 4,912", "Conversion · 6.42%"],
    icon: TrendingUp,
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function FeaturePhoneUseCases({
  eyebrow = "Mobile Companion",
  heading = "Stay in command away from your desk",
  subheading = "Select any workflow card beside the phone to preview how the native companion surfaces what matters most.",
  useCases = DEFAULT_USE_CASES,
  className = "",
}: FeaturePhoneUseCasesProps) {
  const prefersReducedMotion = useReducedMotion();
  const safeCases = useCases.length >= 4 ? useCases.slice(0, 4) : DEFAULT_USE_CASES;
  const [activeId, setActiveId] = React.useState<string>(safeCases[0]?.id ?? "standup");

  const activeCase = safeCases.find((item) => item.id === activeId) ?? safeCases[0];
  const ActiveIcon = activeCase.icon;
  const leftCases = safeCases.slice(0, 2);
  const rightCases = safeCases.slice(2, 4);

  const renderCard = (item: PhoneUseCaseItem) => {
    const Icon = item.icon;
    const isActive = item.id === activeId;
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => setActiveId(item.id)}
        aria-pressed={isActive}
        className={`group w-full rounded-2xl border p-6 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
          isActive
            ? "border-brand bg-card shadow-sm"
            : "border-border bg-card/70 hover:border-foreground/25 hover:bg-card"
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
              isActive
                ? "border-brand/30 bg-accent text-brand"
                : "border-border bg-secondary text-muted-foreground group-hover:text-foreground"
            }`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <span
            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
              isActive
                ? "bg-accent text-brand"
                : "bg-secondary text-muted-foreground"
            }`}
          >
            {item.metric}
          </span>
        </div>

        <h3 className="mt-4 text-base font-semibold tracking-tight text-foreground">
          {item.title}
        </h3>
        <p className="mt-0.5 text-xs font-medium text-muted-foreground">
          {item.subtitle}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {item.description}
        </p>
      </button>
    );
  };

  return (
    <section
      className={`w-full bg-background py-20 text-foreground md:py-28 ${className}`.trim()}
      aria-label={heading}
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-brand uppercase">
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{eyebrow}</span>
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {subheading}
          </p>
        </div>

        {/* 3-Column Flanking Showcase */}
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left Use-Case Pair */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            {leftCases.map(renderCard)}
          </div>

          {/* Centered Phone Frame */}
          <div className="flex justify-center lg:col-span-4">
            <div className="relative w-full max-w-[296px] rounded-[42px] border-[8px] border-primary bg-primary p-1.5 shadow-xl">
              {/* Speaker Notch / Island */}
              <div
                className="pointer-events-none absolute top-3.5 left-1/2 z-20 h-4.5 w-20 -translate-x-1/2 rounded-full bg-primary"
                aria-hidden="true"
              />

              {/* Inner Screen */}
              <div className="relative flex min-h-[500px] flex-col overflow-hidden rounded-[32px] bg-card pt-10 pb-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCase.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.25, ease: EASE_OUT }
                    }
                    className="flex flex-1 flex-col px-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="font-mono text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                          {activeCase.screenEyebrow}
                        </p>
                        <h3 className="mt-0.5 text-lg font-semibold tracking-tight text-foreground">
                          {activeCase.screenHeading}
                        </h3>
                      </div>
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-brand">
                        <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    {/* Preview Frame */}
                    <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-muted/40">
                      <img
                        src={activeCase.previewImage}
                        alt={activeCase.previewAlt}
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>

                    {/* Live Metric Banner */}
                    <div className="mt-4 flex items-center justify-between rounded-xl bg-brand px-3.5 py-2.5 text-brand-foreground">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live snapshot</span>
                      </span>
                      <span className="font-mono text-xs font-semibold tabular-nums">
                        {activeCase.metric}
                      </span>
                    </div>

                    {/* Compact Queue Rows */}
                    <ul className="mt-4 space-y-2">
                      {activeCase.highlights.map((row) => (
                        <li
                          key={row}
                          className="flex items-center gap-2.5 rounded-xl border border-border bg-background px-3 py-2.5 text-xs font-medium text-foreground"
                        >
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                            aria-hidden="true"
                          />
                          <span className="truncate">{row}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>

                {/* Home Indicator */}
                <div
                  className="mx-auto mt-auto pt-4"
                  aria-hidden="true"
                >
                  <div className="h-1 w-24 rounded-full bg-border" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Use-Case Pair */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            {rightCases.map(renderCard)}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturePhoneUseCases;
