"use client";

import { useState } from "react";
import { Radio } from "lucide-react";

export interface WorldRegionHub {
  id: string;
  city: string;
  region: string;
  latency: string;
  x: number;
  y: number;
  status: string;
}

export interface ContentWorldMapProps {
  heading?: string;
  subheading?: string;
  hubs?: WorldRegionHub[];
}

const DEFAULT_HUBS: WorldRegionHub[] = [
  { id: "sfo", city: "San Francisco", region: "North America", latency: "14 ms", x: 145, y: 128, status: "Operational" },
  { id: "nyc", city: "New York", region: "North America", latency: "11 ms", x: 222, y: 118, status: "Operational" },
  { id: "gru", city: "São Paulo", region: "South America", latency: "28 ms", x: 268, y: 238, status: "Operational" },
  { id: "lhr", city: "London", region: "Europe", latency: "12 ms", x: 382, y: 98, status: "Operational" },
  { id: "fra", city: "Frankfurt", region: "Europe", latency: "13 ms", x: 414, y: 104, status: "Operational" },
  { id: "bom", city: "Mumbai", region: "Asia-Pacific", latency: "22 ms", x: 545, y: 168, status: "Operational" },
  { id: "sin", city: "Singapore", region: "Asia-Pacific", latency: "19 ms", x: 605, y: 194, status: "Operational" },
  { id: "hnd", city: "Tokyo", region: "Asia-Pacific", latency: "17 ms", x: 668, y: 132, status: "Operational" },
  { id: "syd", city: "Sydney", region: "Oceania", latency: "24 ms", x: 690, y: 260, status: "Operational" },
];

// Simplified stylized continent outlines (pure SVG paths, zero external deps)
const CONTINENT_SILHOUETTES = [
  "M 70 68 L 195 62 L 245 100 L 235 142 L 192 162 L 175 182 L 138 158 L 95 128 Z", // N America
  "M 218 184 L 278 192 L 302 238 L 266 292 L 235 288 L 214 230 Z", // S America
  "M 358 66 L 448 64 L 468 106 L 430 124 L 366 122 Z", // Europe
  "M 372 132 L 456 134 L 478 192 L 442 268 L 398 258 L 364 188 Z", // Africa
  "M 462 66 L 680 62 L 708 118 L 656 168 L 580 184 L 515 166 L 468 124 Z", // Asia
  "M 638 228 L 722 232 L 728 278 L 648 282 Z", // Australia
];

export function ContentWorldMap({
  heading = "Live edge presence across nine global hubs",
  subheading = "Select any glowing pin to inspect regional latency and operational status.",
  hubs = DEFAULT_HUBS,
}: ContentWorldMapProps) {
  const [activeId, setActiveId] = useState(hubs[3]?.id ?? hubs[0].id);
  const activeHub = hubs.find((h) => h.id === activeId) ?? hubs[0];

  return (
    <section className="w-full bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-medium tracking-wider text-brand uppercase">
              Infrastructure Map
            </p>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              {heading}
            </h2>
            <p className="text-sm text-muted-foreground sm:text-base">
              {subheading}
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-xs">
            <Radio className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            <div>
              <p className="font-semibold text-card-foreground">
                {activeHub.city} · <span className="tabular-nums text-brand">{activeHub.latency}</span>
              </p>
              <p className="text-muted-foreground">
                {activeHub.region} — {activeHub.status}
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-border bg-card p-4 sm:p-6">
          <svg
            viewBox="0 0 780 340"
            className="h-auto w-full"
            role="img"
            aria-label="Interactive stylized world map with clickable edge network pins"
          >
            {/* Subtle grid lines */}
            <g className="stroke-border/50" strokeWidth="1" strokeDasharray="3 5">
              {[85, 170, 255].map((y) => (
                <line key={`h-${y}`} x1="24" y1={y} x2="756" y2={y} />
              ))}
              {[195, 390, 585].map((x) => (
                <line key={`v-${x}`} x1={x} y1="24" x2={x} y2="316" />
              ))}
            </g>

            {/* Stylized continents */}
            <g className="fill-muted stroke-border" strokeWidth="1">
              {CONTINENT_SILHOUETTES.map((d) => (
                <path key={d} d={d} strokeLinejoin="round" />
              ))}
            </g>

            {/* Route arcs radiating from active hub */}
            <g className="stroke-brand/35" strokeWidth="1.2" fill="none">
              {hubs
                .filter((h) => h.id !== activeHub.id)
                .map((h) => {
                  const mx = (activeHub.x + h.x) / 2;
                  const my = Math.min(activeHub.y, h.y) - 28;
                  return (
                    <path
                      key={`arc-${h.id}`}
                      d={`M ${activeHub.x} ${activeHub.y} Q ${mx} ${my} ${h.x} ${h.y}`}
                    />
                  );
                })}
            </g>

            {/* Interactive hub pins */}
            {hubs.map((hub) => {
              const selected = hub.id === activeHub.id;
              return (
                <g
                  key={hub.id}
                  onClick={() => setActiveId(hub.id)}
                  onMouseEnter={() => setActiveId(hub.id)}
                  className="cursor-pointer"
                >
                  {selected ? (
                    <circle
                      cx={hub.x}
                      cy={hub.y}
                      r="14"
                      className="fill-brand/20"
                    />
                  ) : null}
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r={selected ? "6" : "4.5"}
                    className={selected ? "fill-brand" : "fill-foreground/70 hover:fill-brand"}
                  />
                  <text
                    x={hub.x}
                    y={hub.y - 12}
                    textAnchor="middle"
                    className={`font-sans text-[10px] font-medium ${
                      selected ? "fill-foreground" : "fill-muted-foreground/80"
                    }`}
                  >
                    {hub.city}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}

export default ContentWorldMap;
