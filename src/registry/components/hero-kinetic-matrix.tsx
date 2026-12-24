"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Copy, Cpu } from "lucide-react";

export interface HeroKineticMatrixProps {
  badge?: string;
  headline?: string;
  description?: string;
  installCommand?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  metaItems?: Array<{ value: string; label: string }>;
}

export function HeroKineticMatrix({
  badge = "Buildforge Compute v3",
  headline = "Deterministic builds running on a kinetic grid.",
  description = "Execute hermetic CI pipelines, remote cache shards, and preview sandboxes with sub-second cold starts across every pull request.",
  installCommand = "npx buildforge@latest init",
  primaryCtaLabel = "Launch workspace",
  primaryCtaHref = "#launch",
  secondaryCtaLabel = "Read benchmarks",
  secondaryCtaHref = "#benchmarks",
  metaItems = [
    { value: "420ms", label: "Warm sandbox start" },
    { value: "99.98%", label: "Cache hit reliability" },
    { value: "38×", label: "Faster monorepo CI" },
  ],
}: HeroKineticMatrixProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(installCommand);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 800;
    let height = 560;
    let pointerX = -9999;
    let pointerY = -9999;
    let time = 0;

    const readPalette = () => {
      const styles = getComputedStyle(document.documentElement);
      const isDark = document.documentElement.classList.contains("dark");
      return {
        fg: styles.getPropertyValue("--foreground").trim() || (isDark ? "#f4f4f5" : "#0f1115"),
        brand: styles.getPropertyValue("--brand").trim() || (isDark ? "#6c8cff" : "#3b5bdb"),
      };
    };

    let palette = readPalette();

    const resize = () => {
      const rect = section.getBoundingClientRect();
      width = Math.max(300, rect.width);
      height = Math.max(360, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const spacing = 28;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const cx = width * 0.5;
      const cy = height * 0.45;
      const maxDist = Math.hypot(width, height) * 0.6;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * spacing;
          const y = r * spacing;

          const centerDist = Math.hypot(x - cx, y - cy);
          const vignette = Math.max(0, 1 - centerDist / maxDist);

          const wave = Math.sin(c * 0.35 + r * 0.28 - time * 1.4);
          const shimmer = Math.pow(Math.max(0, wave), 6);

          const ptrDist = Math.hypot(x - pointerX, y - pointerY);
          const ptrBoost = ptrDist < 170 ? (1 - ptrDist / 170) : 0;

          const useBrand = shimmer > 0.45 || ptrBoost > 0.22;
          const radius = 1.15 + shimmer * 1.3 + ptrBoost * 1.6;
          const alpha = Math.min(
            0.9,
            (0.08 + shimmer * 0.42 + ptrBoost * 0.55) * (0.35 + vignette * 0.75)
          );

          ctx.globalAlpha = alpha;
          ctx.fillStyle = useBrand ? palette.brand : palette.fg;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
    };

    const tick = () => {
      if (!prefersReducedMotion) {
        time += 0.025;
      }
      draw();
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    };

    const onPointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    resize();
    draw();
    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw();
    });
    resizeObserver.observe(section);

    const themeObserver = new MutationObserver(() => {
      palette = readPalette();
      draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    section.addEventListener("pointermove", onPointerMove);
    section.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-background text-foreground"
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_48%,color-mix(in_srgb,var(--background)_88%,transparent),transparent_80%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-6 py-24 text-center sm:px-10 sm:py-32 lg:px-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card/90 px-3.5 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm"
        >
          <Cpu className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
          <span>{badge}</span>
        </motion.div>

        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.06 }}
          className="mx-auto mt-7 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-foreground sm:text-6xl lg:text-[4.25rem]"
        >
          {headline}
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.12 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          {description}
        </motion.p>

        {/* Actions + CLI Pill */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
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
            className="inline-flex items-center rounded-lg border border-border bg-card/90 px-6 py-3 text-sm font-medium text-foreground backdrop-blur-sm transition-colors hover:bg-muted"
          >
            {secondaryCtaLabel}
          </a>
        </div>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-3 rounded-xl border border-border bg-card/95 px-4 py-2.5 font-mono text-xs text-foreground shadow-sm backdrop-blur-sm transition-colors hover:border-brand/50"
            aria-label={`Copy command ${installCommand}`}
          >
            <span className="select-none text-brand">$</span>
            <span>{installCommand}</span>
            {copied ? (
              <Check className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Bottom Stats */}
        <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-6 border-t border-border/80 pt-8 sm:grid-cols-3">
          {metaItems.map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-1">
              <span className="font-mono text-2xl font-semibold tracking-tight text-foreground">
                {item.value}
              </span>
              <span className="text-xs text-muted-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroKineticMatrix;
