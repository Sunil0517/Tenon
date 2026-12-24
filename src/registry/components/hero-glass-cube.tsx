"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Copy } from "lucide-react";

export interface HeroGlassCubeProps {
  badge?: string;
  headline?: string;
  description?: string;
  cliCommand?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  cubeCaption?: string;
}

const CUBE_FACES: Array<{ key: string; transform: string }> = [
  { key: "front", transform: "translateZ(88px)" },
  { key: "back", transform: "rotateY(180deg) translateZ(88px)" },
  { key: "right", transform: "rotateY(90deg) translateZ(88px)" },
  { key: "left", transform: "rotateY(-90deg) translateZ(88px)" },
  { key: "top", transform: "rotateX(90deg) translateZ(88px)" },
  { key: "bottom", transform: "rotateX(-90deg) translateZ(88px)" },
];

const INNER_FACES: Array<{ key: string; transform: string }> = [
  { key: "i-front", transform: "translateZ(42px)" },
  { key: "i-back", transform: "rotateY(180deg) translateZ(42px)" },
  { key: "i-right", transform: "rotateY(90deg) translateZ(42px)" },
  { key: "i-left", transform: "rotateY(-90deg) translateZ(42px)" },
  { key: "i-top", transform: "rotateX(90deg) translateZ(42px)" },
  { key: "i-bottom", transform: "rotateX(-90deg) translateZ(42px)" },
];

export function HeroGlassCube({
  badge = "Meridian Edge Runtime",
  headline = "Compute close to every user without managing regions.",
  description = "Deploy stateless TypeScript handlers across 36 edge PoPs with sub-10ms cold starts, deterministic caching, and built-in trace propagation.",
  cliCommand = "npx meridian@latest init my-edge-app",
  primaryCtaLabel = "Deploy first route",
  primaryCtaHref = "#deploy",
  secondaryCtaLabel = "Runtime benchmark",
  secondaryCtaHref = "#benchmark",
  cubeCaption = "36 PoPs · Isolates · Zero Cold-Start Drift",
}: HeroGlassCubeProps) {
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cliCommand);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-background text-foreground">
      {/* Subtle Ambient Radial Light */}
      <div
        className="pointer-events-none absolute right-[8%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--brand)_22%,transparent)_0%,transparent_68%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,color-mix(in_srgb,var(--border)_40%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--border)_40%,transparent)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_70%_70%_at_65%_50%,black,transparent)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Left Developer Copy */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-xs font-medium text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
            {badge}
          </div>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-6xl">
            {headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>

          {/* Copyable CLI Command */}
          <div className="mt-8 flex max-w-lg items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-2.5 shadow-xs">
            <code className="overflow-x-auto font-mono text-xs text-foreground sm:text-sm">
              <span className="select-none text-brand">$ </span>
              {cliCommand}
            </code>
            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied ? "Command copied" : "Copy CLI command"}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href={primaryCtaHref}
              className="group inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {primaryCtaLabel}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={secondaryCtaHref}
              className="inline-flex items-center rounded-lg border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              {secondaryCtaLabel}
            </a>
          </div>
        </div>

        {/* Right CSS 3D Glass Cube Stage */}
        <div className="flex flex-col items-center justify-center lg:col-span-5">
          <div
            className="relative flex h-[300px] w-[300px] items-center justify-center"
            style={{ perspective: "900px" }}
            aria-hidden="true"
          >
            {/* Outer Glass Cube */}
            <motion.div
              animate={
                prefersReducedMotion
                  ? { rotateX: -22, rotateY: 36 }
                  : { rotateX: [-22, -22], rotateY: [0, 360] }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 22, ease: "linear", repeat: Infinity }
              }
              className="relative h-[176px] w-[176px]"
              style={{ transformStyle: "preserve-3d" }}
            >
              {CUBE_FACES.map((face) => (
                <div
                  key={face.key}
                  className="absolute inset-0 rounded-2xl border border-foreground/20 bg-card/25 shadow-[inset_0_0_24px_color-mix(in_srgb,var(--brand)_12%,transparent)] backdrop-blur-xs dark:border-white/20 dark:bg-white/[0.04]"
                  style={{ transform: face.transform }}
                />
              ))}

              {/* Inner Luminous Brand Core */}
              <div
                className="absolute left-1/2 top-1/2 h-[84px] w-[84px] -translate-x-1/2 -translate-y-1/2"
                style={{ transformStyle: "preserve-3d" }}
              >
                {INNER_FACES.map((face) => (
                  <div
                    key={face.key}
                    className="absolute inset-0 rounded-lg border border-brand/60 bg-brand/20 shadow-[0_0_32px_color-mix(in_srgb,var(--brand)_30%,transparent)]"
                    style={{ transform: face.transform }}
                  />
                ))}
              </div>
            </motion.div>
          </div>

          <p className="mt-4 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            {cubeCaption}
          </p>
        </div>
      </div>
    </section>
  );
}

export default HeroGlassCube;
