"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Clock, Globe, Mail, MapPin, Phone } from "lucide-react";

export interface StudioLocation {
  id: string;
  city: string;
  region: string;
  label: string;
  address: string;
  hours: string;
  timezone: string;
  phone: string;
  email: string;
  coordinates: string;
  mapX: number;
  mapY: number;
}

export interface ContentMapLocationProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  locations?: StudioLocation[];
  className?: string;
}

const DEFAULT_LOCATIONS: StudioLocation[] = [
  {
    id: "portland",
    city: "Portland",
    region: "United States",
    label: "Headquarters",
    address: "420 NW Flanders St, Suite 300, Portland, OR 97209",
    hours: "Mon–Fri · 09:00 – 17:30",
    timezone: "PST (UTC-8)",
    phone: "+1 (503) 555-0194",
    email: "portland@meridian.design",
    coordinates: "45.5256° N, 122.6750° W",
    mapX: 162,
    mapY: 138,
  },
  {
    id: "lisbon",
    city: "Lisbon",
    region: "Portugal",
    label: "Product Studio",
    address: "Rua do Alecrim 64, 1200-018 Lisboa",
    hours: "Mon–Fri · 09:30 – 18:00",
    timezone: "WET (UTC+0)",
    phone: "+351 21 555 0148",
    email: "lisbon@meridian.design",
    coordinates: "38.7099° N, 9.1449° W",
    mapX: 378,
    mapY: 162,
  },
  {
    id: "copenhagen",
    city: "Copenhagen",
    region: "Denmark",
    label: "Systems Lab",
    address: "Bredgade 45, 1260 København K",
    hours: "Mon–Fri · 09:00 – 17:00",
    timezone: "CET (UTC+1)",
    phone: "+45 33 55 01 82",
    email: "copenhagen@meridian.design",
    coordinates: "55.6837° N, 12.5902° E",
    mapX: 432,
    mapY: 112,
  },
  {
    id: "tokyo",
    city: "Tokyo",
    region: "Japan",
    label: "APAC Office",
    address: "2-14-8 Aoyama, Minato-ku, Tokyo 107-0062",
    hours: "Mon–Fri · 10:00 – 18:30",
    timezone: "JST (UTC+9)",
    phone: "+81 3 5555 0176",
    email: "tokyo@meridian.design",
    coordinates: "35.6646° N, 139.7124° E",
    mapX: 668,
    mapY: 158,
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function ContentMapLocation({
  eyebrow = "Global Studios",
  heading = "Four workshops, one shared cadence",
  subtitle = "Select a city card or click any marker on the coordinate grid to inspect local address details, studio hours, and contact lines.",
  locations = DEFAULT_LOCATIONS,
  className = "",
}: ContentMapLocationProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const [activeId, setActiveId] = useState<string>(locations[0]?.id ?? "");

  const activeLocation =
    locations.find((loc) => loc.id === activeId) ?? locations[0];

  if (!activeLocation) return null;

  return (
    <section
      className={`w-full bg-background py-20 text-foreground sm:py-24 ${className}`}
      aria-labelledby="map-location-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">
            {eyebrow}
          </p>
          <h2
            id="map-location-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col gap-3 lg:col-span-4">
            {locations.map((loc) => {
              const isActive = loc.id === activeLocation.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveId(loc.id)}
                  className={`flex flex-col rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isActive
                      ? "border-brand bg-card shadow-xs"
                      : "border-border bg-card/50 hover:border-foreground/25 hover:bg-card"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-base font-semibold tracking-tight text-card-foreground">
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          isActive ? "bg-brand" : "bg-muted-foreground/40"
                        }`}
                        aria-hidden="true"
                      />
                      {loc.city}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                      {loc.label}
                    </span>
                  </div>
                  <p className="mt-1.5 pl-4 text-xs text-muted-foreground">
                    {loc.region} &middot; {loc.timezone}
                  </p>
                  <p className="mt-2 pl-4 font-mono text-[11px] tabular-nums text-muted-foreground/90">
                    {loc.coordinates}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card lg:col-span-8">
            <div className="relative flex-1 overflow-hidden bg-muted/40">
              <svg
                viewBox="0 0 800 320"
                className="block h-full w-full min-h-[260px]"
                role="img"
                aria-label="Stylized studio location coordinate map"
              >
                <defs>
                  <pattern
                    id="tenon-map-grid"
                    width="40"
                    height="40"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.7"
                      className="text-border"
                    />
                  </pattern>
                </defs>

                <rect width="800" height="320" fill="url(#tenon-map-grid)" />

                {/* Subtle latitude / longitude reference arcs */}
                <line
                  x1="0"
                  y1="160"
                  x2="800"
                  y2="160"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                  className="text-foreground/15"
                />
                <line
                  x1="400"
                  y1="0"
                  x2="400"
                  y2="320"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                  className="text-foreground/15"
                />

                {/* Minimal geometric continental silhouettes */}
                <g className="fill-foreground/[0.07] stroke-border" strokeWidth="1">
                  {/* North America */}
                  <path d="M 80 78 L 220 70 L 258 124 L 225 186 L 166 212 L 138 176 L 96 144 Z" />
                  {/* South America */}
                  <path d="M 206 218 L 254 224 L 270 278 L 236 306 L 210 264 Z" />
                  {/* Europe */}
                  <path d="M 358 84 L 468 78 L 486 138 L 438 168 L 368 170 Z" />
                  {/* Africa */}
                  <path d="M 378 184 L 468 182 L 492 254 L 444 298 L 392 246 Z" />
                  {/* Asia */}
                  <path d="M 488 76 L 672 86 L 716 144 L 664 196 L 564 202 L 498 158 Z" />
                  {/* Australia */}
                  <path d="M 632 230 L 708 230 L 720 274 L 650 282 Z" />
                </g>

                {/* Subtle connection arcs from active location */}
                {locations
                  .filter((loc) => loc.id !== activeLocation.id)
                  .map((loc) => {
                    const midX = (activeLocation.mapX + loc.mapX) / 2;
                    const midY =
                      Math.min(activeLocation.mapY, loc.mapY) - 28;
                    return (
                      <path
                        key={loc.id}
                        d={`M ${activeLocation.mapX} ${activeLocation.mapY} Q ${midX} ${midY} ${loc.mapX} ${loc.mapY}`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.1"
                        strokeDasharray="3 4"
                        className="text-brand/45"
                      />
                    );
                  })}

                {/* Interactive marker pins */}
                {locations.map((loc) => {
                  const isActive = loc.id === activeLocation.id;
                  return (
                    <g
                      key={loc.id}
                      transform={`translate(${loc.mapX}, ${loc.mapY})`}
                      onClick={() => setActiveId(loc.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${loc.city} studio`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveId(loc.id);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      {isActive && (
                        <motion.circle
                          cx={0}
                          cy={0}
                          r={16}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          className="text-brand"
                          initial={
                            prefersReduced
                              ? { scale: 1, opacity: 0.45 }
                              : { scale: 0.55, opacity: 0.85 }
                          }
                          animate={
                            prefersReduced
                              ? { scale: 1, opacity: 0.45 }
                              : { scale: [0.65, 1.45], opacity: [0.8, 0] }
                          }
                          transition={
                            prefersReduced
                              ? { duration: 0 }
                              : {
                                  duration: 2.1,
                                  repeat: Number.POSITIVE_INFINITY,
                                  ease: "easeOut",
                                }
                          }
                        />
                      )}
                      <circle
                        cx={0}
                        cy={0}
                        r={isActive ? 7 : 5}
                        className={
                          isActive
                            ? "fill-brand stroke-background"
                            : "fill-foreground/60 stroke-background hover:fill-brand"
                        }
                        strokeWidth={2}
                      />
                      <text
                        x={0}
                        y={-14}
                        textAnchor="middle"
                        className={`font-mono text-[10px] font-medium ${
                          isActive ? "fill-foreground" : "fill-muted-foreground"
                        }`}
                      >
                        {loc.city}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-md border border-border bg-card/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground backdrop-blur-xs">
                <Globe className="h-3 w-3 text-brand" aria-hidden="true" />
                Coordinate Grid View
              </div>
            </div>

            <div className="border-t border-border bg-card p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLocation.id}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                  transition={{ duration: prefersReduced ? 0 : 0.22, ease: EASE_OUT }}
                  className="grid gap-5 sm:grid-cols-2"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-brand/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-brand">
                        {activeLocation.label}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                        {activeLocation.coordinates}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-card-foreground">
                      {activeLocation.city}, {activeLocation.region}
                    </h3>
                    <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <span>{activeLocation.address}</span>
                    </p>
                  </div>

                  <div className="flex flex-col justify-center gap-2.5 text-sm sm:border-l sm:border-border sm:pl-6">
                    <p className="flex items-center gap-2.5 text-muted-foreground">
                      <Clock className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                      <span>
                        {activeLocation.hours} ({activeLocation.timezone})
                      </span>
                    </p>
                    <p className="flex items-center gap-2.5 text-muted-foreground">
                      <Phone className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                      <span className="font-mono text-xs tabular-nums text-foreground">
                        {activeLocation.phone}
                      </span>
                    </p>
                    <p className="flex items-center gap-2.5 text-muted-foreground">
                      <Mail className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                      <a
                        href={`mailto:${activeLocation.email}`}
                        className="font-mono text-xs text-brand hover:underline"
                      >
                        {activeLocation.email}
                      </a>
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContentMapLocation;
