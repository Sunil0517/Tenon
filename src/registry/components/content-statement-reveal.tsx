"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Quote, Sparkles } from "lucide-react";

export interface StatementMetadata {
  label: string;
  value: string;
}

export interface ContentStatementRevealProps {
  eyebrow?: string;
  lines?: string[];
  attribution?: string;
  role?: string;
  metadata?: StatementMetadata[];
  variant?: "default" | "contrast";
  className?: string;
}

const DEFAULT_LINES = [
  "Restraint is not the absence of ambition.",
  "It is the discipline to remove every competing signal",
  "until the one idea that truly matters",
  "reads effortlessly at a single glance.",
];

const DEFAULT_METADATA: StatementMetadata[] = [
  { label: "Edition", value: "Issue 04 · 2026" },
  { label: "Focus", value: "Editorial Interfaces" },
  { label: "Standard", value: "WCAG AA Contrast" },
];

interface RevealLineProps {
  text: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
  inkClass: string;
  mutedOpacity: number;
}

function RevealLine({
  text,
  index,
  total,
  progress,
  reducedMotion,
  inkClass,
  mutedOpacity,
}: RevealLineProps) {
  const start = (index / total) * 0.72;
  const end = Math.min(start + 0.32, 1);

  const opacity = useTransform(progress, [start, end], [mutedOpacity, 1]);
  const y = useTransform(progress, [start, end], [10, 0]);

  if (reducedMotion) {
    return (
      <span className={`block ${inkClass}`}>
        {text}
      </span>
    );
  }

  return (
    <motion.span
      style={{ opacity, y }}
      className={`block will-change-[transform,opacity] ${inkClass}`}
    >
      {text}
    </motion.span>
  );
}

export function ContentStatementReveal({
  eyebrow = "Editorial Thesis",
  lines = DEFAULT_LINES,
  attribution = "Hannah Lindholm",
  role = "Principal Systems Designer",
  metadata = DEFAULT_METADATA,
  variant = "default",
  className = "",
}: ContentStatementRevealProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion() === true;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 55%"],
  });

  const barScaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  const isContrast = variant === "contrast";
  const shellClass = isContrast
    ? "bg-foreground text-background"
    : "bg-background text-foreground";
  const mutedTextClass = isContrast ? "text-background/60" : "text-muted-foreground";
  const borderClass = isContrast ? "border-background/15" : "border-border";
  const badgeClass = isContrast
    ? "border-background/20 bg-background/10 text-background/85"
    : "border-border bg-card text-muted-foreground";
  const trackClass = isContrast ? "bg-background/15" : "bg-border";
  const fillClass = isContrast ? "bg-background" : "bg-foreground";
  const inkClass = isContrast ? "text-background" : "text-foreground";

  return (
    <section
      ref={sectionRef}
      className={`relative w-full overflow-x-clip border-y ${borderClass} ${shellClass} ${className}`}
      aria-label={eyebrow}
    >
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-36">
        <div className="mb-10 flex items-center justify-between gap-4 md:mb-14">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.16em] uppercase ${badgeClass}`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{eyebrow}</span>
          </span>

          <Quote
            aria-hidden="true"
            className={`h-6 w-6 stroke-[1.5] ${mutedTextClass}`}
          />
        </div>

        <blockquote className="text-3xl leading-[1.16] font-medium tracking-[-0.035em] sm:text-4xl md:text-5xl lg:text-[3.75rem]">
          {lines.map((line, index) => (
            <RevealLine
              key={index}
              text={line}
              index={index}
              total={Math.max(lines.length, 1)}
              progress={scrollYProgress}
              reducedMotion={prefersReducedMotion}
              inkClass={inkClass}
              mutedOpacity={0.18}
            />
          ))}
        </blockquote>

        <div className={`mt-14 border-t pt-8 md:mt-20 md:pt-10 ${borderClass}`}>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-base font-medium tracking-[-0.01em]">{attribution}</p>
              <p className={`mt-0.5 text-sm ${mutedTextClass}`}>{role}</p>
            </div>

            <dl className="grid grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-10">
              {metadata.map((item) => (
                <div key={item.label}>
                  <dt
                    className={`font-mono text-[10px] tracking-[0.16em] uppercase ${mutedTextClass}`}
                  >
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={`mt-8 h-px w-full overflow-hidden ${trackClass}`}>
            <motion.div
              style={{ scaleX: prefersReducedMotion ? 1 : barScaleX }}
              className={`h-full w-full origin-left ${fillClass}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContentStatementReveal;
