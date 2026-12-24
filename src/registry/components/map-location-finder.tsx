"use client";

import { useState } from "react";
import { MapPin, Clock, Phone, Search, ArrowUpRight } from "lucide-react";

export interface StoreLocation {
  id: string;
  name: string;
  city: string;
  address: string;
  hours: string;
  phone: string;
  coords: { x: number; y: number };
}

export interface MapLocationFinderProps {
  heading?: string;
  locations?: StoreLocation[];
}

const DEFAULT_LOCATIONS: StoreLocation[] = [
  { id: "zur", name: "Zurich Flagship", city: "Zurich", address: "Limmatquai 42, 8001", hours: "Mon–Sat · 09:00–19:00", phone: "+41 44 555 0140", coords: { x: 46, y: 38 } },
  { id: "ber", name: "Berlin Mitte Studio", city: "Berlin", address: "Torstrasse 118, 10119", hours: "Mon–Sat · 10:00–20:00", phone: "+49 30 555 0182", coords: { x: 58, y: 26 } },
  { id: "cph", name: "Copenhagen Showroom", city: "Copenhagen", address: "Bredgade 24, 1260", hours: "Tue–Sat · 10:00–18:00", phone: "+45 33 55 0194", coords: { x: 52, y: 16 } },
  { id: "par", name: "Paris Marais Gallery", city: "Paris", address: "14 Rue Vieille-du-Temple", hours: "Daily · 11:00–19:30", phone: "+33 1 55 50 01 23", coords: { x: 28, y: 48 } },
];

export function MapLocationFinder({
  heading = "Find a showroom near you",
  locations = DEFAULT_LOCATIONS,
}: MapLocationFinderProps) {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(locations[0]?.id ?? "");

  const norm = query.trim().toLowerCase();
  const filtered = locations.filter(
    (loc) =>
      norm === "" ||
      loc.name.toLowerCase().includes(norm) ||
      loc.city.toLowerCase().includes(norm) ||
      loc.address.toLowerCase().includes(norm),
  );

  const active = locations.find((l) => l.id === selectedId) ?? filtered[0] ?? locations[0];

  return (
    <section className="w-full bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-8 text-3xl font-semibold tracking-tight md:text-4xl">
          {heading}
        </h2>

        <div className="grid overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-12">
          {/* Sidebar list */}
          <div className="flex flex-col border-b border-border lg:col-span-5 lg:border-r lg:border-b-0">
            <div className="border-b border-border p-4">
              <label className="relative flex items-center">
                <span className="sr-only">Search city or showroom</span>
                <Search className="pointer-events-none absolute left-3 h-4 w-4 text-muted-foreground" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search city or address…"
                  className="h-10 w-full rounded-xl border border-border bg-background pr-4 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:outline-none"
                />
              </label>
            </div>

            <div className="divide-y divide-border">
              {filtered.length === 0 ? (
                <p className="p-6 text-sm text-muted-foreground">
                  No showrooms match &ldquo;{query}&rdquo;.
                </p>
              ) : (
                filtered.map((loc) => {
                  const isSelected = loc.id === active?.id;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => setSelectedId(loc.id)}
                      className={`flex w-full flex-col gap-1.5 px-5 py-4 text-left transition-colors ${
                        isSelected ? "bg-brand/8" : "hover:bg-muted/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-card-foreground">
                          {loc.name}
                        </span>
                        <span className="text-[11px] font-medium text-brand">
                          {loc.city}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground">{loc.address}</span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {loc.hours}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Stylized interactive map canvas */}
          <div className="relative min-h-[340px] bg-muted/40 lg:col-span-7">
            {/* Abstract street grid SVG */}
            <svg
              viewBox="0 0 100 70"
              preserveAspectRatio="none"
              className="h-full w-full opacity-60"
              aria-hidden="true"
            >
              <g className="stroke-border" strokeWidth="0.35">
                {[12, 24, 36, 48, 60].map((y) => (
                  <line key={`hy-${y}`} x1="0" y1={y} x2="100" y2={y} />
                ))}
                {[15, 30, 45, 60, 75, 90].map((x) => (
                  <line key={`vx-${x}`} x1={x} y1="0" x2={x} y2="70" />
                ))}
              </g>
              <path
                d="M 0 54 C 24 44, 48 42, 74 28 C 84 22, 92 16, 100 12"
                fill="none"
                className="stroke-brand/25"
                strokeWidth="1.2"
              />
            </svg>

            {/* Pins */}
            {locations.map((loc) => {
              const isSelected = loc.id === active?.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setSelectedId(loc.id)}
                  aria-label={`Select ${loc.name}`}
                  style={{ left: `${loc.coords.x}%`, top: `${loc.coords.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium shadow-md transition-all ${
                    isSelected
                      ? "z-20 scale-110 border-brand bg-brand text-brand-foreground"
                      : "z-10 border-border bg-card text-foreground hover:border-brand"
                  }`}
                >
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  {loc.city}
                </button>
              );
            })}

            {/* Selected card overlay */}
            {active ? (
              <div className="absolute right-4 bottom-4 left-4 flex flex-col justify-between gap-3 rounded-2xl border border-border bg-background/95 p-4 shadow-lg backdrop-blur-sm sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-semibold text-foreground">{active.name}</p>
                  <p className="text-xs text-muted-foreground">{active.address}</p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <Phone className="h-3 w-3" aria-hidden="true" />
                    {active.phone}
                  </p>
                </div>
                <a
                  href={`#directions-${active.id}`}
                  className="inline-flex shrink-0 items-center justify-center gap-1 rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Directions
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export default MapLocationFinder;
