"use client";

import { useState } from "react";
import { Home, RefreshCw } from "lucide-react";

export interface NotFoundCodeWheelProps {
  heading?: string;
  description?: string;
  homeHref?: string;
}

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

export function NotFoundCodeWheel({
  heading = "Wrong combination",
  description = "You dialed a route that doesn't exist in this workspace. Spin the tumblers or jump back to the dashboard.",
  homeHref = "/",
}: NotFoundCodeWheelProps) {
  const [wheels, setWheels] = useState<[number, number, number]>([4, 0, 4]);

  function bumpWheel(idx: 0 | 1 | 2, delta: number) {
    setWheels((prev) => {
      const next = [...prev] as [number, number, number];
      next[idx] = (next[idx] + delta + 10) % 10;
      return next;
    });
  }

  const isTarget = wheels[0] === 2 && wheels[1] === 0 && wheels[2] === 0;

  return (
    <section className="flex min-h-[520px] w-full flex-col items-center justify-center bg-background px-6 py-16 text-foreground">
      <div className="mx-auto flex w-full max-w-xl flex-col items-center text-center">
        <div className="mb-8 flex items-center gap-3 sm:gap-4" role="group" aria-label="Status code tumbler wheels">
          {([0, 1, 2] as const).map((slot) => (
            <div
              key={slot}
              className="flex w-20 flex-col items-center overflow-hidden rounded-2xl border border-border bg-card shadow-sm sm:w-24"
            >
              <button
                type="button"
                aria-label={`Increment digit ${slot + 1}`}
                onClick={() => bumpWheel(slot, 1)}
                className="w-full border-b border-border py-2 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                ▲
              </button>
              <div className="flex h-20 w-full items-center justify-center font-mono text-4xl font-bold tabular-nums sm:h-24 sm:text-5xl">
                <span className={isTarget ? "text-emerald-600 dark:text-emerald-400" : "text-foreground"}>
                  {DIGITS[wheels[slot]]}
                </span>
              </div>
              <button
                type="button"
                aria-label={`Decrement digit ${slot + 1}`}
                onClick={() => bumpWheel(slot, -1)}
                className="w-full border-t border-border py-2 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                ▼
              </button>
            </div>
          ))}
        </div>

        <p className={`text-xs font-medium tracking-wider uppercase ${isTarget ? "text-emerald-600 dark:text-emerald-400" : "text-brand"}`}>
          {isTarget ? "HTTP 200 — Nice try!" : "Hint: try dialing 200"}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          {heading}
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={homeHref}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Return home
          </a>
          <button
            type="button"
            onClick={() => setWheels([4, 0, 4])}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Reset to 404
          </button>
        </div>
      </div>
    </section>
  );
}

export default NotFoundCodeWheel;
