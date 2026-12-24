"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

export interface NewsletterSideBySideProps {
  heading?: string;
  description?: string;
  buttonLabel?: string;
  privacyNote?: string;
  className?: string;
}

export function NewsletterSideBySide({
  heading = "Get product notes in your inbox",
  description = "Short, high-signal updates on new components, design tokens, and frontend craft.",
  buttonLabel = "Join list",
  privacyNote = "No spam. One-click unsubscribe anytime.",
  className = "",
}: NewsletterSideBySideProps) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setDone(true);
  };

  return (
    <section className={`w-full bg-background py-16 text-foreground sm:py-20 ${className}`}>
      <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-2xl border border-border bg-card px-6 py-8 sm:px-10 sm:py-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-lg">
          <h2 className="text-xl font-semibold tracking-tight text-card-foreground sm:text-2xl">
            {heading}
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>
        </div>

        <div className="w-full lg:max-w-md">
          {done ? (
            <p className="inline-flex items-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Subscribed — thanks for joining!
            </p>
          ) : (
            <>
              <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:flex-row">
                <label htmlFor="nl-sbs-email" className="sr-only">Email address</label>
                <input
                  id="nl-sbs-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="dev@company.com"
                  className="h-10 flex-1 rounded-lg border border-input bg-background px-3.5 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
                />
                <button
                  type="submit"
                  className="h-10 shrink-0 rounded-lg bg-brand px-5 text-sm font-medium text-brand-foreground transition-opacity hover:opacity-90 cursor-pointer"
                >
                  {buttonLabel}
                </button>
              </form>
              <p className="mt-2 text-xs text-muted-foreground">{privacyNote}</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default NewsletterSideBySide;
