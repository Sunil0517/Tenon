"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, AudioWaveform } from "lucide-react";

export interface HeroWaveFieldProps {
  badge?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  specs?: Array<{ label: string; value: string }>;
}

export function HeroWaveField({
  badge = "Tidewater Spatial Audio",
  headline = "Adaptive acoustics sculpted in real time.",
  description = "Low-latency DSP engines that bend room reflections, harmonize multi-channel stems, and render crisp spatial fields on every listener device.",
  primaryCtaLabel = "Download SDK",
  primaryCtaHref = "#sdk",
  secondaryCtaLabel = "Audition demos",
  secondaryCtaHref = "#demos",
  specs = [
    { label: "Sample rate", value: "96 kHz" },
    { label: "Round-trip DSP", value: "1.4 ms" },
    { label: "CPU footprint", value: "< 2.1%" },
  ],
}: HeroWaveFieldProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 960;
    let height = 560;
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
      height = Math.max(380, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawWaves = () => {
      ctx.clearRect(0, 0, width, height);
      const ribbonCount = 7;
      const step = Math.max(6, Math.round(width / 110));

      for (let r = 0; r < ribbonCount; r++) {
        const norm = r / (ribbonCount - 1);
        const baseY = height * (0.34 + norm * 0.42);
        const amp = 18 + Math.sin(norm * Math.PI) * 34;
        const freq = 0.0045 + r * 0.0007;
        const speed = 0.55 + r * 0.14;
        const phase = r * 0.85;

        ctx.beginPath();
        for (let x = 0; x <= width + step; x += step) {
          const envelope = Math.sin((x / width) * Math.PI);
          const y =
            baseY +
            Math.sin(x * freq + time * speed + phase) * amp * envelope +
            Math.cos(x * freq * 1.9 - time * speed * 0.6) * (amp * 0.35) * envelope;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        const isBrandRibbon = r === 2 || r === 3 || r === 4;
        ctx.strokeStyle = isBrandRibbon ? palette.brand : palette.fg;
        ctx.globalAlpha = isBrandRibbon ? 0.28 + (1 - Math.abs(norm - 0.5) * 2) * 0.22 : 0.12;
        ctx.lineWidth = isBrandRibbon ? 1.75 : 1.1;
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
    };

    const tick = () => {
      if (!prefersReducedMotion) {
        time += 0.018;
      }
      drawWaves();
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    drawWaves();
    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
      drawWaves();
    });
    resizeObserver.observe(section);

    const themeObserver = new MutationObserver(() => {
      palette = readPalette();
      drawWaves();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      themeObserver.disconnect();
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
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_48%_at_50%_40%,color-mix(in_srgb,var(--background)_82%,transparent),transparent_78%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[540px] max-w-5xl flex-col items-center justify-center px-6 py-24 text-center sm:px-10 sm:py-32">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card/90 px-3.5 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm"
        >
          <AudioWaveform className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
          <span>{badge}</span>
        </motion.div>

        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.06 }}
          className="mt-7 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-foreground sm:text-6xl lg:text-[4.25rem]"
        >
          {headline}
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.12 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          {description}
        </motion.p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href={primaryCtaHref}
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {primaryCtaLabel}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
          <a
            href={secondaryCtaHref}
            className="inline-flex items-center rounded-full border border-border bg-card/90 px-6 py-3 text-sm font-medium text-foreground backdrop-blur-sm transition-colors hover:bg-muted"
          >
            {secondaryCtaLabel}
          </a>
        </div>

        <div className="mt-12 inline-flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border border-border bg-card/85 px-6 py-3.5 backdrop-blur-sm">
          {specs.map((item) => (
            <div key={item.label} className="flex items-baseline gap-2">
              <span className="text-xs text-muted-foreground">{item.label}</span>
              <span className="font-mono text-sm font-semibold text-foreground">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroWaveField;
