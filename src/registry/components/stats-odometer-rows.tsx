"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export interface OdometerRowItem {
  id: string;
  index: string;
  label: string;
  description: string;
  value: string;
  delta?: string;
}

export interface StatsOdometerRowsProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  rows?: OdometerRowItem[];
  className?: string;
}

const DEFAULT_ROWS: OdometerRowItem[] = [
  {
    id: "arr",
    index: "01",
    label: "Annual recurring revenue",
    description: "Net contracted ARR across self-serve and enterprise workspaces.",
    value: "$24.8M",
    delta: "+64% YoY",
  },
  {
    id: "requests",
    index: "02",
    label: "API calls served monthly",
    description: "Authenticated edge requests routed across 38 global PoPs.",
    value: "842,000,000",
    delta: "+41% QoQ",
  },
  {
    id: "uptime",
    index: "03",
    label: "Control plane availability",
    description: "Rolling 12-month uptime excluding zero-downtime migrations.",
    value: "99.98%",
    delta: "SLA met",
  },
  {
    id: "latency",
    index: "04",
    label: "Global median latency",
    description: "End-to-end p50 response duration measured at the edge.",
    value: "14.2ms",
    delta: "-29% YoY",
  },
  {
    id: "teams",
    index: "05",
    label: "Active engineering teams",
    description: "Verified organizations deploying to production every week.",
    value: "6,420+",
    delta: "+18% MoM",
  },
];

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

interface OdometerDigitProps {
  digit: number;
  delay: number;
  inView: boolean;
  prefersReducedMotion: boolean | null;
}

function OdometerDigit({ digit, delay, inView, prefersReducedMotion }: OdometerDigitProps) {
  return (
    <span
      className="relative inline-flex h-[1.15em] overflow-hidden align-bottom tabular-nums"
      aria-hidden="true"
    >
      <motion.span
        initial={prefersReducedMotion ? false : { y: "0%" }}
        animate={
          inView || prefersReducedMotion
            ? { y: `-${digit * 10}%` }
            : { y: "0%" }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : {
                duration: 0.9,
                delay,
                ease: [0.22, 1, 0.36, 1],
              }
        }
        className="flex flex-col will-change-transform"
      >
        {DIGITS.map((d) => (
          <span
            key={d}
            className="flex h-[1.15em] shrink-0 items-center justify-center leading-[1.15em]"
          >
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

interface OdometerValueProps {
  value: string;
  rowIndex: number;
  inView: boolean;
  prefersReducedMotion: boolean | null;
}

function OdometerValue({ value, rowIndex, inView, prefersReducedMotion }: OdometerValueProps) {
  const chars = value.split("");
  let digitCount = 0;

  return (
    <span
      aria-label={value}
      className="inline-flex items-baseline font-semibold leading-[1.15em] tracking-[-0.03em] text-foreground tabular-nums"
    >
      {chars.map((char, idx) => {
        const isDigit = char >= "0" && char <= "9";
        if (!isDigit) {
          return (
            <span
              key={`c-${idx}`}
              aria-hidden="true"
              className="inline-flex h-[1.15em] items-center leading-[1.15em]"
            >
              {char}
            </span>
          );
        }
        const localDigitIndex = digitCount++;
        return (
          <OdometerDigit
            key={`d-${idx}`}
            digit={Number(char)}
            delay={Math.min(rowIndex * 0.08 + localDigitIndex * 0.045, 0.65)}
            inView={inView}
            prefersReducedMotion={prefersReducedMotion}
          />
        );
      })}
    </span>
  );
}

export function StatsOdometerRows({
  eyebrow = "Operating Ledger",
  title = "Live figures, aligned to the pixel",
  description = "Every milestone rolls into view on crisp hairline rows with tabular numerals for effortless scanning.",
  rows = DEFAULT_ROWS,
  className = "",
}: StatsOdometerRowsProps) {
  const prefersReducedMotion = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const inView = useInView(listRef, { once: true, amount: 0.2 });

  return (
    <section className={`w-full bg-background py-16 text-foreground sm:py-24 ${className}`.trim()}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-brand">
              {eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {title}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        <div
          ref={listRef}
          className="divide-y divide-border border-y border-border"
        >
          {rows.map((row, idx) => (
            <div
              key={row.id}
              className="group grid grid-cols-1 gap-4 px-2 py-6 transition-colors duration-200 hover:bg-muted/40 sm:px-4 md:grid-cols-12 md:items-center md:gap-6 md:py-7"
            >
              <div className="flex items-start gap-4 md:col-span-6">
                <span className="mt-1 font-mono text-xs text-muted-foreground transition-colors group-hover:text-brand tabular-nums">
                  {row.index}
                </span>
                <div>
                  <h3 className="text-base font-medium text-foreground sm:text-lg">
                    {row.label}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {row.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pl-8 md:col-span-6 md:justify-end md:pl-0">
                {row.delta && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-muted-foreground tabular-nums transition-colors group-hover:border-brand/30 group-hover:text-foreground">
                    <ArrowUpRight className="h-3 w-3 text-brand" aria-hidden="true" />
                    {row.delta}
                  </span>
                )}
                <div className="text-3xl sm:text-4xl lg:text-5xl">
                  <OdometerValue
                    value={row.value}
                    rowIndex={idx}
                    inView={inView}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsOdometerRows;
