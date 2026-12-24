"use client";

import { useState } from "react";
import { Cookie, Check } from "lucide-react";

export interface CookieConsentPillProps {
  label?: string;
  acceptLabel?: string;
  declineLabel?: string;
}

export function CookieConsentPill({
  label = "Cookies keep analytics anonymous.",
  acceptLabel = "Allow",
  declineLabel = "Decline",
}: CookieConsentPillProps) {
  const [status, setStatus] = useState<"idle" | "allowed" | "declined">("idle");

  return (
    <section className="relative flex min-h-[280px] w-full items-end justify-center overflow-hidden rounded-2xl border border-border bg-muted/30 p-6 text-foreground">
      <div className="pointer-events-none absolute inset-0 space-y-4 p-8 opacity-35" aria-hidden="true">
        <div className="h-4 w-36 rounded-full bg-border" />
        <div className="h-9 w-2/3 max-w-md rounded-xl bg-border/80" />
        <div className="h-3 w-4/5 max-w-lg rounded-full bg-border/60" />
      </div>

      <div
        role="region"
        aria-label="Compact cookie notice"
        className="relative z-10 flex flex-wrap items-center justify-center gap-3 rounded-full border border-border bg-card/95 py-2 pr-2 pl-4 shadow-xl backdrop-blur-md"
      >
        {status === "idle" ? (
          <>
            <span className="inline-flex items-center gap-2 text-xs font-medium text-card-foreground sm:text-sm">
              <Cookie className="h-4 w-4 text-brand" aria-hidden="true" />
              {label}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setStatus("declined")}
                className="rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {declineLabel}
              </button>
              <button
                type="button"
                onClick={() => setStatus("allowed")}
                className="rounded-full bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                {acceptLabel}
              </button>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-3 pr-2 text-xs font-medium text-card-foreground sm:text-sm">
            <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            <span>
              {status === "allowed" ? "Analytics enabled" : "Essential cookies only"}
            </span>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="text-xs text-brand underline underline-offset-4"
            >
              Undo
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default CookieConsentPill;
