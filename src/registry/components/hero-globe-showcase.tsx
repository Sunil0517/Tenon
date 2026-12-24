"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Globe2 } from "lucide-react";

export interface EdgeRegionMetric {
  region: string;
  latency: string;
}

export interface HeroGlobeShowcaseProps {
  badge?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  regions?: EdgeRegionMetric[];
}

const DEFAULT_REGIONS: EdgeRegionMetric[] = [
  { region: "IAD · Virginia", latency: "11ms" },
  { region: "FRA · Frankfurt", latency: "14ms" },
  { region: "SIN · Singapore", latency: "19ms" },
  { region: "GRU · São Paulo", latency: "24ms" },
];

interface GlobeDot {
  x: number;
  y: number;
  z: number;
}

const NODE_COORDS: ReadonlyArray<[number, number]> = [
  [0.68, -1.35], // North America East
  [0.88, 0.15], // Europe
  [0.02, 1.81], // Singapore
  [-0.41, -0.81], // South America
  [0.62, 2.44], // Tokyo
];

function buildSphereDots(count: number): GlobeDot[] {
  const dots: GlobeDot[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    dots.push({
      x: Math.cos(theta) * radiusAtY,
      y,
      z: Math.sin(theta) * radiusAtY,
    });
  }
  return dots;
}

const SPHERE_DOTS = buildSphereDots(420);

function latLonToVec(lat: number, lon: number): GlobeDot {
  return {
    x: Math.cos(lat) * Math.sin(lon),
    y: Math.sin(lat),
    z: Math.cos(lat) * Math.cos(lon),
  };
}

function rotatePoint(p: GlobeDot, yaw: number, tilt: number): GlobeDot {
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const x1 = p.x * cosY + p.z * sinY;
  const z1 = -p.x * sinY + p.z * cosY;

  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);
  const y2 = p.y * cosT - z1 * sinT;
  const z2 = p.y * sinT + z1 * cosT;

  return { x: x1, y: y2, z: z2 };
}

export function HeroGlobeShowcase({
  badge = "Edgeport Network",
  headline = "Global edge routing measured in milliseconds.",
  description = "Deploy stateless functions and read replicas across 38 low-latency regions with automatic anycast failover and real-time congestion steering.",
  primaryCtaLabel = "Deploy globally",
  primaryCtaHref = "#deploy",
  secondaryCtaLabel = "View network map",
  secondaryCtaHref = "#network",
  regions = DEFAULT_REGIONS,
}: HeroGlobeShowcaseProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let yaw = 0.4;
    let dragging = false;
    let lastX = 0;
    let width = 360;
    let height = 360;

    const readPalette = () => {
      const styles = getComputedStyle(document.documentElement);
      const isDark = document.documentElement.classList.contains("dark");
      return {
        fg: styles.getPropertyValue("--foreground").trim() || (isDark ? "#f4f4f5" : "#0f1115"),
        brand: styles.getPropertyValue("--brand").trim() || (isDark ? "#6c8cff" : "#3b5bdb"),
        border: styles.getPropertyValue("--border").trim() || (isDark ? "#23262f" : "#e4e4e7"),
      };
    };

    let palette = readPalette();

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(240, rect.width);
      height = Math.max(240, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.41;
      const tilt = 0.28;

      // Outer faint halo ring
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.07, 0, Math.PI * 2);
      ctx.strokeStyle = palette.border;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Subtle filled sphere silhouette
      ctx.save();
      ctx.globalAlpha = 0.08;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = palette.brand;
      ctx.fill();
      ctx.restore();

      // Sphere dots
      for (const dot of SPHERE_DOTS) {
        const rotated = rotatePoint(dot, yaw, tilt);
        const depth = (rotated.z + 1) / 2;
        if (rotated.z < -0.35) continue;

        const px = cx + rotated.x * radius;
        const py = cy - rotated.y * radius;
        const r = 0.8 + depth * 1.35;
        ctx.globalAlpha = 0.12 + depth * 0.62;
        ctx.fillStyle = palette.fg;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Edge city nodes + connecting arcs
      const projected = NODE_COORDS.map(([lat, lon]) => {
        const r = rotatePoint(latLonToVec(lat, lon), yaw, tilt);
        return {
          x: cx + r.x * radius,
          y: cy - r.y * radius,
          z: r.z,
        };
      });

      ctx.lineWidth = 1.25;
      const pairs: ReadonlyArray<[number, number]> = [
        [0, 1],
        [1, 2],
        [0, 3],
        [2, 4],
      ];
      for (const [aIdx, bIdx] of pairs) {
        const a = projected[aIdx];
        const b = projected[bIdx];
        if (a.z < -0.15 && b.z < -0.15) continue;
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        const lift = Math.hypot(a.x - b.x, a.y - b.y) * 0.28;
        ctx.globalAlpha = 0.55;
        ctx.strokeStyle = palette.brand;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(mx, my - lift, b.x, b.y);
        ctx.stroke();
      }

      for (const node of projected) {
        if (node.z < -0.1) continue;
        ctx.globalAlpha = 0.25;
        ctx.fillStyle = palette.brand;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = 1;
        ctx.fillStyle = palette.brand;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    const tick = () => {
      if (!dragging && !prefersReducedMotion) {
        yaw += 0.0042;
      }
      drawFrame();
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      yaw += dx * 0.008;
      if (prefersReducedMotion) drawFrame();
    };
    const onPointerUp = () => {
      dragging = false;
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
    resizeObserver.observe(container);

    const themeObserver = new MutationObserver(() => {
      palette = readPalette();
      drawFrame();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
    };
  }, [prefersReducedMotion]);

  return (
    <section className="relative w-full overflow-hidden bg-background text-foreground">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 sm:px-10 sm:py-24 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground"
          >
            <Globe2 className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            <span>{badge}</span>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="mt-6 text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.5rem]"
          >
            {headline}
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {description}
          </motion.p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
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

          <div className="mt-10 grid grid-cols-2 gap-3 border-t border-border pt-6 sm:max-w-md">
            {regions.map((item) => (
              <div
                key={item.region}
                className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2 text-xs"
              >
                <span className="truncate text-muted-foreground">{item.region}</span>
                <span className="ml-2 shrink-0 font-mono font-medium text-brand">
                  {item.latency}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Canvas2D Dotted Globe */}
        <div className="lg:col-span-6">
          <div
            ref={containerRef}
            className="relative mx-auto aspect-square w-full max-w-[440px]"
          >
            <canvas
              ref={canvasRef}
              className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
              aria-label="Interactive rotating dotted globe showing global edge nodes"
              role="img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroGlobeShowcase;
