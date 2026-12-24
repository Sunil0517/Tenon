"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export interface HeroParticleMorphProps {
  badge?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  particleCount?: number;
}

interface Particle {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  isBrand: boolean;
}

export function HeroParticleMorph({
  badge = "Lathe Compute",
  headline = "Models that coalesce around real signal.",
  description = "Run low-latency spatial inference, real-time embedding search, and interactive simulation pipelines on dedicated GPU fabrics.",
  primaryCtaLabel = "Start a cluster",
  primaryCtaHref = "#cluster",
  secondaryCtaLabel = "Read architecture",
  secondaryCtaHref = "#architecture",
  particleCount = 110,
}: HeroParticleMorphProps) {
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
    let width = 900;
    let height = 560;
    let time = 0;
    let pointerActive = false;
    let pointerX = 450;
    let pointerY = 280;

    const count = Math.max(40, Math.min(200, particleCount));
    let particles: Particle[] = [];

    const readPalette = () => {
      const styles = getComputedStyle(document.documentElement);
      const isDark = document.documentElement.classList.contains("dark");
      return {
        fg: styles.getPropertyValue("--foreground").trim() || (isDark ? "#f4f4f5" : "#0f1115"),
        brand: styles.getPropertyValue("--brand").trim() || (isDark ? "#6c8cff" : "#3b5bdb"),
      };
    };

    let palette = readPalette();

    const seedParticles = () => {
      particles = [];
      for (let i = 0; i < count; i++) {
        const angle = i * 2.3999632; // golden angle
        const normR = Math.sqrt((i + 0.5) / count);
        const rx = width * 0.44 * normR;
        const ry = height * 0.44 * normR;
        const bx = width * 0.5 + Math.cos(angle) * rx;
        const by = height * 0.5 + Math.sin(angle) * ry;
        particles.push({
          baseX: bx,
          baseY: by,
          x: bx,
          y: by,
          vx: 0,
          vy: 0,
          radius: 1.4 + (i % 4) * 0.55,
          phase: i * 0.41,
          isBrand: i % 3 === 0,
        });
      }
    };

    const resize = () => {
      const rect = section.getBoundingClientRect();
      width = Math.max(300, rect.width);
      height = Math.max(360, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedParticles();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        const driftX = p.baseX + Math.sin(time * 0.7 + p.phase) * 18;
        const driftY = p.baseY + Math.cos(time * 0.6 + p.phase * 1.1) * 14;

        let targetX = driftX;
        let targetY = driftY;

        if (pointerActive && !prefersReducedMotion) {
          const dx = pointerX - p.x;
          const dy = pointerY - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 220 && dist > 1) {
            const pull = (1 - dist / 220) * 0.55;
            const orbitX = pointerX + Math.cos(time * 1.2 + p.phase) * (36 + (dist * 0.22));
            const orbitY = pointerY + Math.sin(time * 1.2 + p.phase) * (36 + (dist * 0.22));
            targetX = driftX * (1 - pull) + orbitX * pull;
            targetY = driftY * (1 - pull) + orbitY * pull;
          }
        }

        if (prefersReducedMotion) {
          p.x = p.baseX;
          p.y = p.baseY;
        } else {
          p.vx = (p.vx + (targetX - p.x) * 0.04) * 0.84;
          p.vy = (p.vy + (targetY - p.y) * 0.04) * 0.84;
          p.x += p.vx;
          p.y += p.vy;
        }
      }

      // Draw subtle filament lines between nearby particles
      ctx.lineWidth = 0.75;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 86) {
            ctx.globalAlpha = (1 - d / 86) * 0.14;
            ctx.strokeStyle = a.isBrand || b.isBrand ? palette.brand : palette.fg;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw particle dots
      for (const p of particles) {
        ctx.globalAlpha = p.isBrand ? 0.6 : 0.34;
        ctx.fillStyle = p.isBrand ? palette.brand : palette.fg;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    const tick = () => {
      if (!prefersReducedMotion) {
        time += 0.016;
      }
      drawFrame();
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      pointerActive = true;
    };

    const onPointerLeave = () => {
      pointerActive = false;
    };

    resize();
    drawFrame();
    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
      drawFrame();
    });
    resizeObserver.observe(section);

    const themeObserver = new MutationObserver(() => {
      palette = readPalette();
      drawFrame();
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
  }, [particleCount, prefersReducedMotion]);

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
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_54%_46%_at_50%_50%,color-mix(in_srgb,var(--background)_84%,transparent),transparent_78%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[540px] max-w-4xl flex-col items-center justify-center px-6 py-24 text-center sm:px-10 sm:py-32">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card/90 px-3.5 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
          <span>{badge}</span>
        </motion.div>

        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.06 }}
          className="mt-7 text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-foreground sm:text-6xl lg:text-[4.5rem]"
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

        <p className="mt-8 font-mono text-[11px] text-muted-foreground">
          Move cursor across the field to pull nearby nodes into motion
        </p>
      </div>
    </section>
  );
}

export default HeroParticleMorph;
