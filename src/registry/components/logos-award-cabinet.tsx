"use client";

import { motion, useReducedMotion } from "framer-motion";

export interface AwardItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  rank: string;
}

export interface LogosAwardCabinetProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  awards?: AwardItem[];
  className?: string;
}

const DEFAULT_AWARDS: AwardItem[] = [
  {
    id: "interface-craft",
    title: "Interface Craft Selection",
    organization: "Nordic Digital Guild",
    year: "2026",
    rank: "Winner",
  },
  {
    id: "systems-honor",
    title: "Design Systems Honor",
    organization: "Typographic Review",
    year: "2026",
    rank: "Finalist",
  },
  {
    id: "dev-tool",
    title: "Independent Tooling Pick",
    organization: "Open Source Almanac",
    year: "2025",
    rank: "Top 10",
  },
  {
    id: "editorial-web",
    title: "Editorial Web Distinction",
    organization: "Clearview Jury",
    year: "2025",
    rank: "Gold",
  },
];

function LaurelCrest({ year }: { year: string }) {
  return (
    <div className="relative inline-flex h-16 w-28 items-center justify-center text-foreground/80 transition-colors duration-300 group-hover:text-foreground">
      <svg
        viewBox="0 0 112 64"
        fill="none"
        className="h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M36 52C24 46 18 33 21 20C22.5 13 26.5 8 31 5"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M28 47L21 44M24 38L16 36M22 29L14 28M23 20L16 17M27 12L22 7"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M29 45L32 39M25 36L29 31M24 27L28 22M26 18L31 15M30 11L35 9"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
        <path
          d="M76 52C88 46 94 33 91 20C89.5 13 85.5 8 81 5"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M84 47L91 44M88 38L96 36M90 29L98 28M89 20L96 17M85 12L90 7"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M83 45L80 39M87 36L83 31M88 27L84 22M86 18L81 15M82 11L77 9"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
      </svg>
      <span className="absolute font-mono text-xs font-semibold tracking-[0.14em] text-foreground tabular-nums">
        {year}
      </span>
    </div>
  );
}

export function LogosAwardCabinet({
  eyebrow = "Recognition",
  heading = "Selected by independent juries",
  description = "Built with attention to clarity, restraint, and durable engineering across every surface.",
  awards = DEFAULT_AWARDS,
  className = "",
}: LogosAwardCabinetProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section
      className={`w-full bg-background py-16 text-foreground md:py-24 ${className}`.trim()}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-xl text-center">
          {eyebrow ? (
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
              {eyebrow}
            </p>
          ) : null}
          {heading ? (
            <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
              {heading}
            </h2>
          ) : null}
          {description ? (
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground md:text-base">
              {description}
            </p>
          ) : null}
        </div>

        <div className="mt-12 grid grid-cols-1 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {awards.map((award, index) => (
            <motion.article
              key={award.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }
              }
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              className={[
                "group relative flex flex-col items-center px-6 py-8 text-center transition-colors hover:bg-accent/40",
                index % 2 === 1 ? "sm:border-l sm:border-border" : "",
                index >= 2 ? "sm:border-t sm:border-border lg:border-t-0" : "",
                index > 0 ? "lg:border-l lg:border-border" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <LaurelCrest year={award.year} />

              <span className="mt-3 inline-flex items-center rounded-full border border-border bg-muted/60 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                {award.rank}
              </span>

              <h3 className="mt-4 text-sm font-semibold leading-snug text-foreground">
                {award.title}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {award.organization}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LogosAwardCabinet;
