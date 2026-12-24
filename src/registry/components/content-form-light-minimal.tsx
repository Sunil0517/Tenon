"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export interface ContentFormLightMinimalProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  className?: string;
}

export function ContentFormLightMinimal({
  eyebrow = "Say Hello",
  heading = "Quiet, direct correspondence",
  description = "No bloated fields or automated sales funnels—just send a plain note and hear back from a human.",
  className = "",
}: ContentFormLightMinimalProps) {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className={`w-full border-y border-border bg-background py-20 text-foreground sm:py-28 ${className}`}>
      <div className="mx-auto grid max-w-5xl gap-12 px-6 sm:px-8 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {eyebrow}
          </p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        <div className="md:col-span-7">
          {sent ? (
            <div className="flex items-center gap-3 border-t border-border pt-8 text-sm">
              <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>Thank you — your note has been received.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="border-b border-border pb-2 focus-within:border-foreground transition-colors">
                <label htmlFor="lm-name" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Your name
                </label>
                <input
                  id="lm-name"
                  required
                  type="text"
                  placeholder="Nora Lindqvist"
                  className="mt-2 w-full bg-transparent text-base text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
                />
              </div>
              <div className="border-b border-border pb-2 focus-within:border-foreground transition-colors">
                <label htmlFor="lm-email" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Email address
                </label>
                <input
                  id="lm-email"
                  required
                  type="email"
                  placeholder="nora@studio.se"
                  className="mt-2 w-full bg-transparent text-base text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
                />
              </div>
              <div className="border-b border-border pb-2 focus-within:border-foreground transition-colors">
                <label htmlFor="lm-note" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Note
                </label>
                <textarea
                  id="lm-note"
                  required
                  rows={3}
                  placeholder="What are we exploring together?"
                  className="mt-2 w-full resize-none bg-transparent text-base text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="group inline-flex items-center gap-2 border-b border-foreground pb-1 text-sm font-medium text-foreground transition-opacity hover:opacity-70 cursor-pointer"
              >
                Send correspondence
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default ContentFormLightMinimal;
