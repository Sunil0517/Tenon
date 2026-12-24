"use client";

import { useEffect, useRef } from "react";
import { Globe, Activity, Zap, ShieldCheck } from "lucide-react";

export interface GlobeHubMetric {
  label: string;
  value: string;
  icon: "globe" | "activity" | "zap" | "shield";
}

export interface ContentGlobeNetworkProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  metrics?: GlobeHubMetric[];
}

const DEFAULT_METRICS: GlobeHubMetric[] = [
  { label: "Edge regions", value: "38", icon: "globe" },
  { label: "Median latency", value: "21 ms", icon: "zap" },
  { label: "Uptime (365d)", value: "99.99%", icon: "activity" },
  { label: "DDoS mitigation", value: "Automatic", icon: "shield" },
];

function renderMetricIcon(icon: GlobeHubMetric["icon"]) {
  const cls = "h-4 w-4 text-brand";
  switch (icon) {
    case "globe":
      return <Globe className={cls} aria-hidden="true" />;
    case "activity":
      return <Activity className={cls} aria-hidden="true" />;
    case "zap":
      return <Zap className={cls} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
  }
}

export function ContentGlobeNetwork({
  eyebrow = "Global Network",
  heading = "Routed close to every user, everywhere",
  description = "Requests automatically terminate at the nearest regional edge node with encrypted mesh replication across continents.",
  metrics = DEFAULT_METRICS,
}: ContentGlobeNetworkProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let angle = 0;

    // Precompute deterministic Fibonacci sphere points
    const count = 320;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const points = Array.from({ length: count }, (_, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      return {
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
        isHub: i % 29 === 0,
      };
    });

    const size = 380;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const draw = () => {
      ctx.clearRect(0, 0, size, size);
      const isDark = document.documentElement.classList.contains("dark");
      const cx = size / 2;
      const cy = size / 2;
      const r = 148;

      // Soft outer halo ring
      ctx.strokeStyle = isDark ? "rgba(255,255,255,0.08)" : "rgba(24,24,27,0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, r + 14, 0, Math.PI * 2);
      ctx.stroke();

      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const hubs: { sx: number; sy: number; z: number }[] = [];

      const projected = points.map((p) => {
        const rx = p.x * cosA - p.z * sinA;
        const rz = p.x * sinA + p.z * cosA;
        const sx = cx + rx * r;
        const sy = cy + p.y * r;
        if (p.isHub && rz > -0.15) hubs.push({ sx, sy, z: rz });
        return { sx, sy, z: rz, isHub: p.isHub };
      });

      // Draw faint connection arcs between visible hubs
      ctx.strokeStyle = "rgba(99,102,241,0.35)";
      ctx.lineWidth = 1.1;
      for (let i = 0; i < hubs.length; i += 1) {
        const a = hubs[i];
        const b = hubs[(i + 1) % hubs.length];
        if (!a || !b) continue;
        const mx = (a.sx + b.sx) / 2;
        const my = (a.sy + b.sy) / 2 - 22;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.quadraticCurveTo(mx, my, b.sx, b.sy);
        ctx.stroke();
      }

      // Draw sphere dots
      projected.sort((a, b) => a.z - b.z);
      for (const p of projected) {
        const depth = (p.z + 1) / 2;
        if (p.isHub) {
          ctx.fillStyle = `rgba(99,102,241,${0.35 + depth * 0.65})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 3.6 + depth * 1.4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = isDark
            ? `rgba(228,228,231,${0.08 + depth * 0.5})`
            : `rgba(24,24,27,${0.08 + depth * 0.45})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 1.1 + depth * 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        angle += 0.0045;
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="w-full bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <p className="text-xs font-medium tracking-wider text-brand uppercase">
            {eyebrow}
          </p>
          <h2 className="text-3xl leading-tight font-semibold tracking-tight md:text-4xl lg:text-5xl">
            {heading}
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            {metrics.map((m) => (
              <div key={m.label} className="rounded-2xl border border-border bg-card p-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  {renderMetricIcon(m.icon)}
                  <span>{m.label}</span>
                </div>
                <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums text-card-foreground">
                  {m.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center lg:col-span-6">
          <div className="relative flex items-center justify-center rounded-full border border-border/60 bg-card/40 p-4">
            <canvas
              ref={canvasRef}
              className="h-[300px] w-[300px] sm:h-[380px] sm:w-[380px]"
              role="img"
              aria-label="Rotating dotted 3D globe with connected indigo edge hubs"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContentGlobeNetwork;
