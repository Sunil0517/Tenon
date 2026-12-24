"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  GitBranch,
  Pause,
  Play,
  Send,
  Sparkles,
  Webhook,
  Workflow,
} from "lucide-react";

export interface AutomationStepItem {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  payload: string;
  icon: "webhook" | "sparkles" | "branch" | "send";
}

export interface HeroAutomationShowcaseProps {
  badge?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  workflowLabel?: string;
  canvasPreviewSrc?: string;
  canvasPreviewAlt?: string;
  steps?: AutomationStepItem[];
  intervalMs?: number;
}

const DEFAULT_STEPS: AutomationStepItem[] = [
  {
    id: "ingest",
    title: "Inbound invoice received",
    subtitle: "webhook.finance.capture",
    duration: "18ms",
    payload: "{ vendor: \"Kova Labs\", amount: 4200, currency: \"USD\" }",
    icon: "webhook",
  },
  {
    id: "enrich",
    title: "Extract & classify line items",
    subtitle: "model.extract.v3",
    duration: "142ms",
    payload: "{ gl_code: \"6140-CLOUD\", confidence: 0.994 }",
    icon: "sparkles",
  },
  {
    id: "route",
    title: "Policy approval branch",
    subtitle: "rule.threshold > 2500",
    duration: "9ms",
    payload: "{ approver: \"vp-finance\", sla_hours: 4 }",
    icon: "branch",
  },
  {
    id: "dispatch",
    title: "Sync ledger & notify owner",
    subtitle: "action.erp.commit",
    duration: "64ms",
    payload: "{ status: \"queued\", journal_id: \"JRN-20491\" }",
    icon: "send",
  },
];

function StepIcon({ icon }: { icon: AutomationStepItem["icon"] }) {
  switch (icon) {
    case "webhook":
      return <Webhook className="h-4 w-4" aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className="h-4 w-4" aria-hidden="true" />;
    case "branch":
      return <GitBranch className="h-4 w-4" aria-hidden="true" />;
    case "send":
      return <Send className="h-4 w-4" aria-hidden="true" />;
  }
}

export function HeroAutomationShowcase({
  badge = "Relaykit Automation",
  headline = "Turn fragile ops scripts into observable workflows.",
  description = "Compose branching triggers, human approvals, and verified retries inside a deterministic execution graph that teams can inspect step by step.",
  primaryCtaLabel = "Start building free",
  primaryCtaHref = "#start",
  secondaryCtaLabel = "Inspect live trace",
  secondaryCtaHref = "#trace",
  workflowLabel = "ap-invoice-triage.flow",
  canvasPreviewSrc = "/media/features/workflow-canvas.svg",
  canvasPreviewAlt = "Relaykit visual node workflow canvas diagram",
  steps = DEFAULT_STEPS,
  intervalMs = 2600,
}: HeroAutomationShowcaseProps) {
  const safeSteps = steps.length > 0 ? steps : DEFAULT_STEPS;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || paused || safeSteps.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeSteps.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [intervalMs, paused, prefersReducedMotion, safeSteps.length]);

  const activeStep = safeSteps[activeIndex % safeSteps.length];

  return (
    <section className="relative w-full overflow-hidden bg-background text-foreground">
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--brand)_12%,transparent),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 sm:px-10 sm:py-24 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
            <Workflow className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            <span>{badge}</span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.5rem]">
            {headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={primaryCtaHref}
              className="group inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {primaryCtaLabel}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={secondaryCtaHref}
              className="inline-flex items-center rounded-lg border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              {secondaryCtaLabel}
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-6 border-t border-border pt-6 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-brand" aria-hidden="true" />
              <span>Deterministic replay</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-brand" aria-hidden="true" />
              <span>Zero dropped webhooks</span>
            </div>
          </div>
        </div>

        {/* Right Live Workflow Card */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-[0_28px_80px_-34px_rgba(15,17,21,0.28)] dark:shadow-[0_28px_80px_-34px_rgba(0,0,0,0.85)]">
            {/* Chrome Header */}
            <div className="flex items-center justify-between border-b border-border bg-muted/60 px-5 py-3">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
                <span className="font-mono text-xs text-foreground">{workflowLabel}</span>
              </div>
              <button
                type="button"
                onClick={() => setPaused((prev) => !prev)}
                aria-label={paused ? "Resume workflow simulation" : "Pause workflow simulation"}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[10px] font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {paused ? (
                  <>
                    <Play className="h-3 w-3" aria-hidden="true" />
                    Resume
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3" aria-hidden="true" />
                    Live
                  </>
                )}
              </button>
            </div>

            {/* Subtle Workflow Blueprint Strip */}
            <div className="relative h-24 w-full overflow-hidden border-b border-border bg-muted/30">
              <img
                src={canvasPreviewSrc}
                alt={canvasPreviewAlt}
                className="h-full w-full object-cover opacity-80"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Step Nodes */}
            <div className="space-y-2.5 p-5">
              {safeSteps.map((step, idx) => {
                const isActive = idx === activeIndex % safeSteps.length;
                const isComplete = idx < activeIndex % safeSteps.length;

                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative flex w-full items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-colors ${
                      isActive
                        ? "border-brand/60 bg-accent"
                        : "border-border bg-background/60 hover:bg-muted/60"
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isActive
                          ? "bg-brand text-brand-foreground"
                          : isComplete
                            ? "bg-brand/15 text-brand"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <StepIcon icon={step.icon} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">{step.title}</p>
                      <p className="truncate font-mono text-[11px] text-muted-foreground">
                        {step.subtitle}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[11px] ${
                        isActive
                          ? "bg-brand/15 text-brand"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {step.duration}
                    </span>

                    {isActive && !prefersReducedMotion && (
                      <motion.span
                        layoutId="automation-active-bar"
                        className="absolute inset-y-2 left-0 w-1 rounded-full bg-brand"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Payload Drawer */}
            <div className="border-t border-border bg-muted/40 px-5 py-3.5">
              <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                <span>Step payload</span>
                <span className="font-mono text-brand">200 OK</span>
              </div>
              <div className="mt-1.5 min-h-[1.75rem] overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.code
                    key={activeStep.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="block truncate font-mono text-xs text-foreground"
                  >
                    {activeStep.payload}
                  </motion.code>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroAutomationShowcase;
