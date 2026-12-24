"use client";

import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Activity, Globe2 } from "lucide-react";

export interface MapHub {
  id: string;
  city: string;
  regionCode: string;
  lat: number;
  lon: number;
  latencyMs: number;
  status?: string;
}

export interface MapRoute {
  from: string;
  to: string;
}

export interface DottedWorldMapProps {
  /** Section eyebrow text. */
  eyebrow?: string;
  /** Section title heading. */
  title?: string;
  /** Supporting caption under the heading. */
  description?: string;
  /** Global region hub points shown on the dotted map. */
  hubs?: MapHub[];
  /** Arched connection routes referencing hub ids. */
  routes?: MapRoute[];
  /** Longitude/latitude spacing in degrees between matrix dots. */
  dotSpacingDeg?: number;
  /** Whether to render the top header bar. */
  showHeader?: boolean;
  /** Additional class names applied to the outer container. */
  className?: string;
}

const DEFAULT_HUBS: MapHub[] = [
  { id: "sea", city: "Seattle", regionCode: "us-west-2", lat: 47.6, lon: -122.3, latencyMs: 11, status: "Healthy" },
  { id: "iad", city: "Ashburn", regionCode: "us-east-1", lat: 39.0, lon: -77.5, latencyMs: 14, status: "Healthy" },
  { id: "gru", city: "São Paulo", regionCode: "sa-east-1", lat: -23.5, lon: -46.6, latencyMs: 27, status: "Healthy" },
  { id: "dub", city: "Dublin", regionCode: "eu-west-1", lat: 53.3, lon: -6.2, latencyMs: 18, status: "Healthy" },
  { id: "fra", city: "Frankfurt", regionCode: "eu-central-1", lat: 50.1, lon: 8.7, latencyMs: 16, status: "Healthy" },
  { id: "sin", city: "Singapore", regionCode: "ap-southeast-1", lat: 1.35, lon: 103.8, latencyMs: 22, status: "Healthy" },
  { id: "nrt", city: "Tokyo", regionCode: "ap-northeast-1", lat: 35.7, lon: 139.7, latencyMs: 19, status: "Healthy" },
  { id: "syd", city: "Sydney", regionCode: "ap-southeast-2", lat: -33.9, lon: 151.2, latencyMs: 29, status: "Healthy" },
];

const DEFAULT_ROUTES: MapRoute[] = [
  { from: "sea", to: "iad" },
  { from: "iad", to: "dub" },
  { from: "iad", to: "gru" },
  { from: "dub", to: "fra" },
  { from: "fra", to: "sin" },
  { from: "sin", to: "nrt" },
  { from: "sin", to: "syd" },
  { from: "sea", to: "nrt" },
];

const CONTINENT_SILHOUETTES: Array<Array<[number, number]>> = [
  // North America
  [
    [-168, 66], [-145, 70], [-122, 71], [-94, 70], [-78, 64], [-60, 52],
    [-68, 44], [-75, 36], [-80, 26], [-84, 30], [-97, 25], [-92, 18],
    [-82, 9], [-78, 12], [-88, 15], [-105, 20], [-115, 32], [-125, 48],
    [-138, 59], [-162, 56],
  ],
  // Greenland
  [[-52, 60], [-42, 62], [-22, 72], [-28, 81], [-56, 80], [-62, 70]],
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
  // Maritime SE Asia
  [[96, 5], [108, -6], [120, -8], [118, -2], [104, 2]],
  [[132, -2], [149, -6], [148, -10], [136, -6]],
];

const VIEW_WIDTH = 960;
const VIEW_HEIGHT = 460;

function project(lat: number, lon: number): { x: number; y: number } {
  const x = ((lon + 180) / 360) * VIEW_WIDTH;
  const clampedLat = Math.max(-62, Math.min(82, lat));
  const y = ((82 - clampedLat) / 144) * VIEW_HEIGHT;
  return { x, y };
}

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

export function DottedWorldMap({
  eyebrow = "Worldwide Mesh",
  title = "Connected across eight active edge zones",
  description = "Hover any regional node to inspect live route hops and median round-trip latency.",
  hubs = DEFAULT_HUBS,
  routes = DEFAULT_ROUTES,
  dotSpacingDeg = 4.6,
  showHeader = true,
  className = "",
}: DottedWorldMapProps) {
  const prefersReduced = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>("fra");

  const dots = useMemo(() => {
    const result: Array<{ x: number; y: number }> = [];
    const step = Math.max(3.5, Math.min(8, dotSpacingDeg));
    for (let lat = -58; lat <= 78; lat += step) {
      for (let lon = -176; lon <= 176; lon += step) {
        let onLand = false;
        for (let i = 0; i < CONTINENT_SILHOUETTES.length; i++) {
          if (pointInPolygon(lon, lat, CONTINENT_SILHOUETTES[i])) {
            onLand = true;
            break;
          }
        }
        if (onLand) {
          result.push(project(lat, lon));
        }
      }
    }
    return result;
  }, [dotSpacingDeg]);

  const projectedHubs = useMemo(
    () => hubs.map((hub) => ({ ...hub, ...project(hub.lat, hub.lon) })),
    [hubs]
  );

  const hubById = useMemo(() => {
    const map = new Map<string, (typeof projectedHubs)[number]>();
    for (const h of projectedHubs) map.set(h.id, h);
    return map;
  }, [projectedHubs]);

  const computedRoutes = useMemo(() => {
    return routes
      .map((route, index) => {
        const a = hubById.get(route.from);
        const b = hubById.get(route.to);
        if (!a || !b) return null;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        const cx = (a.x + b.x) / 2;
        const cy = (a.y + b.y) / 2 - Math.min(130, dist * 0.28 + 26);
        const path = `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
        return {
          key: `${route.from}-${route.to}-${index}`,
          from: route.from,
          to: route.to,
          path,
          delay: index * 0.14,
          duration: 2.8 + (index % 3) * 0.55,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [hubById, routes]);

  const hoveredHub = hoveredId ? hubById.get(hoveredId) ?? null : null;

  return (
    <section
      className={`relative overflow-hidden rounded-xl border border-border bg-card p-6 sm:p-8 ${className}`}
    >
      {showHeader && (
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-brand">
              <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
              {eyebrow}
            </span>
            <h2 className="text-balance text-2xl font-semibold tracking-tight text-card-foreground sm:text-3xl">
              {title}
            </h2>
            <p className="max-w-xl text-sm text-muted-foreground">{description}</p>
          </div>
          <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-background/80 px-3 py-1.5 font-mono text-xs text-muted-foreground">
            <Activity className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            <span>{hubs.length} active regions</span>
          </div>
        </div>
      )}

      <div className="relative w-full overflow-hidden rounded-lg border border-border/70 bg-background/70">
        <svg
          viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
          role="img"
          aria-label="Dotted world map displaying animated connection arcs between global regions"
          className="h-auto w-full select-none"
        >
          <defs>
            <linearGradient id="tenon-map-arc" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.18" />
              <stop offset="50%" stopColor="var(--brand)" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.55" />
            </linearGradient>
            <filter id="tenon-map-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle latitude guide hairlines */}
          {[0.25, 0.5, 0.75].map((ratio) => (
            <line
              key={ratio}
              x1={0}
              x2={VIEW_WIDTH}
              y1={VIEW_HEIGHT * ratio}
              y2={VIEW_HEIGHT * ratio}
              stroke="var(--border)"
              strokeDasharray="3 6"
              strokeWidth={0.8}
              opacity={0.7}
            />
          ))}

          {/* Dotted continent matrix */}
          <g fill="var(--muted-foreground)" opacity={0.34}>
            {dots.map((d, idx) => (
              <circle key={idx} cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r={1.85} />
            ))}
          </g>

          {/* Connection arcs */}
          <g fill="none">
            {computedRoutes.map((route) => {
              const active =
                hoveredId === null || route.from === hoveredId || route.to === hoveredId;
              return (
                <g key={route.key}>
                  <motion.path
                    d={route.path}
                    stroke="url(#tenon-map-arc)"
                    strokeWidth={active ? 1.8 : 1}
                    strokeLinecap="round"
                    initial={prefersReduced ? { pathLength: 1, opacity: 0.7 } : { pathLength: 0, opacity: 0 }}
                    animate={{
                      pathLength: 1,
                      opacity: active ? 0.92 : 0.18,
                    }}
                    transition={{
                      pathLength: { duration: 1.05, delay: route.delay, ease: "easeOut" },
                      opacity: { duration: 0.28 },
                    }}
                  />
                  {!prefersReduced && active && (
                    <circle r={2.6} fill="var(--brand)" filter="url(#tenon-map-glow)">
                      <animateMotion
                        dur={`${route.duration}s`}
                        repeatCount="indefinite"
                        path={route.path}
                        begin={`${route.delay}s`}
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </g>

          {/* Region hub pins */}
          {projectedHubs.map((hub) => {
            const isActive = hoveredId === hub.id;
            return (
              <g
                key={hub.id}
                transform={`translate(${hub.x.toFixed(1)}, ${hub.y.toFixed(1)})`}
                onMouseEnter={() => setHoveredId(hub.id)}
                onFocus={() => setHoveredId(hub.id)}
                onClick={() => setHoveredId(hub.id)}
                role="button"
                tabIndex={0}
                aria-label={`${hub.city} (${hub.regionCode}), ${hub.latencyMs}ms`}
                className="cursor-pointer outline-none"
              >
                <circle
                  r={isActive ? 14 : 9}
                  fill="var(--brand)"
                  opacity={isActive ? 0.22 : 0.12}
                  className="transition-all duration-200"
                />
                {!prefersReduced && (
                  <circle
                    r={6}
                    fill="none"
                    stroke="var(--brand)"
                    strokeWidth={1}
                    opacity={isActive ? 0.75 : 0.45}
                  >
                    <animate
                      attributeName="r"
                      from="4"
                      to="17"
                      dur="2.4s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      from="0.65"
                      to="0"
                      dur="2.4s"
                      repeatCount="indefinite"
                    />
                  </circle>
                )}
                <circle
                  r={isActive ? 4.8 : 3.6}
                  fill="var(--brand)"
                  stroke="var(--card)"
                  strokeWidth={1.6}
                />
              </g>
            );
          })}
        </svg>

        {hoveredHub && (
          <motion.div
            key={hoveredHub.id}
            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute bottom-3 left-3 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-border bg-card/92 px-3.5 py-2 text-xs shadow-sm backdrop-blur-md"
          >
            <span className="flex items-center gap-1.5 font-semibold text-card-foreground">
              <span className="h-2 w-2 rounded-full bg-brand" />
              {hoveredHub.city}
            </span>
            <span className="font-mono text-muted-foreground">{hoveredHub.regionCode}</span>
            <span className="rounded bg-brand/10 px-1.5 py-0.5 font-mono text-[11px] font-medium text-brand">
              {hoveredHub.latencyMs}ms p50
            </span>
            {hoveredHub.status && (
              <span className="hidden text-muted-foreground sm:inline">{hoveredHub.status}</span>
            )}
          </motion.div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {hubs.map((hub) => {
          const isActive = hoveredId === hub.id;
          return (
            <button
              key={hub.id}
              type="button"
              onClick={() => setHoveredId(hub.id)}
              onMouseEnter={() => setHoveredId(hub.id)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                isActive
                  ? "border-brand/60 bg-brand/10 text-foreground"
                  : "border-border bg-background/60 text-muted-foreground hover:text-foreground"
              }`}
            >
              {hub.city}
              <span className="ml-1.5 font-mono text-[10px] opacity-75">{hub.latencyMs}ms</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default DottedWorldMap;
