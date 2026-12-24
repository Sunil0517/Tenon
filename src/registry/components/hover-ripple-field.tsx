"use client";

import React, { useEffect, useRef } from "react";

export interface HoverRippleFieldProps {
  /** Optional foreground content rendered centered over the interactive dot grid. */
  children?: React.ReactNode;
  /** Additional class names applied to the outer container. */
  className?: string;
  /** Spacing in pixels between adjacent grid dots. */
  dotSpacing?: number;
  /** Resting radius of each dot in pixels. */
  dotRadius?: number;
  /** Maximum radial displacement strength in pixels at wave crests. */
  rippleStrength?: number;
  /** Width of each propagating ring wave in pixels. */
  rippleRadius?: number;
  /** Hex color tint applied to active wave crests. Defaults to theme brand color. */
  accentColor?: string;
  /** Emit gentle ambient pulses while the pointer is idle. */
  ambientPulses?: boolean;
}

interface RippleWave {
  x: number;
  y: number;
  born: number;
  strength: number;
}

function hexToRgb(hex: string, fallback: [number, number, number]): [number, number, number] {
  const clean = hex.trim().replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(clean) && !/^[0-9a-fA-F]{3}$/.test(clean)) {
    return fallback;
  }
  const expanded =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(expanded, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function HoverRippleField({
  children,
  className = "",
  dotSpacing = 26,
  dotRadius = 1.6,
  rippleStrength = 10,
  rippleRadius = 56,
  accentColor,
  ambientPulses = true,
}: HoverRippleFieldProps) {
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
    let pointerX = -9999;
    let pointerY = -9999;
    let lastSpawn = 0;
    let lastAmbient = 0;
    let rafId = 0;

    const ripples: RippleWave[] = [];
    const maxRippleAge = 1600;
    const waveSpeed = 0.24; // px per ms

    const getPalette = () => {
      const baseRgb: [number, number, number] = isDark ? [148, 163, 184] : [100, 116, 139];
      const accentRgb: [number, number, number] = accentColor
        ? hexToRgb(accentColor, isDark ? [108, 140, 255] : [59, 91, 219])
        : isDark
          ? [108, 140, 255]
          : [59, 91, 219];
      return { baseRgb, accentRgb };
    };

    const spawnRipple = (x: number, y: number, strength = 1) => {
      const now = performance.now();
      ripples.push({ x, y, born: now, strength });
      if (ripples.length > 14) {
        ripples.shift();
      }
    };

    const drawStatic = () => {
      const { baseRgb, accentRgb } = getPalette();
      ctx.clearRect(0, 0, width, height);
      const spacing = Math.max(14, dotSpacing);
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * spacing;
          const y = offsetY + r * spacing;
          const dx = x - width * 0.5;
          const dy = y - height * 0.5;
          const centerNorm = Math.min(Math.hypot(dx, dy) / (Math.max(width, height) * 0.45), 1);
          const mix = Math.max(0, 1 - centerNorm * 1.4) * 0.35;
          const cr = Math.round(baseRgb[0] + (accentRgb[0] - baseRgb[0]) * mix);
          const cg = Math.round(baseRgb[1] + (accentRgb[1] - baseRgb[1]) * mix);
          const cb = Math.round(baseRgb[2] + (accentRgb[2] - baseRgb[2]) * mix);
          ctx.fillStyle = `rgba(${cr},${cg},${cb},${isDark ? 0.32 + mix * 0.4 : 0.28 + mix * 0.35})`;
          ctx.beginPath();
          ctx.arc(x, y, dotRadius + mix * 0.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const resize = () => {
      width = Math.max(container.clientWidth, 1);
      height = Math.max(container.clientHeight, 1);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (prefersReduced) {
        drawStatic();
      }
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      if (prefersReduced) {
        drawStatic();
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const dist = Math.hypot(x - pointerX, y - pointerY);
      pointerX = x;
      pointerY = y;

      const now = performance.now();
      if (!prefersReduced && dist > 18 && now - lastSpawn > 95) {
        lastSpawn = now;
        spawnRipple(x, y, 0.85);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (prefersReduced) return;
      const rect = container.getBoundingClientRect();
      spawnRipple(event.clientX - rect.left, event.clientY - rect.top, 1.35);
    };

    const handlePointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerdown", handlePointerDown);
    container.addEventListener("pointerleave", handlePointerLeave);

    if (!prefersReduced && ambientPulses) {
      spawnRipple(width * 0.5, height * 0.5, 0.75);
      lastAmbient = performance.now();
    }

    const renderFrame = (now: number) => {
      if (ambientPulses && now - lastAmbient > 2900) {
        lastAmbient = now;
        const ax = width * (0.28 + Math.random() * 0.44);
        const ay = height * (0.28 + Math.random() * 0.44);
        spawnRipple(ax, ay, 0.65);
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        if (now - ripples[i].born > maxRippleAge) {
          ripples.splice(i, 1);
        }
      }

      const { baseRgb, accentRgb } = getPalette();
      ctx.clearRect(0, 0, width, height);

      const spacing = Math.max(14, dotSpacing);
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;
      const bandWidth = Math.max(24, rippleRadius);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = offsetX + c * spacing;
          const by = offsetY + r * spacing;

          let dispX = 0;
          let dispY = 0;
          let energy = 0;

          for (let i = 0; i < ripples.length; i++) {
            const wave = ripples[i];
            const age = now - wave.born;
            if (age < 0 || age > maxRippleAge) continue;

            const dx = bx - wave.x;
            const dy = by - wave.y;
            const dist = Math.hypot(dx, dy) || 0.001;
            const radius = age * waveSpeed;
            const delta = Math.abs(dist - radius);

            if (delta < bandWidth) {
              const fade = 1 - age / maxRippleAge;
              const envelope = Math.cos((delta / bandWidth) * (Math.PI * 0.5));
              const force = envelope * envelope * fade * wave.strength;
              dispX += (dx / dist) * force * rippleStrength;
              dispY += (dy / dist) * force * rippleStrength;
              energy += force;
            }
          }

          if (pointerX > -1000) {
            const pdx = bx - pointerX;
            const pdy = by - pointerY;
            const pDist = Math.hypot(pdx, pdy);
            if (pDist < 120) {
              const pull = (1 - pDist / 120) * 0.65;
              energy += pull;
            }
          }

          const clampedEnergy = Math.min(energy, 1.25);
          const mix = Math.min(clampedEnergy, 1);
          const cr = Math.round(baseRgb[0] + (accentRgb[0] - baseRgb[0]) * mix);
          const cg = Math.round(baseRgb[1] + (accentRgb[1] - baseRgb[1]) * mix);
          const cb = Math.round(baseRgb[2] + (accentRgb[2] - baseRgb[2]) * mix);
          const alpha = (isDark ? 0.24 : 0.22) + mix * (isDark ? 0.68 : 0.62);
          const radius = dotRadius + clampedEnergy * 1.9;

          ctx.fillStyle = `rgba(${cr},${cg},${cb},${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(bx + dispX, by + dispY, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    if (prefersReduced) {
      drawStatic();
    } else {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerdown", handlePointerDown);
      container.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [accentColor, ambientPulses, dotRadius, dotSpacing, rippleRadius, rippleStrength]);

  return (
    <div
      ref={containerRef}
      className={`relative isolate flex min-h-[420px] w-full cursor-crosshair items-center justify-center overflow-hidden rounded-xl border border-border bg-background ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="pointer-events-none relative z-10 flex w-full max-w-2xl flex-col items-center justify-center px-6 py-12 text-center">
        {children ?? (
          <div className="space-y-3 rounded-2xl border border-border/70 bg-background/70 px-7 py-6 backdrop-blur-md">
            <span className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Interactive Ripple Field
            </span>
            <h3 className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Glide or click to send indigo waves
            </h3>
            <p className="mx-auto max-w-md text-sm text-muted-foreground">
              A lightweight Canvas2D dot matrix that ripples radially with zero external dependencies.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default HoverRippleField;
