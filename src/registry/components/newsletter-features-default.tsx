"use client";

import { useState, type FormEvent } from "react";
import { Calendar, CheckCircle2, Sparkles } from "lucide-react";

export interface NewsletterFeaturesDefaultProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  className?: string;
}

export function NewsletterFeaturesDefault({
  eyebrow = "Changelog Notes",
  heading = "Stay ahead of every release",
  description = "Subscribe for monthly engineering notes, fresh component drops, and practical frontend architecture guides.",
  className = "",
}: NewsletterFeaturesDefaultProps) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setDone(true);
  };

  return (
    <section className={`w-full border-y border-border bg-card py-20 text-card-foreground sm:py-24 ${className}`}>
      <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-card-foreground sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>

          {done ? (
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              You&apos;re on the list!
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-7 flex max-w-md flex-col gap-2.5 sm:flex-row">
              <label htmlFor="nl-feat-email" className="sr-only">Email address</label>
              <input
                id="nl-feat-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="h-10 flex-1 rounded-lg border border-input bg-background px-3.5 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
              />
              <button
                type="submit"
                className="h-10 shrink-0 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>

        <dl className="grid gap-6 sm:grid-cols-2 lg:col-span-5">
          <div className="rounded-xl border border-border bg-background p-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-brand">
              <Calendar className="h-4 w-4" aria-hidden="true" />
            </span>
            <dt className="mt-4 text-sm font-semibold text-foreground">Monthly cadence</dt>
            <dd className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Curated release highlights sent once a month—never noisy daily blasts.
            </dd>
          </div>
          <div className="rounded-xl border border-border bg-background p-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-brand">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <dt className="mt-4 text-sm font-semibold text-foreground">Early access</dt>
            <dd className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Preview upcoming components, AI prompt templates, and token packs first.
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export default NewsletterFeaturesDefault;
