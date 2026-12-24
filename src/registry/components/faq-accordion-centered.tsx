"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqAccordionCenteredProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  items?: FaqItem[];
  defaultOpenId?: string | null;
  className?: string;
}

const DEFAULT_ITEMS: FaqItem[] = [
  {
    id: "license",
    question: "Can I use these components in commercial client projects?",
    answer:
      "Yes. Every component ships under the MIT License, so you can modify, bundle, and deploy them inside personal, agency, or enterprise software with no attribution requirement.",
  },
  {
    id: "tokens",
    question: "Do I need a custom theme package to match my brand?",
    answer:
      "No runtime theme package is needed. All colors resolve through standard Tailwind v4 semantic CSS variables inside your globals.css, so updating a single token adapts light and dark modes immediately.",
  },
  {
    id: "server-components",
    question: "Which components stay Server Component compatible?",
    answer:
      "Static grids, editorial blocks, and open lists omit the client directive completely so they ship zero client JavaScript in Next.js App Router. Interactive and animated sections opt in only where needed.",
  },
  {
    id: "motion",
    question: "How is reduced motion handled across animated blocks?",
    answer:
      "Every animated section checks prefers-reduced-motion via Framer Motion's useReducedMotion hook and collapses springs, slides, and reveals to crisp instant transitions when requested.",
  },
  {
    id: "assets",
    question: "Are the preview images safe to bundle inside my repo?",
    answer:
      "Yes. Every sample plate is stored locally with verified open-license attribution rather than hotlinked from external hosts, making swaps and offline builds effortless.",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function FaqAccordionCentered({
  eyebrow = "FAQ",
  heading = "Common questions, clear answers",
  description = "Everything you need to know before dropping these sections into a production Next.js or React app.",
  items = DEFAULT_ITEMS,
  defaultOpenId = "license",
  className = "",
}: FaqAccordionCenteredProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);
  const prefersReduced = useReducedMotion() ?? false;

  const toggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}
      aria-labelledby="faq-centered-heading"
    >
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand">
            {eyebrow}
          </p>
          <h2
            id="faq-centered-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>

        <div className="mt-12 divide-y divide-border rounded-2xl border border-border bg-card">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-centered-panel-${item.id}`;
            const triggerId = `faq-centered-trigger-${item.id}`;
            return (
              <div key={item.id} className="px-6 py-1 sm:px-7">
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(item.id)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-medium text-foreground transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card rounded-md cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={
                        prefersReduced
                          ? { duration: 0.01 }
                          : { duration: 0.2, ease: EASE_OUT }
                      }
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-muted-foreground"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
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
                      transition={
                        prefersReduced
                          ? { duration: 0.01 }
                          : { duration: 0.26, ease: EASE_OUT }
                      }
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-10 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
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

export default FaqAccordionCentered;
