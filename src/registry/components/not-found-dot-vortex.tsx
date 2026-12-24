"use client";

import { useEffect, useRef } from "react";
import { Home, Compass } from "lucide-react";

export interface NotFoundDotVortexProps {
  heading?: string;
  description?: string;
  homeHref?: string;
  exploreHref?: string;
}

export function NotFoundDotVortex({
  heading = "Lost in the dot field",
  description = "Move your cursor across the canvas to bend the field, or take the direct route back to known pages.",
  homeHref = "/",
  exploreHref = "/components",
}: NotFoundDotVortexProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    const pointer = { x: -999, y: -999 };
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };

    const handleLeave = () => {
      pointer.x = -999;
      pointer.y = -999;
    };

    resize();
    window.addEventListener("resize", resize);
    canvas.addEventListener("mousemove", handleMove);
    canvas.addEventListener("mouseleave", handleLeave);

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains("dark");
      const gap = 28;
      const cx = width / 2;
      const cy = height / 2;

      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          const pull = dist < 140 ? (1 - dist / 140) * 14 : 0;
          const angle = Math.atan2(dy, dx) + (prefersReduced ? 0 : time * 0.0004);

          const ox = prefersReduced ? x : x + Math.cos(angle) * pull;
          const oy = prefersReduced ? y : y + Math.sin(angle) * pull;

          const radial = Math.hypot(x - cx, y - cy) / Math.max(width, height);
          const alpha = Math.max(0.1, 0.55 - radial * 0.65 + (dist < 140 ? 0.35 : 0));
          ctx.fillStyle = dist < 120
            ? `rgba(99, 102, 241, ${Math.min(0.95, alpha)})`
            : isDark
              ? `rgba(228, 228, 231, ${alpha * 0.45})`
              : `rgba(24, 24, 27, ${alpha * 0.35})`;
          ctx.beginPath();
          ctx.arc(ox, oy, dist < 110 ? 2.6 : 1.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", handleMove);
      canvas.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <section className="relative flex min-h-[540px] w-full items-center justify-center overflow-hidden bg-background px-6 py-16 text-foreground">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto max-w-lg rounded-3xl border border-border/80 bg-background/85 p-8 text-center shadow-sm backdrop-blur-md sm:p-10">
        <p className="font-mono text-6xl font-bold tracking-tighter text-foreground sm:text-7xl">
          404
        </p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          {heading}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={homeHref}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Go home
          </a>
          <a
            href={exploreHref}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Explore library
          </a>
        </div>
      </div>
    </section>
  );
}

export default NotFoundDotVortex;
