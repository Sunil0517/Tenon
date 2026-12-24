"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

export interface ContentFormSplitProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
}

export function ContentFormSplit({
  eyebrow = "Contact Sales",
  heading = "See how teams scale faster with us",
  description = "Schedule a focused walkthrough tailored to your repository, stack, and deployment requirements.",
  imageSrc = "/media/features/feature-03.webp",
  imageAlt = "Minimal modern studio workspace prepared for a collaborative session",
  className = "",
}: ContentFormSplitProps) {
  const [done, setDone] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDone(true);
  };

  return (
    <section className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:grid-cols-12">
          <div className="p-7 sm:p-10 lg:col-span-6 lg:p-12">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-card-foreground">
              {heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>

            {done ? (
              <div className="mt-10 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-sm">
                <p className="flex items-center gap-2 font-medium text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Demo request sent
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Check your inbox for available calendar slots.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                <div>
                  <label htmlFor="sp-name" className="block text-xs font-medium text-foreground">Name</label>
                  <input id="sp-name" required type="text" placeholder="Jordan Lee" className="mt-1.5 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20" />
                </div>
                <div>
                  <label htmlFor="sp-email" className="block text-xs font-medium text-foreground">Work email</label>
                  <input id="sp-email" required type="email" placeholder="jordan@company.com" className="mt-1.5 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20" />
                </div>
                <div>
                  <label htmlFor="sp-size" className="block text-xs font-medium text-foreground">Team size</label>
                  <select id="sp-size" className="mt-1.5 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20">
                    <option>1–10 developers</option>
                    <option>11–50 developers</option>
                    <option>51–200 developers</option>
                    <option>200+ developers</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="mt-2 h-10 w-full rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 cursor-pointer"
                >
                  Request walkthrough
                </button>
              </form>
            )}
          </div>

          <div className="relative aspect-[4/3] w-full bg-muted lg:col-span-6 lg:aspect-auto">
            <img
              src={imageSrc}
              alt={imageAlt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContentFormSplit;
