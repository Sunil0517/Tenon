"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

export interface DisplayFaqItem {
  id: string;
  question: string;
  answer: string;
  tag?: string;
}

export interface FaqDisplayAccordionProps {
  eyebrow?: string;
  heading?: string;
  items?: DisplayFaqItem[];
  defaultOpenId?: string | null;
  className?: string;
}

const DEFAULT_ITEMS: DisplayFaqItem[] = [
  {
    id: "timeline",
    tag: "Schedule",
    question: "How quickly can our team integrate a new section?",
    answer:
      "Most teams drop in a hero, feature split, or pricing matrix in under ten minutes. Copy the single TSX file, confirm Tailwind v4 semantic tokens are defined, and pass your own content props.",
  },
  {
    id: "architecture",
    tag: "Architecture",
    question: "Will these components conflict with existing Shadcn primitives?",
    answer:
      "Not at all. They intentionally follow the same CSS variable naming conventions (background, foreground, card, muted, border) without importing any competing runtime library.",
  },
  {
    id: "ai-workflows",
    tag: "AI Prompts",
    question: "Can we adapt layouts with Cursor, Claude, or ChatGPT?",
    answer:
      "Every component ships with a structured Markdown specification detailing mood, grid geometry, motion behavior, and responsive rules so AI coding tools produce faithful adaptations instead of generic guesses.",
  },
  {
    id: "performance",
    tag: "Performance",
    question: "How do animated accordions affect Core Web Vitals?",
    answer:
      "Height and opacity transitions run cleanly with zero layout thrash across sibling sections, and static FAQ variants ship zero JavaScript when you want pure server-rendered HTML.",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function FaqDisplayAccordion({
  eyebrow = "Index",
  heading = "Frequently asked",
  items = DEFAULT_ITEMS,
  defaultOpenId = "timeline",
  className = "",
}: FaqDisplayAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <section
      className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}
      aria-labelledby="faq-display-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-3 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {eyebrow}
            </p>
            <h2
              id="faq-display-heading"
              className="mt-2 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl"
            >
              {heading}
            </h2>
          </div>
          <p className="font-mono text-xs tabular-nums text-muted-foreground">
            {String(items.length).padStart(2, "0")} entries
          </p>
        </div>

        <div className="divide-y divide-border border-b border-border">
          {items.map((item, idx) => {
            const isOpen = openId === item.id;
            const num = String(idx + 1).padStart(2, "0");
            const panelId = `faq-display-panel-${item.id}`;
            const triggerId = `faq-display-trigger-${item.id}`;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="group grid w-full grid-cols-[2.75rem_1fr_auto] items-center gap-4 py-7 text-left transition-colors hover:bg-muted/35 sm:grid-cols-[4.5rem_1fr_auto] sm:gap-6 sm:px-2 sm:py-8 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span
                      className={`font-mono text-sm tabular-nums transition-colors ${
                        isOpen ? "text-brand" : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    >
                      {num}
                    </span>
                    <span className="min-w-0">
                      {item.tag ? (
                        <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                          {item.tag}
                        </span>
                      ) : null}
                      <span className="block text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                        {item.question}
                      </span>
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? -90 : 0 }}
                      transition={prefersReduced ? { duration: 0.01 } : { duration: 0.22, ease: EASE_OUT }}
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? "border-brand bg-brand text-brand-foreground"
                          : "border-border text-muted-foreground group-hover:border-foreground group-hover:text-foreground"
                      }`}
                    >
                      <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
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
                      transition={prefersReduced ? { duration: 0.01 } : { duration: 0.28, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <p className="pb-8 pl-[3.75rem] pr-6 text-sm leading-relaxed text-muted-foreground sm:max-w-3xl sm:pl-[6.5rem] sm:text-base">
                        {item.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FaqDisplayAccordion;
