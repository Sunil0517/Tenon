"use client";

import React, { useEffect, useRef } from "react";

export interface SparklesBackgroundProps {
  /** Optional foreground content rendered centered over the floating starfield. */
  children?: React.ReactNode;
  /** Additional class names applied to the outer container. */
  className?: string;
  /** Approximate number of drifting particles across the canvas. */
  density?: number;
  /** Minimum particle radius in pixels. */
  minSize?: number;
  /** Maximum particle radius in pixels. */
  maxSize?: number;
  /** Drift velocity multiplier. */
  speed?: number;
  /** Fraction of particles tinted with the cobalt accent color (0–1). */
  accentRatio?: number;
  /** Apply gentle pointer parallax offset to foreground particles. */
  interactive?: boolean;
}

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseAlpha: number;
  phase: number;
  twinkleSpeed: number;
  isAccent: boolean;
  depth: number;
}

export function SparklesBackground({
  children,
  className = "",
  density = 92,
  minSize = 0.7,
  maxSize = 2.1,
  speed = 1,
  accentRatio = 0.34,
  interactive = true,
}: SparklesBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let width = 1;
    let height = 1;
    let dpr = 1;
    let isDark = document.documentElement.classList.contains("dark");
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let rafId = 0;

    const particles: SparkleParticle[] = [];

    const createParticles = (count: number) => {
      particles.length = 0;
      const safeMin = Math.max(0.4, minSize);
      const safeMax = Math.max(safeMin + 0.2, maxSize);
      for (let i = 0; i < count; i++) {
        const depth = 0.35 + Math.random() * 0.65;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.16 * speed * depth,
          vy: (-0.06 - Math.random() * 0.18) * speed * depth,
          size: safeMin + Math.random() * (safeMax - safeMin) * depth,
          baseAlpha: 0.24 + Math.random() * 0.56,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.0012 + Math.random() * 0.0024,
          isAccent: Math.random() < accentRatio,
          depth,
        });
      }
    };

    const drawParticles = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric center glow beneath particles.
      const grad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        0,
        width * 0.5,
        height * 0.45,
        Math.max(width, height) * 0.55
      );
      if (isDark) {
        grad.addColorStop(0, "rgba(108, 140, 255, 0.08)");
        grad.addColorStop(1, "rgba(108, 140, 255, 0)");
      } else {
        grad.addColorStop(0, "rgba(59, 91, 219, 0.05)");
        grad.addColorStop(1, "rgba(59, 91, 219, 0)");
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      const primaryRgb = isDark ? "236, 240, 255" : "51, 65, 85";
      const accentRgb = isDark ? "108, 140, 255" : "59, 91, 219";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const twinkle = 0.45 + 0.55 * Math.sin(timeMs * p.twinkleSpeed + p.phase);
        const alpha = p.baseAlpha * twinkle * (isDark ? 0.95 : 0.72);
        const px = p.x + smoothX * p.depth * 18;
        const py = p.y + smoothY * p.depth * 14;
        const color = p.isAccent ? accentRgb : primaryRgb;

        if (p.size > 1.35) {
          ctx.fillStyle = `rgba(${color}, ${(alpha * 0.22).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, p.size * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const resize = () => {
      width = Math.max(container.clientWidth, 1);
      height = Math.max(container.clientHeight, 1);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles(Math.max(16, Math.min(240, Math.round(density))));
      if (prefersReduced) {
        drawParticles(1000);
      }
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      if (prefersReduced) {
        drawParticles(1000);
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const handlePointerMove = (event: PointerEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const handlePointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };

    if (interactive) {
      container.addEventListener("pointermove", handlePointerMove);
      container.addEventListener("pointerleave", handlePointerLeave);
    }

    const animate = (now: number) => {
      smoothX += (pointerX - smoothX) * 0.05;
      smoothY += (pointerY - smoothY) * 0.05;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -8) {
          p.y = height + 8;
          p.x = Math.random() * width;
        }
        if (p.x < -8) p.x = width + 8;
        if (p.x > width + 8) p.x = -8;
      }

      drawParticles(now);
      rafId = window.requestAnimationFrame(animate);
    };

    if (prefersReduced) {
      drawParticles(1000);
    } else {
      rafId = window.requestAnimationFrame(animate);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [accentRatio, density, interactive, maxSize, minSize, speed]);

  return (
    <div
      ref={containerRef}
      className={`relative isolate flex min-h-[420px] w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-background ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center justify-center px-6 py-12 text-center">
        {children ?? (
          <div className="space-y-3">
            <span className="inline-flex items-center rounded-full border border-border bg-card/80 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground backdrop-blur-sm">
              Adaptive Micro-Starfield
            </span>
            <h3 className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Subtle luminous drift for dark and light modes
            </h3>
            <p className="mx-auto max-w-md text-sm text-muted-foreground">
              Particle colors, twinkling intensity, and halo tint adapt automatically to the active theme.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default SparklesBackground;
