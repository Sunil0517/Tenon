"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { ArrowRight, Check, Copy, Terminal } from "lucide-react";

export interface CtaBuilderStageProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  command?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  className?: string;
}

export function CtaBuilderStage({
  eyebrow = "Developer Quickstart",
  heading = "Ship your first section in one command.",
  description = "Drop standalone TSX files straight into your repository. Zero runtime wrapper, zero opaque dependency tree, and semantic tokens ready out of the box.",
  command = "npx tenon-ui add bento-grid-default",
  primaryCtaLabel = "Read documentation",
  primaryCtaHref = "#docs",
  secondaryCtaLabel = "Explore components",
  secondaryCtaHref = "#components",
  className = "",
}: CtaBuilderStageProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
    } catch {
      // Clipboard API can be unavailable in restricted contexts; still give feedback gracefully
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="cta-builder-stage-heading"
        className={`w-full bg-background py-16 text-foreground md:py-24 ${className}`}
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 sm:p-12 md:p-16">
            {/* Subtle radial dot-grid backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                backgroundImage:
                  "radial-gradient(color-mix(in srgb, var(--foreground) 12%, transparent) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />

            {/* Soft edge fade mask */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--card)_100%)]"
            />

            {/* Architectural corner registration marks */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-5 top-5 h-3 w-3 border-l border-t border-foreground/25"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-5 top-5 h-3 w-3 border-r border-t border-foreground/25"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-5 left-5 h-3 w-3 border-b border-l border-foreground/25"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-5 right-5 h-3 w-3 border-b border-r border-foreground/25"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
                  {eyebrow}
                </p>
                <h2
                  id="cta-builder-stage-heading"
                  className="text-balance text-3xl font-semibold tracking-tight text-card-foreground sm:text-4xl md:text-5xl"
                >
                  {heading}
                </h2>
                <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
                  {description}
                </p>

                {/* Copyable quickstart command pill */}
                <div className="mt-7 flex w-full max-w-lg items-center justify-between gap-3 rounded-xl border border-border bg-background/95 p-2 pl-3.5 shadow-xs backdrop-blur-xs">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Terminal className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                    <code className="truncate font-mono text-xs text-foreground sm:text-[13px]">
                      {command}
                    </code>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label={copied ? "Command copied" : "Copy quickstart command"}
                    className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-border bg-muted/70 px-3 font-mono text-[11px] font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={primaryCtaHref}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                  >
                    {primaryCtaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={secondaryCtaHref}
                    className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-background px-6 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {secondaryCtaLabel}
                  </a>
                </div>
              </div>

              {/* Right Interlocking Geometric Joinery Motif */}
              <div className="flex items-center justify-center lg:col-span-5">
                <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
                  <svg
                    viewBox="0 0 240 240"
                    className="h-full w-full"
                    fill="none"
                    aria-hidden="true"
                  >
                    <motion.rect
                      x="38"
                      y="38"
                      width="112"
                      height="112"
                      rx="18"
                      stroke="var(--foreground)"
                      strokeOpacity="0.22"
                      strokeWidth="1.5"
                      initial={{ pathLength: 0, rotate: -6 }}
                      whileInView={{ pathLength: 1, rotate: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: "94px 94px" }}
                    />
                    <motion.rect
                      x="90"
                      y="90"
                      width="112"
                      height="112"
                      rx="18"
                      stroke="var(--brand)"
                      strokeWidth="2"
                      fill="var(--brand)"
                      fillOpacity="0.06"
                      initial={{ pathLength: 0, scale: 0.94 }}
                      whileInView={{ pathLength: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: "146px 146px" }}
                    />
                    <motion.rect
                      x="90"
                      y="90"
                      width="60"
                      height="60"
                      rx="10"
                      fill="var(--brand)"
                      fillOpacity="0.18"
                      stroke="var(--brand)"
                      strokeWidth="1.5"
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.55, delay: 0.45 }}
                      style={{ transformOrigin: "120px 120px" }}
                    />
                    <circle cx="120" cy="120" r="5" fill="var(--brand)" />
                    <line
                      x1="16"
                      y1="120"
                      x2="224"
                      y2="120"
                      stroke="var(--foreground)"
                      strokeOpacity="0.1"
                      strokeDasharray="4 4"
                    />
                    <line
                      x1="120"
                      y1="16"
                      x2="120"
                      y2="224"
                      stroke="var(--foreground)"
                      strokeOpacity="0.1"
                      strokeDasharray="4 4"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default CtaBuilderStage;
