"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";

export interface InkFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqInkFillProps {
  eyebrow?: string;
  heading?: string;
  items?: InkFaqItem[];
  defaultOpenId?: string | null;
  className?: string;
}

const DEFAULT_ITEMS: InkFaqItem[] = [
  {
    id: "custom-styles",
    question: "How does dark mode inversion stay readable on hover?",
    answer:
      "Rows transition to semantic bg-primary and text-primary-foreground tokens, so light mode shifts cleanly to deep charcoal ink with pale text while dark mode inverts gracefully to crisp alabaster with dark text.",
  },
  {
    id: "dependencies",
    question: "Can I strip out Framer Motion if I prefer pure CSS?",
    answer:
      "Yes. Replace the motion wrappers with standard grid-template-rows transitions or a native HTML details/summary element while keeping the exact spacing and ink-fill hover tokens.",
  },
  {
    id: "accessibility",
    question: "Is keyboard focus clearly visible on inverted rows?",
    answer:
      "Each trigger button applies explicit focus-visible ring styling tuned to your --ring token so keyboard navigation stands out clearly against both resting and inverted backgrounds.",
  },
  {
    id: "updates",
    question: "Are the FAQ items easy to drive from a CMS or MDX file?",
    answer:
      "Yes. Simply pass an array of { id, question, answer } objects into the items prop from any Server Component, Markdown frontmatter, or headless CMS query.",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function FaqInkFill({
  eyebrow = "Support",
  heading = "Direct answers, zero guesswork",
  items = DEFAULT_ITEMS,
  defaultOpenId = "custom-styles",
  className = "",
}: FaqInkFillProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <section
      className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}
      aria-labelledby="faq-ink-heading"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand">
            {eyebrow}
          </p>
          <h2
            id="faq-ink-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {heading}
          </h2>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-border divide-y divide-border">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const isFilled = isOpen || hoveredId === item.id;
            const panelId = `faq-ink-panel-${item.id}`;
            const triggerId = `faq-ink-trigger-${item.id}`;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId((cur) => (cur === item.id ? null : cur))}
                className={`transition-colors duration-200 ${
                  isFilled
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-card-foreground"
                }`}
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left text-base font-medium sm:px-8 sm:text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isFilled
                          ? "border-primary-foreground/30 text-primary-foreground"
                          : "border-border text-muted-foreground"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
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
                      transition={prefersReduced ? { duration: 0.01 } : { duration: 0.25, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-3xl px-6 pb-6 text-sm leading-relaxed opacity-85 sm:px-8 sm:text-[15px]">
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

export default FaqInkFill;
