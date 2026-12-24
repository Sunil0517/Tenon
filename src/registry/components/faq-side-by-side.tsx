"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";

export interface SideBySideFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqSideBySideProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  supportTitle?: string;
  supportDescription?: string;
  supportCtaLabel?: string;
  supportCtaHref?: string;
  items?: SideBySideFaqItem[];
  defaultOpenId?: string | null;
  className?: string;
}

const DEFAULT_ITEMS: SideBySideFaqItem[] = [
  {
    id: "setup",
    question: "What prerequisites do I need before copying a component?",
    answer:
      "A standard React 19 or Next.js project with Tailwind CSS v4 and the semantic CSS variables pasted once into globals.css. Interactive sections list any extra npm dependency such as framer-motion or lucide-react.",
  },
  {
    id: "customization",
    question: "How easy is it to restyle spacing, radius, and colors?",
    answer:
      "Every section uses semantic tokens rather than hardcoded hex colors. Adjust --brand, --radius, or surface variables globally and the entire component updates harmoniously across light and dark modes.",
  },
  {
    id: "prompts",
    question: "How do the companion AI prompts work?",
    answer:
      "Open the AI Prompt tab on any component page to customize target stack, palette mood, motion intensity, and brand context. Copy the resulting Markdown spec straight into Cursor, Claude, or ChatGPT.",
  },
  {
    id: "typescript",
    question: "Are all component props strictly typed?",
    answer:
      "Yes. Every component exports its prop interfaces alongside sensible default sample data so you can render it immediately or override any heading, list, or link with full autocomplete.",
  },
  {
    id: "contributing",
    question: "Can our team adapt these into an internal design system?",
    answer:
      "Absolutely. Copy the files straight into your workspace package, trim unused props, or combine sections into page templates under the permissive MIT License.",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function FaqSideBySide({
  eyebrow = "FAQ",
  heading = "Questions & answers",
  description = "Concise guidance on setup, theming, TypeScript contracts, and adapting sections for production teams.",
  supportTitle = "Need a specific layout?",
  supportDescription = "Reach our team or browse the full Prompt Studio to adapt any component to your stack.",
  supportCtaLabel = "Contact support",
  supportCtaHref = "#contact",
  items = DEFAULT_ITEMS,
  defaultOpenId = "setup",
  className = "",
}: FaqSideBySideProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <section
      className={`w-full overflow-x-clip bg-background py-20 text-foreground sm:py-28 ${className}`}
      aria-labelledby="faq-side-by-side-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand">
            {eyebrow}
          </p>
          <h2
            id="faq-side-by-side-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>

          <div className="mt-8 rounded-xl border border-border bg-card p-5">
            <h3 className="text-sm font-semibold text-foreground">{supportTitle}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              {supportDescription}
            </p>
            <a
              href={supportCtaHref}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-brand hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              {supportCtaLabel}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="divide-y divide-border border-t border-b border-border lg:col-span-8">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-sbs-panel-${item.id}`;
            const triggerId = `faq-sbs-trigger-${item.id}`;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left text-base font-medium text-foreground transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-card text-muted-foreground">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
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
                      transition={prefersReduced ? { duration: 0.01 } : { duration: 0.24, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-10 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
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

export default FaqSideBySide;
