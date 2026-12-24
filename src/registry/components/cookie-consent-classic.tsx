"use client";

import { useState } from "react";
import { ShieldCheck, Check, RotateCcw } from "lucide-react";

export interface CookieConsentClassicProps {
  message?: string;
  policyHref?: string;
  onSave?: (accepted: boolean) => void;
}

export function CookieConsentClassic({
  message = "This website uses cookies to maintain core functionality and measure anonymous traffic patterns.",
  policyHref = "#privacy",
  onSave,
}: CookieConsentClassicProps) {
  const [saved, setSaved] = useState<boolean | null>(null);

  function decide(accept: boolean) {
    setSaved(accept);
    onSave?.(accept);
  }

  return (
    <section className="relative flex min-h-[300px] w-full flex-col justify-end overflow-hidden rounded-2xl border border-border bg-muted/30 text-foreground">
      <div className="pointer-events-none absolute inset-0 space-y-4 p-8 opacity-35" aria-hidden="true">
        <div className="h-4 w-32 rounded-full bg-border" />
        <div className="h-8 w-2/3 max-w-lg rounded-xl bg-border/80" />
        <div className="h-3 w-full max-w-xl rounded-full bg-border/60" />
      </div>

      {saved !== null ? (
        <div className="relative z-10 flex items-center justify-between gap-4 border-t border-border bg-card px-6 py-4 text-sm">
          <span className="inline-flex items-center gap-2 text-card-foreground">
            <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            Cookie preference recorded: {saved ? "Accepted all" : "Essential only"}.
          </span>
          <button
            type="button"
            onClick={() => setSaved(null)}
            className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Change
          </button>
        </div>
      ) : (
        <div
          role="region"
          aria-label="Cookie consent banner"
          className="relative z-10 flex flex-col gap-4 border-t border-border bg-card px-6 py-5 shadow-lg md:flex-row md:items-center md:justify-between"
        >
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {message}{" "}
              <a
                href={policyHref}
                className="font-medium text-foreground underline underline-offset-4 hover:text-brand"
              >
                Learn more
              </a>
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => decide(false)}
              className="rounded-lg border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted sm:text-sm"
            >
              Decline optional
            </button>
            <button
              type="button"
              onClick={() => decide(true)}
              className="rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:text-sm"
            >
              Accept cookies
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default CookieConsentClassic;
