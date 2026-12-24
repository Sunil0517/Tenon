"use client";

import { useMemo, useRef } from "react";
import {
  type MotionValue,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

export interface ContentFocusStatementProps {
  eyebrow?: string;
  statement?: string;
  attribution?: string;
  className?: string;
}

function ManifestoWord({
  word,
  progress,
  range,
  prefersReduced,
}: {
  word: string;
  progress: MotionValue<number>;
  range: readonly [number, number];
  prefersReduced: boolean;
}) {
  const opacity = useTransform(progress, [range[0], range[1]], [0.22, 1]);

  return (
    <motion.span
      style={prefersReduced ? { opacity: 1 } : { opacity }}
      className="inline-block mr-[0.26em] last:mr-0 text-foreground will-change-[opacity]"
    >
      {word}
    </motion.span>
  );
}

export function ContentFocusStatement({
  eyebrow = "Manifesto",
  statement = "Software earns trust when every decision feels intentional. Strip away the noise, honor the reader’s attention, and let speed and clarity carry the message.",
  attribution = "Principles for calm interfaces · Edition 04",
  className = "",
}: ContentFocusStatementProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.4"],
  });

  const barScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const words = useMemo(
    () => statement.trim().split(/\s+/).filter(Boolean),
    [statement]
  );

  return (
    <section
      ref={containerRef}
      className={`w-full bg-background py-24 text-foreground sm:py-32 ${className}`}
      aria-label={eyebrow}
    >
      <div className="mx-auto max-w-4xl px-6 text-center sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand">
          {eyebrow}
        </p>

        <h2 className="mt-8 text-balance text-3xl font-semibold leading-[1.22] tracking-tight sm:text-4xl lg:text-[3.1rem] lg:leading-[1.16]">
          {words.map((word, idx) => {
            const start = idx / Math.max(words.length, 1);
            const end = Math.min(1, start + 1 / Math.max(words.length, 1) + 0.08);
            return (
              <ManifestoWord
                key={`${word}-${idx}`}
                word={word}
                progress={scrollYProgress}
                range={[start * 0.9, end * 0.95] as const}
                prefersReduced={prefersReduced}
              />
            );
          })}
        </h2>

        <div className="mx-auto mt-12 h-px max-w-xs overflow-hidden bg-border">
          <motion.div
            style={
              prefersReduced
                ? { scaleX: 1 }
                : { scaleX: barScaleX, transformOrigin: "left center" }
            }
            className="h-full w-full bg-brand"
            aria-hidden="true"
          />
        </div>

        {attribution && (
          <p className="mt-5 font-mono text-xs text-muted-foreground">
            {attribution}
          </p>
        )}
      </div>
    </section>
  );
}

export default ContentFocusStatement;
