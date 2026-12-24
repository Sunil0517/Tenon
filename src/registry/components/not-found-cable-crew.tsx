"use client";

import { useState } from "react";
import { RotateCcw, Home, Unplug, Check } from "lucide-react";

export interface NotFoundCableCrewProps {
  code?: string;
  heading?: string;
  message?: string;
  homeHref?: string;
}

export function NotFoundCableCrew({
  code = "404",
  heading = "Looks like someone tripped over the patch cable",
  message = "This route isn't connected right now. Re-seat the link below or head straight back home.",
  homeHref = "/",
}: NotFoundCableCrewProps) {
  const [pluggedIn, setPluggedIn] = useState(false);

  return (
    <section className="flex min-h-[520px] w-full flex-col items-center justify-center bg-background px-6 py-16 text-foreground">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        {/* Interactive cable SVG */}
        <div className="relative mb-8 w-full max-w-md rounded-2xl border border-border bg-card p-6">
          <svg
            viewBox="0 0 360 110"
            className="h-24 w-full"
            role="img"
            aria-label={pluggedIn ? "Patch cable connected" : "Patch cable disconnected"}
          >
            {/* Left wall jack */}
            <rect x="18" y="34" width="38" height="42" rx="8" className="fill-muted stroke-border" strokeWidth="2" />
            <circle cx="37" cy="55" r="7" className={pluggedIn ? "fill-emerald-500" : "fill-brand"} />
            {/* Right socket */}
            <rect x="304" y="34" width="38" height="42" rx="8" className="fill-muted stroke-border" strokeWidth="2" />
            <circle cx="323" cy="55" r="7" className={pluggedIn ? "fill-emerald-500" : "fill-muted-foreground/30"} />

            {/* Cable path */}
            <path
              d={
                pluggedIn
                  ? "M 56 55 C 120 55, 240 55, 304 55"
                  : "M 56 55 C 115 55, 130 92, 168 88"
              }
              fill="none"
              strokeWidth="6"
              strokeLinecap="round"
              className={`transition-all duration-500 ${pluggedIn ? "stroke-emerald-500" : "stroke-foreground"}`}
            />
            {!pluggedIn ? (
              <path
                d="M 304 55 C 250 55, 232 22, 198 30"
                fill="none"
                strokeWidth="6"
                strokeLinecap="round"
                className="stroke-muted-foreground/60"
              />
            ) : null}

            {/* Plug tips */}
            {!pluggedIn ? (
              <>
                <rect x="164" y="79" width="18" height="16" rx="4" className="fill-brand" />
                <rect x="182" y="22" width="18" height="16" rx="4" className="fill-muted-foreground/70" />
              </>
            ) : null}
          </svg>

          <button
            type="button"
            onClick={() => setPluggedIn((prev) => !prev)}
            className={`mt-2 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
              pluggedIn
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                : "border-border bg-muted text-foreground hover:border-brand"
            }`}
          >
            {pluggedIn ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Signal restored — try again
              </>
            ) : (
              <>
                <Unplug className="h-3.5 w-3.5" aria-hidden="true" />
                Reconnect patch cable
              </>
            )}
          </button>
        </div>

        <p className="font-mono text-sm font-semibold tracking-[0.25em] text-brand">
          ERROR {code}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          {heading}
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          {message}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={homeHref}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Back to home
          </a>
          <button
            type="button"
            onClick={() => setPluggedIn(false)}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset state
          </button>
        </div>
      </div>
    </section>
  );
}

export default NotFoundCableCrew;
