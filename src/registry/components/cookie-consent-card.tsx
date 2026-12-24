"use client";

import { useState } from "react";
import { Cookie, Check, RotateCcw } from "lucide-react";

export interface CookieConsentCardProps {
  title?: string;
  description?: string;
  policyHref?: string;
  onAccept?: () => void;
  onReject?: () => void;
}

export function CookieConsentCard({
  title = "We value your privacy",
  description = "We use essential cookies to keep this site working smoothly and optional analytics to understand which components developers rely on most.",
  policyHref = "#privacy",
  onAccept,
  onReject,
}: CookieConsentCardProps) {
  const [choice, setChoice] = useState<"accepted" | "rejected" | null>(null);

  function handleAccept() {
    setChoice("accepted");
    onAccept?.();
  }

  function handleReject() {
    setChoice("rejected");
    onReject?.();
  }

  return (
    <section className="relative flex min-h-[380px] w-full items-end justify-start overflow-hidden rounded-2xl border border-border bg-muted/30 p-6 text-foreground sm:p-8">
      {/* Subtle simulated page backdrop */}
      <div className="pointer-events-none absolute inset-0 space-y-4 p-8 opacity-35" aria-hidden="true">
        <div className="h-4 w-40 rounded-full bg-border" />
        <div className="h-10 w-3/4 max-w-md rounded-xl bg-border/80" />
        <div className="h-3 w-full max-w-lg rounded-full bg-border/60" />
        <div className="h-3 w-2/3 max-w-sm rounded-full bg-border/60" />
      </div>

      {choice ? (
        <div className="relative z-10 inline-flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-sm shadow-lg">
          <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
          <span className="text-card-foreground">
            Preferences saved ({choice === "accepted" ? "all cookies" : "essential only"}).
          </span>
          <button
            type="button"
            onClick={() => setChoice(null)}
            className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted/80"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reopen
          </button>
        </div>
      ) : (
        <div
          role="dialog"
          aria-labelledby="cookie-card-title"
          className="relative z-10 w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-xl"
        >
          <div className="mb-3 flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-muted">
              <Cookie className="h-4 w-4 text-brand" aria-hidden="true" />
            </span>
            <h2 id="cookie-card-title" className="text-base font-semibold text-card-foreground">
              {title}
            </h2>
          </div>

          <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {description}{" "}
            <a href={policyHref} className="font-medium text-foreground underline underline-offset-4 hover:text-brand">
              Privacy policy
            </a>
          </p>

          <div className="mt-5 flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleAccept}
              className="flex-1 rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:text-sm"
            >
              Accept all
            </button>
            <button
              type="button"
              onClick={handleReject}
              className="flex-1 rounded-xl border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted sm:text-sm"
            >
              Essential only
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default CookieConsentCard;
