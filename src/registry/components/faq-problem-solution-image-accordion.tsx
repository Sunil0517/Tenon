"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export interface SplitVisualFaqItem {
  id: string;
  problemLabel: string;
  question: string;
  answer: string;
  imageSrc: string;
  imageAlt: string;
  caption: string;
}

export interface FaqProblemSolutionImageAccordionProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  items?: SplitVisualFaqItem[];
  defaultActiveId?: string;
  className?: string;
}

const DEFAULT_ITEMS: SplitVisualFaqItem[] = [
  {
    id: "visibility",
    problemLabel: "Challenge 01",
    question: "How do we spot bottlenecks across dozens of deployments?",
    answer:
      "Every release feeds latency percentiles, error budgets, and conversion deltas into one unified overview so regressions stand out immediately instead of hiding in scattered dashboards.",
    imageSrc: "/media/features/analytics-dashboard.svg",
    imageAlt: "Unified analytics dashboard displaying deployment KPIs and trend charts",
    caption: "Live release telemetry correlated with product metrics",
  },
  {
    id: "handoffs",
    problemLabel: "Challenge 02",
    question: "Can non-engineers maintain multi-step automation flows?",
    answer:
      "Visual workflow canvases represent triggers, branches, and retries as readable nodes while still exporting version-controlled JSON diffs for engineering review.",
    imageSrc: "/media/features/workflow-canvas.svg",
    imageAlt: "Node-based automation canvas connecting triggers and delivery steps",
    caption: "Visual workflow graphs backed by clean git diffs",
  },
  {
    id: "consistency",
    problemLabel: "Challenge 03",
    question: "How do light and dark themes stay aligned across teams?",
    answer:
      "Centralized semantic design tokens lock typography ramps, surface contrast, and border weights together so new pages inherit polished light and dark parity out of the box.",
    imageSrc: "/media/features/design-tokens.svg",
    imageAlt: "Structured design token swatches and typography pairing specimen",
    caption: "Single-source CSS token matrix across every surface",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function FaqProblemSolutionImageAccordion({
  eyebrow = "How it solves it",
  heading = "Questions paired with real product views",
  description = "Select any challenge on the left to inspect the exact workflow surface designed to resolve it.",
  items = DEFAULT_ITEMS,
  defaultActiveId = "visibility",
  className = "",
}: FaqProblemSolutionImageAccordionProps) {
  const [activeId, setActiveId] = useState<string>(defaultActiveId);
  const prefersReduced = useReducedMotion() ?? false;
  const activeItem = items.find((i) => i.id === activeId) ?? items[0];

  return (
    <section
      className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}
      aria-labelledby="faq-split-visual-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand">
            {eyebrow}
          </p>
          <h2
            id="faq-split-visual-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="divide-y divide-border rounded-2xl border border-border bg-card lg:col-span-5">
            {items.map((item) => {
              const isOpen = item.id === activeItem?.id;
              const panelId = `faq-vis-panel-${item.id}`;
              const triggerId = `faq-vis-trigger-${item.id}`;
              return (
                <div key={item.id} className="px-5 py-1 sm:px-6">
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setActiveId(item.id)}
                      className="flex w-full items-start justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md cursor-pointer"
                    >
                      <div>
                        <span
                          className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
                            isOpen ? "text-brand" : "text-muted-foreground"
                          }`}
                        >
                          {item.problemLabel}
                        </span>
                        <span className="mt-1 block text-base font-medium text-foreground">
                          {item.question}
                        </span>
                      </div>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={prefersReduced ? { duration: 0.01 } : { duration: 0.2 }}
                        className="mt-1 shrink-0 text-muted-foreground"
                      >
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </motion.span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={prefersReduced ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                        exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={prefersReduced ? { duration: 0.01 } : { duration: 0.24, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm leading-relaxed text-muted-foreground">
                          {item.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-muted">
                <AnimatePresence mode="wait">
                  {activeItem ? (
                    <motion.img
                      key={activeItem.id}
                      src={activeItem.imageSrc}
                      alt={activeItem.imageAlt}
                      loading="lazy"
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.985 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 1.01 }}
                      transition={prefersReduced ? { duration: 0.01 } : { duration: 0.28, ease: EASE_OUT }}
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </AnimatePresence>
              </div>
              {activeItem ? (
                <div className="flex items-center justify-between border-t border-border px-5 py-3.5 text-xs text-muted-foreground">
                  <span className="font-mono uppercase tracking-[0.12em] text-brand">
                    {activeItem.problemLabel}
                  </span>
                  <span>{activeItem.caption}</span>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FaqProblemSolutionImageAccordion;
