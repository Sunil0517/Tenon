"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  RotateCcw,
  Sparkles,
} from "lucide-react";

export interface FinderOption {
  id: string;
  label: string;
  description: string;
}

export interface FinderStep {
  id: string;
  question: string;
  helper: string;
  options: FinderOption[];
}

export interface FinderRecommendation {
  id: string;
  badge: string;
  title: string;
  summary: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface ContentGuidedFinderProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  steps?: FinderStep[];
  className?: string;
}

const DEFAULT_STEPS: FinderStep[] = [
  {
    id: "goal",
    question: "What are you shipping first?",
    helper: "Choose the primary outcome that matters most over the next quarter.",
    options: [
      {
        id: "marketing",
        label: "Marketing site & editorial hub",
        description: "Fast landing pages, docs, and story-driven launches.",
      },
      {
        id: "product",
        label: "Interactive web application",
        description: "Dashboards, collaborative workflows, and rich stateful UI.",
      },
      {
        id: "system",
        label: "Multi-brand design system",
        description: "Shared components, strict tokens, and theme parity.",
      },
    ],
  },
  {
    id: "team",
    question: "How large is your product team?",
    helper: "We tailor tooling and governance overhead to match team velocity.",
    options: [
      {
        id: "solo",
        label: "Solo builder or founder",
        description: "Zero boilerplate, quick copy-paste assembly.",
      },
      {
        id: "growth",
        label: "2 to 15 contributors",
        description: "Shared conventions with fast pull-request review.",
      },
      {
        id: "enterprise",
        label: "16+ across multiple squads",
        description: "Versioned packages, audits, and multi-theme controls.",
      },
    ],
  },
  {
    id: "deploy",
    question: "Which workflow fits your stack?",
    helper: "Pick how you want updates and customization handled day to day.",
    options: [
      {
        id: "server",
        label: "Server-first & minimal JS",
        description: "Static markup, instant load times, selective islands.",
      },
      {
        id: "animated",
        label: "Motion-rich storytelling",
        description: "Framer Motion choreography and interactive tabs.",
      },
      {
        id: "flexible",
        label: "Hybrid mix of both",
        description: "Static docs paired with expressive showcase sections.",
      },
    ],
  },
];

function buildRecommendation(
  answers: Record<string, string>
): FinderRecommendation {
  const goal = answers.goal ?? "product";
  const team = answers.team ?? "growth";
  const deploy = answers.deploy ?? "flexible";

  if (goal === "system" || team === "enterprise") {
    return {
      id: "rec-platform",
      badge: "98% fit · Platform Edition",
      title: "Token-Driven System Workspace",
      summary:
        "Built for squads coordinating multiple apps, strict dark-mode contrast checks, and versioned component governance.",
      highlights: [
        "Semantic CSS variable layer ready for multi-brand theming.",
        "Automated TypeScript & accessibility validation checklist.",
        deploy === "server"
          ? "Zero-runtime static primitives for documentation portals."
          : "Shared Framer Motion curves honoring reduced-motion parity.",
      ],
      ctaLabel: "Explore Platform Setup",
      ctaHref: "#platform-setup",
    };
  }

  if (goal === "marketing" || deploy === "server") {
    return {
      id: "rec-editorial",
      badge: "95% fit · Editorial Starter",
      title: "Fast Narrative & Launch Kit",
      summary:
        "Ideal for marketing sites and content hubs that prioritize instant page loads, crisp typography, and focused conversion flows.",
      highlights: [
        "Server-first section templates with minimal client overhead.",
        "Clean 12-column editorial splits, TOC layouts, and FAQ rails.",
        "Pre-tuned SEO heading hierarchy and responsive image frames.",
      ],
      ctaLabel: "Start with Editorial Kit",
      ctaHref: "#editorial-kit",
    };
  }

  return {
    id: "rec-studio",
    badge: "96% fit · Studio Flow",
    title: "Interactive Product Blueprint",
    summary:
      "A balanced setup combining tactile Framer Motion sections, client-side filtering, and clean TypeScript state patterns.",
    highlights: [
      "Ready-to-paste tabs, filters, and step-by-step guided flows.",
      "Light and dark semantic tokens aligned out of the box.",
      team === "solo"
        ? "Zero external dependencies beyond React, Motion, and Lucide."
        : "Predictable props interfaces designed for easy team handoff.",
    ],
    ctaLabel: "Launch Studio Blueprint",
    ctaHref: "#studio-blueprint",
  };
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function ContentGuidedFinder({
  eyebrow = "Guided Finder",
  heading = "Find the right starting setup in three quick steps",
  subtitle = "Answer three brief questions to get a tailored workflow recommendation with zero sign-up required.",
  steps = DEFAULT_STEPS,
  className = "",
}: ContentGuidedFinderProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState<boolean>(false);

  const currentStep = steps[stepIndex];
  const totalSteps = steps.length;
  const progressPercent = showResult
    ? 100
    : Math.round(((stepIndex + 1) / Math.max(totalSteps, 1)) * 100);

  const selectedForCurrent = currentStep ? answers[currentStep.id] : undefined;

  const recommendation = useMemo(
    () => buildRecommendation(answers),
    [answers]
  );

  const handleSelect = (stepId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [stepId]: optionId }));
  };

  const handleNext = () => {
    if (!selectedForCurrent) return;
    if (stepIndex < totalSteps - 1) {
      setStepIndex((i) => i + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleBack = () => {
    if (showResult) {
      setShowResult(false);
    } else if (stepIndex > 0) {
      setStepIndex((i) => i - 1);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setStepIndex(0);
    setShowResult(false);
  };

  return (
    <section
      className={`w-full bg-background py-20 text-foreground sm:py-24 ${className}`}
      aria-labelledby="guided-finder-heading"
    >
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">
            {eyebrow}
          </p>
          <h2
            id="guided-finder-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {subtitle}
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
          <div className="border-b border-border px-6 py-4 sm:px-8">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono uppercase tracking-[0.14em] text-muted-foreground">
                {showResult
                  ? "Recommendation Ready"
                  : `Step 0${stepIndex + 1} of 0${totalSteps}`}
              </span>
              <span className="font-mono tabular-nums text-foreground">
                {progressPercent}%
              </span>
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <motion.div
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: prefersReduced ? 0 : 0.35, ease: EASE_OUT }}
                className="h-full rounded-full bg-brand"
              />
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {!showResult && currentStep ? (
                <motion.div
                  key={currentStep.id}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -18 }}
                  transition={{ duration: prefersReduced ? 0 : 0.26, ease: EASE_OUT }}
                >
                  <h3 className="text-xl font-semibold tracking-tight text-card-foreground sm:text-2xl">
                    {currentStep.question}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {currentStep.helper}
                  </p>

                  <div
                    role="radiogroup"
                    aria-label={currentStep.question}
                    className="mt-6 space-y-3"
                  >
                    {currentStep.options.map((option) => {
                      const isSelected = selectedForCurrent === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => handleSelect(currentStep.id, option.id)}
                          className={`flex w-full items-start justify-between gap-4 rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            isSelected
                              ? "border-brand bg-brand/5"
                              : "border-border bg-background hover:border-foreground/30"
                          }`}
                        >
                          <div>
                            <p className="text-sm font-semibold text-foreground sm:text-base">
                              {option.label}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                              {option.description}
                            </p>
                          </div>
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              isSelected
                                ? "border-brand bg-brand text-brand-foreground"
                                : "border-border bg-card"
                            }`}
                            aria-hidden="true"
                          >
                            {isSelected && <Check className="h-3 w-3" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
                    <button
                      type="button"
                      onClick={handleBack}
                      disabled={stepIndex === 0}
                      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      Back
                    </button>

                    <button
                      type="button"
                      onClick={handleNext}
                      disabled={!selectedForCurrent}
                      className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {stepIndex === totalSteps - 1 ? "See Recommendation" : "Continue"}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
                  transition={{ duration: prefersReduced ? 0 : 0.3, ease: EASE_OUT }}
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 font-mono text-xs font-medium text-brand">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    {recommendation.badge}
                  </span>

                  <h3 className="mt-4 text-2xl font-semibold tracking-tight text-card-foreground sm:text-3xl">
                    {recommendation.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {recommendation.summary}
                  </p>

                  <ul className="mt-6 space-y-3 rounded-xl border border-border bg-background/70 p-5">
                    {recommendation.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-foreground/90"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handleBack}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        Adjust answers
                      </button>
                      <button
                        type="button"
                        onClick={handleRestart}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        Restart
                      </button>
                    </div>

                    <a
                      href={recommendation.ctaHref}
                      className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {recommendation.ctaLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContentGuidedFinder;
