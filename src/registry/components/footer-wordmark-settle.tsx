"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export interface WordmarkSettleLinkGroup {
  title: string;
  links: { label: string; href: string }[];
}

export interface FooterWordmarkSettleProps {
  wordmark?: string;
  summary?: string;
  ctaLabel?: string;
  ctaHref?: string;
  groups?: WordmarkSettleLinkGroup[];
  copyright?: string;
  className?: string;
}

const DEFAULT_GROUPS: WordmarkSettleLinkGroup[] = [
  {
    title: "Platform",
    links: [
      { label: "Grid Telemetry", href: "#telemetry" },
      { label: "Load Balancing", href: "#balancing" },
      { label: "Storage Dispatch", href: "#dispatch" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Impact Report", href: "#impact" },
      { label: "Research", href: "#research" },
      { label: "Careers", href: "#careers" },
    ],
  },
];

export function FooterWordmarkSettle({
  wordmark = "VERDANT",
  summary = "Autonomous software that coordinates distributed clean energy assets in real time.",
  ctaLabel = "Request briefing",
  ctaHref = "#contact",
  groups = DEFAULT_GROUPS,
  copyright = "© 2026 Verdant Grid Inc.",
  className = "",
}: FooterWordmarkSettleProps) {
  const containerRef = React.useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const settleY = useTransform(scrollYProgress, [0, 1], [56, 0]);
  const settleOpacity = useTransform(scrollYProgress, [0, 0.75, 1], [0.25, 0.85, 1]);

  return (
    <footer
      ref={containerRef}
      className={[
        "relative w-full overflow-hidden rounded-2xl border border-border bg-card text-card-foreground",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Upper Navigation & CTA Band */}
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-10 px-6 pb-8 pt-12 sm:px-10 md:flex-row">
        <div className="max-w-sm">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Clean Grid Infrastructure
          </p>
          <p className="mt-3 text-base leading-relaxed text-foreground">
            {summary}
          </p>
          <a
            href={ctaHref}
            className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:gap-14">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {group.title}
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll-Linked Settling Wordmark */}
      <div className="overflow-hidden border-t border-border px-4 pt-6 sm:px-8 sm:pt-8">
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : { y: settleY, opacity: settleOpacity }
          }
          className="select-none text-center"
        >
          <span
            aria-label={wordmark}
            className="block whitespace-nowrap text-[clamp(3.2rem,15.5vw,10.5rem)] font-black leading-[0.82] tracking-[-0.06em] text-foreground"
          >
            {wordmark}
          </span>
        </motion.div>
      </div>

      {/* Bottom Meta Rail */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border bg-muted/40 px-6 py-3.5 text-xs text-muted-foreground sm:px-10">
        <span>{copyright}</span>
        <div className="flex items-center gap-5">
          <a href="#privacy" className="transition-colors hover:text-foreground">
            Privacy
          </a>
          <a href="#terms" className="transition-colors hover:text-foreground">
            Terms
          </a>
          <span className="font-mono text-[11px]">Scroll-linked reveal</span>
        </div>
      </div>
    </footer>
  );
}

export default FooterWordmarkSettle;
