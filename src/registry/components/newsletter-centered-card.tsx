"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail } from "lucide-react";

export interface NewsletterCenteredCardProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  placeholder?: string;
  buttonLabel?: string;
  footnote?: string;
  className?: string;
}

export function NewsletterCenteredCard({
  eyebrow = "Weekly Dispatch",
  heading = "UI patterns worth reading every Thursday",
  description = "One concise email covering component architecture, motion restraint, and practical Tailwind CSS techniques. Zero fluff.",
  placeholder = "you@domain.com",
  buttonLabel = "Subscribe",
  footnote = "Joined by 14,000+ frontend engineers. Unsubscribe anytime.",
  className = "",
}: NewsletterCenteredCardProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubscribed(true);
  };

  return (
    <section className={`w-full bg-background py-20 text-foreground sm:py-24 ${className}`}>
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-xs sm:p-12 tenon-dot-grid">
          <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 text-brand">
            <Mail className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-brand">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-card-foreground sm:text-3xl">
            {heading}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>

          {subscribed ? (
            <div className="mx-auto mt-7 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Subscribed — see you Thursday!
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mx-auto mt-8 flex max-w-md flex-col gap-2.5 sm:flex-row">
              <label htmlFor="nl-centered-email" className="sr-only">Email address</label>
              <input
                id="nl-centered-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={placeholder}
                className="h-10 flex-1 rounded-lg border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
              />
              <button
                type="submit"
                className="h-10 shrink-0 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 cursor-pointer"
              >
                {buttonLabel}
              </button>
            </form>
          )}
          {error ? (
            <p role="alert" className="mt-2.5 text-xs font-medium text-destructive">
              {error}
            </p>
          ) : null}
          <p className="mt-4 text-xs text-muted-foreground">{footnote}</p>
        </div>
      </div>
    </section>
  );
}

export default NewsletterCenteredCard;
