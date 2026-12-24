"use client";

import { useMemo, useState, useSyncExternalStore, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";

export interface CtaCountdownProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  /** Optional ISO date string (e.g. "2027-01-15T16:00:00Z"). Defaults to 14 days after mount. */
  targetDate?: string;
  buttonLabel?: string;
  spotsLabel?: string;
  successMessage?: string;
  className?: string;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function subscribeToClock(onStoreChange: () => void): () => void {
  const timer = window.setInterval(onStoreChange, 1000);
  return () => window.clearInterval(timer);
}

function getNowSnapshot(): number {
  return Math.floor(Date.now() / 1000) * 1000;
}

function getServerSnapshot(): number | null {
  return null;
}

function computeRemaining(targetMs: number, nowMs: number): TimeRemaining {
  const diff = Math.max(0, targetMs - nowMs);
  if (diff === 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, expired: false };
}

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function CtaCountdown({
  eyebrow = "Early Access Window",
  heading = "Release 2.0 opens to waitlist teams soon.",
  description = "Lock in founding seat pricing, direct migration support, and priority access to our collaborative workspace primitives before the cohort closes.",
  targetDate,
  buttonLabel = "Reserve my spot",
  spotsLabel = "142 of 200 founding seats claimed",
  successMessage = "You are on the early-access list. We will send your invite key ahead of launch.",
  className = "",
}: CtaCountdownProps) {
  const nowMs = useSyncExternalStore(subscribeToClock, getNowSnapshot, getServerSnapshot);

  // Anchor a rolling 14-day fallback safely on the client only after hydration
  const [fallbackAnchorMs] = useState<number>(() => Date.now() + 14 * 24 * 60 * 60 * 1000);

  const targetMs = useMemo(() => {
    if (targetDate) {
      const parsed = Date.parse(targetDate);
      if (!Number.isNaN(parsed)) return parsed;
    }
    return fallbackAnchorMs;
  }, [targetDate, fallbackAnchorMs]);

  const remaining = nowMs === null ? null : computeRemaining(targetMs, nowMs);

  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [joined, setJoined] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !EMAIL_PATTERN.test(trimmed)) {
      setError("Enter a valid email address to join the waitlist.");
      return;
    }
    setError(null);
    setJoined(true);
  };

  const units = [
    { label: "Days", value: remaining ? pad(remaining.days) : "--" },
    { label: "Hours", value: remaining ? pad(remaining.hours) : "--" },
    { label: "Minutes", value: remaining ? pad(remaining.minutes) : "--" },
    { label: "Seconds", value: remaining ? pad(remaining.seconds) : "--" },
  ];

  return (
    <section
      aria-labelledby="cta-countdown-heading"
      className={`w-full bg-background py-16 text-foreground md:py-24 ${className}`}
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="overflow-hidden rounded-3xl border border-border bg-card p-8 text-center sm:p-12 md:p-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {eyebrow}
          </div>

          <h2
            id="cta-countdown-heading"
            className="mx-auto mt-6 max-w-2xl text-balance text-3xl font-semibold tracking-tight text-card-foreground sm:text-4xl md:text-5xl"
          >
            {heading}
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
            {description}
          </p>

          {/* Countdown Grid */}
          <div
            role="timer"
            aria-live="off"
            aria-label="Time remaining until launch"
            className="mx-auto mt-10 grid max-w-xl grid-cols-4 gap-3 sm:gap-4"
          >
            {units.map((unit) => (
              <div
                key={unit.label}
                className="flex flex-col items-center rounded-2xl border border-border bg-background px-2 py-4 sm:py-5"
              >
                <span className="font-mono text-2xl font-semibold tracking-tight tabular-nums text-foreground sm:text-4xl">
                  {unit.value}
                </span>
                <span className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:text-[11px]">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          {remaining?.expired && (
            <p className="mt-4 font-mono text-xs font-medium text-brand">
              The launch window is now open — claim remaining access below.
            </p>
          )}

          {/* Waitlist Capture */}
          <div className="mx-auto mt-9 max-w-md">
            {joined ? (
              <div
                role="status"
                className="flex items-center justify-center gap-2.5 rounded-2xl border border-brand/30 bg-brand/5 px-5 py-4 text-sm text-card-foreground"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                <span className="text-left text-xs leading-relaxed sm:text-sm">
                  {successMessage}
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <label htmlFor="countdown-waitlist-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="countdown-waitlist-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@team.dev"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "countdown-waitlist-error" : undefined}
                    className={`h-11 flex-1 rounded-full border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      error ? "border-destructive" : "border-input"
                    }`}
                  />
                  <button
                    type="submit"
                    className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                  >
                    {buttonLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {error && (
                  <p
                    id="countdown-waitlist-error"
                    role="alert"
                    className="text-xs font-medium text-destructive"
                  >
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>

          {/* Seat Meter */}
          <div className="mx-auto mt-6 max-w-xs">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full w-[71%] rounded-full bg-brand" />
            </div>
            <p className="mt-2 font-mono text-[11px] text-muted-foreground">{spotsLabel}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CtaCountdown;
