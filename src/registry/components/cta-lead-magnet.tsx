"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, BookOpen, CheckCircle2, FileText, RotateCcw } from "lucide-react";

export interface CtaLeadMagnetProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  guideEdition?: string;
  guideTitle?: string;
  guideSubtitle?: string;
  guidePages?: string;
  chapters?: string[];
  buttonLabel?: string;
  successTitle?: string;
  successMessage?: string;
  privacyNote?: string;
  className?: string;
}

const DEFAULT_CHAPTERS = [
  "01 · Token architecture & dark-mode parity",
  "02 · Composing accessible async data states",
  "03 · Motion budgets & reduced-motion defaults",
  "04 · Rollout checklists for multi-team orgs",
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function CtaLeadMagnet({
  eyebrow = "Engineering Field Guide",
  heading = "Get the 2026 Design System Playbook.",
  description = "A concise 48-page manual covering token architecture, component governance, and zero-regression theming — distilled from real production migrations.",
  guideEdition = "Edition 03 · Free PDF",
  guideTitle = "Systems That Stay Quiet Under Scale",
  guideSubtitle = "Architecture patterns for React, Tailwind v4, and accessible product teams.",
  guidePages = "48 pages · 4 chapters",
  chapters = DEFAULT_CHAPTERS,
  buttonLabel = "Send the playbook",
  successTitle = "Playbook sent to your inbox",
  successMessage = "Check your email for the direct PDF download link and companion token checklist.",
  privacyNote = "No weekly spam. Unsubscribe anytime with one click.",
  className = "",
}: CtaLeadMagnetProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setError("Please enter a work email address.");
      return;
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError("That does not look like a valid email address.");
      return;
    }
    setError(null);
    setSubmittedEmail(trimmed);
  };

  const handleReset = () => {
    setSubmittedEmail(null);
    setEmail("");
    setError(null);
  };

  return (
    <section
      aria-labelledby="cta-lead-magnet-heading"
      className={`w-full bg-background py-16 text-foreground md:py-24 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="overflow-hidden rounded-3xl border border-border bg-card">
          <div className="grid grid-cols-1 items-center gap-10 p-8 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
            {/* Left Form Column */}
            <div className="lg:col-span-7">
              <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                {eyebrow}
              </p>
              <h2
                id="cta-lead-magnet-heading"
                className="text-balance text-3xl font-semibold tracking-tight text-card-foreground sm:text-4xl"
              >
                {heading}
              </h2>
              <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
                {description}
              </p>

              <div className="mt-8 max-w-md">
                {submittedEmail ? (
                  <div
                    role="status"
                    className="rounded-2xl border border-brand/30 bg-brand/5 p-5"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-card-foreground">
                          {successTitle}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          {successMessage} Sent to{" "}
                          <span className="font-mono text-foreground">{submittedEmail}</span>.
                        </p>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          Use a different email
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-3">
                    <div className="flex flex-col gap-2.5 sm:flex-row">
                      <label htmlFor="lead-magnet-email" className="sr-only">
                        Work email address
                      </label>
                      <input
                        id="lead-magnet-email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError(null);
                        }}
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? "lead-magnet-error" : "lead-magnet-note"}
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

                    {error ? (
                      <p
                        id="lead-magnet-error"
                        role="alert"
                        className="pl-2 text-xs font-medium text-destructive"
                      >
                        {error}
                      </p>
                    ) : (
                      <p id="lead-magnet-note" className="pl-2 text-xs text-muted-foreground">
                        {privacyNote}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>

            {/* Right Tilted Document Preview Card */}
            <div className="flex items-center justify-center py-4 lg:col-span-5">
              <div className="relative w-full max-w-sm">
                {/* Back shadow sheet */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-2 translate-y-2 rotate-3 rounded-2xl border border-border bg-muted/70"
                />

                {/* Foreground tilted playbook cover */}
                <div className="relative -rotate-2 rounded-2xl border border-border bg-background p-7 shadow-lg transition-transform duration-300 ease-out hover:rotate-0">
                  <div className="flex items-center justify-between border-b border-border pb-4">
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-brand">
                      {guideEdition}
                    </span>
                    <FileText className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  </div>

                  <h3 className="mt-6 text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground">
                    {guideTitle}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                    {guideSubtitle}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-border pt-4">
                    {chapters.map((chapter) => (
                      <li
                        key={chapter}
                        className="font-mono text-[11px] leading-snug text-foreground/80"
                      >
                        {chapter}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center justify-between border-t border-border pt-3.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    <span>{guidePages}</span>
                    <span className="rounded bg-brand/10 px-1.5 py-0.5 text-brand">PDF</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CtaLeadMagnet;
