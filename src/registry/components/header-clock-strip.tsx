"use client";

import * as React from "react";
import { ArrowUpRight, Clock } from "lucide-react";

export interface ClockStripNavLink {
  label: string;
  href: string;
}

export interface StudioClockZone {
  city: string;
  timeZone: string;
}

export interface HeaderClockStripProps {
  brandName?: string;
  brandHref?: string;
  statusLabel?: string;
  zones?: StudioClockZone[];
  navLinks?: ClockStripNavLink[];
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
}

const DEFAULT_ZONES: StudioClockZone[] = [
  { city: "NYC", timeZone: "America/New_York" },
  { city: "LDN", timeZone: "Europe/London" },
  { city: "TYO", timeZone: "Asia/Tokyo" },
];

const DEFAULT_NAV_LINKS: ClockStripNavLink[] = [
  { label: "Work", href: "#work" },
  { label: "Practice", href: "#practice" },
  { label: "Journal", href: "#journal" },
  { label: "Contact", href: "#contact" },
];

// Shared module-level tick store for SSR-safe live clocks via useSyncExternalStore.
let currentTimestamp = 0;
let intervalId: ReturnType<typeof setInterval> | null = null;
const listeners = new Set<() => void>();

function emitTick() {
  currentTimestamp = Date.now();
  listeners.forEach((listener) => listener());
}

function subscribeClock(listener: () => void) {
  listeners.add(listener);
  if (intervalId === null && typeof window !== "undefined") {
    currentTimestamp = Date.now();
    intervalId = setInterval(emitTick, 1000);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  };
}

function getClientSnapshot() {
  return currentTimestamp;
}

function getServerSnapshot() {
  return 0;
}

function formatZoneTime(timestamp: number, timeZone: string): string {
  if (timestamp === 0) return "--:--:--";
  try {
    return new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone,
    }).format(new Date(timestamp));
  } catch {
    return "--:--:--";
  }
}

export function HeaderClockStrip({
  brandName = "Meridian",
  brandHref = "#top",
  statusLabel = "Accepting Q1 engagements",
  zones = DEFAULT_ZONES,
  navLinks = DEFAULT_NAV_LINKS,
  ctaLabel = "Book Intro",
  ctaHref = "#contact",
  className = "",
}: HeaderClockStripProps) {
  const timestamp = React.useSyncExternalStore(
    subscribeClock,
    getClientSnapshot,
    getServerSnapshot
  );

  return (
    <header
      className={[
        "w-full overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Live Timezone Clock Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/50 px-5 py-2 text-[11px] font-mono text-muted-foreground sm:px-8">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400"
          />
          <span className="font-sans text-[11px] font-medium tracking-wide text-foreground">
            {statusLabel}
          </span>
        </div>

        <div
          className="flex flex-wrap items-center gap-x-5 gap-y-1"
          aria-label="Studio local times"
        >
          <Clock className="hidden h-3 w-3 text-muted-foreground sm:inline-block" aria-hidden="true" />
          {zones.map((zone) => (
            <div key={zone.city} className="inline-flex items-center gap-1.5 tabular-nums">
              <span className="tracking-widest text-muted-foreground">{zone.city}</span>
              <time className="text-foreground" dateTime={timestamp > 0 ? new Date(timestamp).toISOString() : undefined}>
                {formatZoneTime(timestamp, zone.timeZone)}
              </time>
            </div>
          ))}
        </div>
      </div>

      {/* Main Studio Header Row */}
      <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a
          href={brandHref}
          className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span
            aria-hidden="true"
            className="grid h-6 w-6 place-items-center rounded-md bg-primary text-[10px] font-mono font-bold text-primary-foreground"
          >
            {brandName.slice(0, 1).toUpperCase()}
          </span>
          <span>{brandName}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={ctaHref}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {ctaLabel}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Compact mobile nav bar */}
      <nav
        aria-label="Mobile primary"
        className="flex items-center gap-5 overflow-x-auto border-t border-border px-5 py-2.5 md:hidden"
      >
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="shrink-0 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default HeaderClockStrip;
