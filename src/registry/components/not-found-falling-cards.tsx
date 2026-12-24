"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Home, RotateCcw } from "lucide-react";

export interface NotFoundFallingCardsProps {
  heading?: string;
  description?: string;
  homeHref?: string;
}

const CARD_TOKENS = [
  { label: "404", rotate: -14, x: -135, y: 18, accent: "bg-brand text-brand-foreground" },
  { label: "MISSING", rotate: 9, x: -42, y: 34, accent: "bg-card text-card-foreground" },
  { label: "NO ROUTE", rotate: -6, x: 56, y: 12, accent: "bg-card text-card-foreground" },
  { label: "NULL", rotate: 16, x: 142, y: 30, accent: "bg-primary text-primary-foreground" },
];

export function NotFoundFallingCards({
  heading = "That page slipped off the stack",
  description = "Click Scatter to toss the cards around, or return straight to the main experience.",
  homeHref = "/",
}: NotFoundFallingCardsProps) {
  const prefersReduced = useReducedMotion();
  const [dropSeed, setDropSeed] = useState(0);

  return (
    <section className="flex min-h-[540px] w-full flex-col items-center justify-center overflow-hidden bg-background px-6 py-16 text-foreground">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        <div className="relative mb-10 flex h-44 w-full items-end justify-center">
          {CARD_TOKENS.map((card, idx) => (
            <motion.div
              key={`${card.label}-${dropSeed}`}
              initial={prefersReduced ? false : { y: -120 - idx * 24, opacity: 0, rotate: 0 }}
              animate={{
                y: card.y,
                x: card.x,
                opacity: 1,
                rotate: card.rotate + (dropSeed % 2 === 1 ? (idx % 2 === 0 ? -8 : 8) : 0),
              }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : {
                      type: "spring",
                      stiffness: 180,
                      damping: 16,
                      delay: idx * 0.08,
                    }
              }
              className={`absolute flex h-24 w-28 cursor-grab items-center justify-center rounded-2xl border border-border font-mono text-sm font-bold shadow-md select-none active:cursor-grabbing sm:h-28 sm:w-32 sm:text-base ${card.accent}`}
              drag={!prefersReduced}
              dragConstraints={{ top: -80, bottom: 40, left: -120, right: 120 }}
            >
              {card.label}
            </motion.div>
          ))}
        </div>

        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {heading}
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={homeHref}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Back to home
          </a>
          <button
            type="button"
            onClick={() => setDropSeed((prev) => prev + 1)}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Drop again
          </button>
        </div>
      </div>
    </section>
  );
}

export default NotFoundFallingCards;
