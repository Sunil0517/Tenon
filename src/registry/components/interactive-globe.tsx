"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Globe, Radio } from "lucide-react";

export interface GlobeHub {
  id: string;
  city: string;
  region: string;
  lat: number;
  lon: number;
  latencyMs: number;
}

export interface GlobeConnection {
  from: string;
  to: string;
}

export interface InteractiveGlobeProps {
  /** Network hub markers placed on the rotating 3D sphere. */
  hubs?: GlobeHub[];
  /** Great-circle arc connections referencing hub ids. */
  connections?: GlobeConnection[];
  /** Section eyebrow displayed beside the globe. */
  eyebrow?: string;
  /** Heading displayed in the info panel. */
  title?: string;
  /** Supporting description displayed in the info panel. */
  description?: string;
  /** Base rotation speed in radians per second. */
  autoRotateSpeed?: number;
  /** Allow drag-to-spin interaction with momentum inertia. */
  interactive?: boolean;
  /** Show the interactive city hub selector list beside the canvas. */
  showLegend?: boolean;
  /** Additional class names applied to the outer container. */
  className?: string;
}

const DEFAULT_HUBS: GlobeHub[] = [
  { id: "sfo", city: "San Francisco", region: "us-west-1", lat: 37.77, lon: -122.42, latencyMs: 12 },
  { id: "nyc", city: "New York", region: "us-east-1", lat: 40.71, lon: -74.01, latencyMs: 16 },
  { id: "gru", city: "São Paulo", region: "sa-east-1", lat: -23.55, lon: -46.63, latencyMs: 28 },
  { id: "lhr", city: "London", region: "eu-west-2", lat: 51.51, lon: -0.13, latencyMs: 19 },
  { id: "fra", city: "Frankfurt", region: "eu-central-1", lat: 50.11, lon: 8.68, latencyMs: 15 },
  { id: "sin", city: "Singapore", region: "ap-southeast-1", lat: 1.35, lon: 103.82, latencyMs: 24 },
  { id: "hnd", city: "Tokyo", region: "ap-northeast-1", lat: 35.68, lon: 139.69, latencyMs: 21 },
  { id: "syd", city: "Sydney", region: "ap-southeast-2", lat: -33.87, lon: 151.21, latencyMs: 31 },
];

const DEFAULT_CONNECTIONS: GlobeConnection[] = [
  { from: "sfo", to: "nyc" },
  { from: "sfo", to: "hnd" },
  { from: "nyc", to: "lhr" },
  { from: "nyc", to: "gru" },
  { from: "lhr", to: "fra" },
  { from: "fra", to: "sin" },
  { from: "sin", to: "hnd" },
  { from: "sin", to: "syd" },
  { from: "sfo", to: "sin" },
];

// Simplified continent polygons [lon, lat] for crisp recognizable landmass stippling.
const CONTINENT_POLYGONS: Array<Array<[number, number]>> = [
  // North America
  [
    [-168, 66], [-145, 70], [-120, 71], [-95, 70], [-78, 64], [-60, 52],
    [-68, 44], [-75, 36], [-80, 26], [-84, 30], [-97, 25], [-92, 18],
    [-82, 9], [-78, 12], [-88, 15], [-105, 20], [-115, 32], [-125, 48],
    [-138, 59], [-162, 56],
  ],
  // Greenland
  [[-52, 60], [-42, 62], [-22, 72], [-28, 82], [-56, 81], [-62, 70]],
  // South America
  [
    [-79, 9], [-68, 11], [-50, 2], [-35, -8], [-40, -23], [-52, -35],
    [-64, -52], [-73, -53], [-75, -36], [-72, -18], [-81, -4],
  ],
  // Europe
  [
    [-9, 37], [-9, 43], [-2, 48], [6, 54], [12, 58], [18, 68],
    [32, 70], [42, 66], [42, 50], [32, 44], [24, 37], [14, 39],
    [4, 42], [-4, 36],
  ],
  // Africa
  [
    [-17, 15], [-12, 29], [0, 36], [12, 37], [32, 31], [43, 12],
    [51, 11], [42, -5], [38, -22], [28, -33], [18, -35], [14, -20],
    [9, 4], [-5, 5], [-16, 11],
  ],
  // Asia
  [
    [28, 42], [44, 42], [58, 52], [68, 68], [98, 74], [136, 72],
    [168, 66], [156, 54], [140, 44], [128, 35], [122, 22], [108, 10],
    [98, 6], [90, 22], [78, 8], [68, 22], [54, 24], [44, 14],
    [35, 30], [28, 36],
  ],
  // Japan
  [[130, 31], [136, 34], [141, 41], [145, 44], [140, 38], [132, 33]],
  // Australia
  [
    [114, -22], [128, -14], [142, -11], [152, -24], [150, -37],
    [138, -36], [124, -34], [114, -30],
  ],
  // Indonesia / PNG hint
  [[96, 5], [108, -6], [120, -8], [118, -2], [104, 2]],
  [[132, -2], [149, -6], [148, -10], [136, -6]],
];

function pointInPolygon(lon: number, lat: number, poly: Array<[number, number]>): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect =
      yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function isLand(lat: number, lon: number): boolean {
  for (let i = 0; i < CONTINENT_POLYGONS.length; i++) {
    if (pointInPolygon(lon, lat, CONTINENT_POLYGONS[i])) return true;
  }
  return false;
}

function latLonToVec3(lat: number, lon: number): [number, number, number] {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  const x = -Math.sin(phi) * Math.cos(theta);
  const y = Math.cos(phi);
  const z = Math.sin(phi) * Math.sin(theta);
  return [x, y, z];
}

function slerp(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);
  if (omega < 0.001) return a;
  const sinOmega = Math.sin(omega);
  const wA = Math.sin((1 - t) * omega) / sinOmega;
  const wB = Math.sin(t * omega) / sinOmega;
  return [a[0] * wA + b[0] * wB, a[1] * wA + b[1] * wB, a[2] * wA + b[2] * wB];
}

export function InteractiveGlobe({
  hubs = DEFAULT_HUBS,
  connections = DEFAULT_CONNECTIONS,
  eyebrow = "Global Edge Fabric",
  title = "Spin across low-latency compute hubs",
  description = "Drag the globe to inspect regional routing arcs, or pick a city to center its live latency telemetry.",
  autoRotateSpeed = 0.22,
  interactive = true,
  showLegend = true,
  className = "",
}: InteractiveGlobeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeHubId, setActiveHubId] = useState<string>(hubs[0]?.id ?? "");
  const rotationRef = useRef({ rotY: 0.45, rotX: 0.34, velY: 0, velX: 0 });
  const targetRotationRef = useRef<{ rotY: number; rotX: number } | null>(null);
  const activeHubIdRef = useRef(activeHubId);

  useEffect(() => {
    activeHubIdRef.current = activeHubId;
  }, [activeHubId]);

  const activeHub = useMemo(
    () => hubs.find((h) => h.id === activeHubId) ?? hubs[0],
    [activeHubId, hubs]
  );

  // Precompute Fibonacci sphere points and mark continent landmass dots once.
  const sphereDots = useMemo(() => {
    const count = 2100;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const dots: Array<{ x: number; y: number; z: number; land: boolean }> = [];
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;
      const lat = (Math.asin(Math.max(-1, Math.min(1, y))) * 180) / Math.PI;
      const lon = (Math.atan2(z, -x) * 180) / Math.PI - 180;
      const wrappedLon = ((lon + 540) % 360) - 180;
      dots.push({ x, y, z, land: isLand(lat, wrappedLon) });
    }
    return dots;
  }, []);

  const arcCurves = useMemo(() => {
    const hubMap = new Map(hubs.map((h) => [h.id, h]));
    return connections
      .map((conn, idx) => {
        const a = hubMap.get(conn.from);
        const b = hubMap.get(conn.to);
        if (!a || !b) return null;
        const va = latLonToVec3(a.lat, a.lon);
        const vb = latLonToVec3(b.lat, b.lon);
        const dot = Math.max(-1, Math.min(1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2]));
        const angularDist = Math.acos(dot);
        const lift = 0.14 + (angularDist / Math.PI) * 0.24;
        const samples: Array<[number, number, number]> = [];
        const steps = 32;
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const pt = slerp(va, vb, t);
          const elev = 1 + Math.sin(t * Math.PI) * lift;
          samples.push([pt[0] * elev, pt[1] * elev, pt[2] * elev]);
        }
        return { from: a.id, to: b.id, samples, phase: idx * 0.19 };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [connections, hubs]);

  const focusHub = (hub: GlobeHub) => {
    setActiveHubId(hub.id);
    const v = latLonToVec3(hub.lat, hub.lon);
    const rotY = -Math.atan2(v[0], v[2]);
    const rotX = Math.max(-0.95, Math.min(0.95, Math.asin(v[1]) * 0.85));
    targetRotationRef.current = { rotY, rotX };
    rotationRef.current.velX = 0;
    rotationRef.current.velY = 0;
  };

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let isDark = document.documentElement.classList.contains("dark");
    let width = 1;
    let height = 1;
    let dpr = 1;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let rafId = 0;
    let lastTime = performance.now();

    const hubVecs = hubs.map((h) => ({ hub: h, vec: latLonToVec3(h.lat, h.lon) }));

    const project = (
      x: number,
      y: number,
      z: number,
      cosY: number,
      sinY: number,
      cosX: number,
      sinX: number,
      cx: number,
      cy: number,
      radius: number
    ) => {
      const rx = x * cosY + z * sinY;
      const rz1 = -x * sinY + z * cosY;
      const ry = y * cosX - rz1 * sinX;
      const rz = y * sinX + rz1 * cosX;
      const persp = 3.2 / (3.2 - rz * 0.42);
      return { sx: cx + rx * radius * persp, sy: cy - ry * radius * persp, rz };
    };

    const draw = (now: number) => {
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;

      const rot = rotationRef.current;
      if (targetRotationRef.current) {
        const dy = Math.atan2(
          Math.sin(targetRotationRef.current.rotY - rot.rotY),
          Math.cos(targetRotationRef.current.rotY - rot.rotY)
        );
        const dx = targetRotationRef.current.rotX - rot.rotX;
        rot.rotY += dy * 0.09;
        rot.rotX += dx * 0.09;
        if (Math.abs(dy) < 0.004 && Math.abs(dx) < 0.004) {
          targetRotationRef.current = null;
        }
      } else if (!isDragging) {
        rot.rotY += rot.velY;
        rot.rotX = Math.max(-1.05, Math.min(1.05, rot.rotX + rot.velX));
        rot.velY *= 0.93;
        rot.velX *= 0.93;
        if (!prefersReduced) {
          rot.rotY += autoRotateSpeed * dt;
        }
      }

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.42;

      const cosY = Math.cos(rot.rotY);
      const sinY = Math.sin(rot.rotY);
      const cosX = Math.cos(rot.rotX);
      const sinX = Math.sin(rot.rotX);

      // Atmospheric sphere halo.
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.72, cx, cy, radius * 1.24);
      if (isDark) {
        halo.addColorStop(0, "rgba(108, 140, 255, 0.16)");
        halo.addColorStop(0.55, "rgba(108, 140, 255, 0.06)");
        halo.addColorStop(1, "rgba(108, 140, 255, 0)");
      } else {
        halo.addColorStop(0, "rgba(59, 91, 219, 0.10)");
        halo.addColorStop(0.55, "rgba(59, 91, 219, 0.03)");
        halo.addColorStop(1, "rgba(59, 91, 219, 0)");
      }
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.24, 0, Math.PI * 2);
      ctx.fill();

      // Subtle shaded globe base disc.
      const sphereGrad = ctx.createRadialGradient(
        cx - radius * 0.3,
        cy - radius * 0.32,
        radius * 0.1,
        cx,
        cy,
        radius
      );
      if (isDark) {
        sphereGrad.addColorStop(0, "rgba(28, 34, 48, 0.92)");
        sphereGrad.addColorStop(1, "rgba(9, 10, 14, 0.96)");
      } else {
        sphereGrad.addColorStop(0, "rgba(255, 255, 255, 0.96)");
        sphereGrad.addColorStop(1, "rgba(232, 236, 244, 0.92)");
      }
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = isDark ? "rgba(148, 163, 184, 0.18)" : "rgba(71, 85, 105, 0.16)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Render sphere dot lattice (continent stipples brighter than ocean grid).
      for (let i = 0; i < sphereDots.length; i++) {
        const d = sphereDots[i];
        const pt = project(d.x, d.y, d.z, cosY, sinY, cosX, sinX, cx, cy, radius);
        if (pt.rz < -0.15) continue;
        const depthAlpha = Math.max(0.08, (pt.rz + 0.15) / 1.15);
        if (d.land) {
          ctx.fillStyle = isDark
            ? `rgba(186, 202, 245, ${(depthAlpha * 0.72).toFixed(3)})`
            : `rgba(59, 91, 219, ${(depthAlpha * 0.56).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, 1.15 + depthAlpha * 0.9, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = isDark
            ? `rgba(100, 116, 139, ${(depthAlpha * 0.16).toFixed(3)})`
            : `rgba(100, 116, 139, ${(depthAlpha * 0.12).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, 0.85, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Render elevated great-circle connection arcs and traveling signal pulses.
      const tSec = now * 0.001;
      const focusedId = activeHubIdRef.current;

      for (let i = 0; i < arcCurves.length; i++) {
        const arc = arcCurves[i];
        const isHighlighted = arc.from === focusedId || arc.to === focusedId;
        const projected = arc.samples.map((p) =>
          project(p[0], p[1], p[2], cosY, sinY, cosX, sinX, cx, cy, radius)
        );

        ctx.beginPath();
        let started = false;
        for (let s = 0; s < projected.length; s++) {
          const p = projected[s];
          if (p.rz < -0.05) {
            started = false;
            continue;
          }
          if (!started) {
            ctx.moveTo(p.sx, p.sy);
            started = true;
          } else {
            ctx.lineTo(p.sx, p.sy);
          }
        }
        ctx.strokeStyle = isHighlighted
          ? isDark
            ? "rgba(108, 140, 255, 0.88)"
            : "rgba(59, 91, 219, 0.82)"
          : isDark
            ? "rgba(108, 140, 255, 0.30)"
            : "rgba(59, 91, 219, 0.24)";
        ctx.lineWidth = isHighlighted ? 1.8 : 1.05;
        ctx.stroke();

        // Traveling pulse dot along visible arc segment.
        if (!prefersReduced) {
          const progress = (tSec * (isHighlighted ? 0.42 : 0.26) + arc.phase) % 1;
          const idx = Math.floor(progress * (projected.length - 1));
          const pulsePt = projected[idx];
          if (pulsePt && pulsePt.rz > 0.02) {
            ctx.fillStyle = isDark ? "rgba(186, 220, 255, 0.95)" : "rgba(59, 91, 219, 0.95)";
            ctx.beginPath();
            ctx.arc(pulsePt.sx, pulsePt.sy, isHighlighted ? 3.1 : 2.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Render glowing hub city markers.
      for (let i = 0; i < hubVecs.length; i++) {
        const { hub, vec } = hubVecs[i];
        const pt = project(vec[0], vec[1], vec[2], cosY, sinY, cosX, sinX, cx, cy, radius);
        if (pt.rz < -0.02) continue;

        const isSelected = hub.id === focusedId;
        const pulse = prefersReduced ? 0.5 : 0.5 + 0.5 * Math.sin(tSec * 3 + i * 1.4);

        ctx.fillStyle = isDark
          ? `rgba(108, 140, 255, ${(isSelected ? 0.34 + pulse * 0.2 : 0.22).toFixed(3)})`
          : `rgba(59, 91, 219, ${(isSelected ? 0.26 + pulse * 0.16 : 0.16).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, isSelected ? 10 + pulse * 5 : 6.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isSelected ? (isDark ? "#ffffff" : "#1e3a8a") : isDark ? "#93b4ff" : "#3b5bdb";
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, isSelected ? 3.8 : 2.7, 0, Math.PI * 2);
        ctx.fill();

        if (isSelected && pt.rz > 0.15) {
          const label = `${hub.city} · ${hub.latencyMs}ms`;
          ctx.font = "600 11px ui-monospace, SFMono-Regular, Menlo, monospace";
          const tw = ctx.measureText(label).width;
          const bx = pt.sx + 10;
          const by = pt.sy - 20;
          ctx.fillStyle = isDark ? "rgba(17, 19, 24, 0.9)" : "rgba(255, 255, 255, 0.92)";
          ctx.strokeStyle = isDark ? "rgba(108, 140, 255, 0.45)" : "rgba(59, 91, 219, 0.32)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(bx, by, tw + 14, 22, 6);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = isDark ? "#f4f4f5" : "#0f1115";
          ctx.fillText(label, bx + 7, by + 14.5);
        }
      }

      if (!prefersReduced || targetRotationRef.current || isDragging) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const resize = () => {
      width = Math.max(container.clientWidth, 1);
      height = Math.max(container.clientHeight, 1);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!interactive) return;
      isDragging = true;
      targetRotationRef.current = null;
      lastX = event.clientX;
      lastY = event.clientY;
      canvas.setPointerCapture?.(event.pointerId);
      if (prefersReduced && !rafId) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!isDragging) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      rotationRef.current.rotY += dx * 0.0075;
      rotationRef.current.rotX = Math.max(
        -1.05,
        Math.min(1.05, rotationRef.current.rotX + dy * 0.0065)
      );
      rotationRef.current.velY = dx * 0.003;
      rotationRef.current.velX = dy * 0.0022;
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      draw(performance.now());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    canvas.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);

    rafId = window.requestAnimationFrame(draw);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      canvas.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [arcCurves, autoRotateSpeed, hubs, interactive, sphereDots]);

  return (
    <section
      className={`relative overflow-hidden rounded-xl border border-border bg-card p-6 sm:p-8 ${className}`}
    >
      <div
        className={`grid items-center gap-8 ${showLegend ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]" : ""}`}
      >
        {showLegend && (
          <div className="space-y-6">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-brand">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                {eyebrow}
              </span>
              <h2 className="text-balance text-2xl font-semibold tracking-tight text-card-foreground sm:text-3xl">
                {title}
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {hubs.map((hub) => {
                const isSelected = hub.id === activeHub?.id;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => focusHub(hub)}
                    className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left transition-colors ${
                      isSelected
                        ? "border-brand/60 bg-brand/10 text-foreground"
                        : "border-border bg-background/60 text-muted-foreground hover:border-foreground/25 hover:text-foreground"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          isSelected ? "bg-brand" : "bg-muted-foreground/50"
                        }`}
                      />
                      <span className="truncate text-xs font-medium">{hub.city}</span>
                    </span>
                    <span className="ml-2 font-mono text-[11px] tabular-nums opacity-80">
                      {hub.latencyMs}ms
                    </span>
                  </button>
                );
              })}
            </div>

            {activeHub && (
              <div className="flex items-center gap-3 rounded-lg border border-border bg-background/70 px-3.5 py-2.5 text-xs">
                <Radio className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <span className="font-medium text-foreground">{activeHub.city}</span>
                  <span className="mx-1.5 text-muted-foreground">·</span>
                  <span className="font-mono text-muted-foreground">{activeHub.region}</span>
                </div>
                <span className="rounded-full bg-brand/10 px-2 py-0.5 font-mono text-[11px] font-medium text-brand">
                  {activeHub.latencyMs} ms p50
                </span>
              </div>
            )}
          </div>
        )}

        <div
          ref={containerRef}
          className="relative flex min-h-[380px] w-full items-center justify-center sm:min-h-[420px]"
        >
          <canvas
            ref={canvasRef}
            aria-label="Interactive 3D dotted globe showing global compute regions and connection arcs"
            className={`h-full w-full ${interactive ? "cursor-grab active:cursor-grabbing" : ""}`}
          />
          <span className="pointer-events-none absolute bottom-2 right-2 rounded-full border border-border bg-background/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground backdrop-blur-sm">
            Drag to rotate
          </span>
        </div>
      </div>
    </section>
  );
}

export default InteractiveGlobe;
