"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";

export interface ContentFormContactDetailsProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  email?: string;
  phone?: string;
  address?: string;
  hours?: string;
  className?: string;
}

export function ContentFormContactDetails({
  eyebrow = "Get in touch",
  heading = "Talk directly with our engineering team",
  description = "Reach out for custom integrations, architectural reviews, or partnership inquiries.",
  email = "hello@fieldnote.dev",
  phone = "+1 (415) 555-0182",
  address = "548 Market Street, San Francisco, CA",
  hours = "Mon–Fri · 09:00–18:00 PT",
  className = "",
}: ContentFormContactDetailsProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}>
      <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>

          <dl className="mt-10 space-y-5 border-t border-border pt-8 text-sm">
            <div className="flex items-start gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-brand">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">Email</dt>
                <dd className="mt-0.5 font-medium text-foreground">{email}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-brand">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">Phone</dt>
                <dd className="mt-0.5 font-medium text-foreground">{phone}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-brand">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">Office</dt>
                <dd className="mt-0.5 font-medium text-foreground">{address}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-brand">
                <Clock className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">Hours</dt>
                <dd className="mt-0.5 font-medium text-foreground">{hours}</dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8 lg:col-span-7">
          {submitted ? (
            <div className="flex min-h-[340px] flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-10 w-10 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold text-card-foreground">Inquiry submitted</h3>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Our team received your note and will get back to you within one business day.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-md border border-border bg-muted px-4 py-2 text-xs font-medium text-foreground hover:bg-accent cursor-pointer"
              >
                Reset form
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cd-first" className="block text-xs font-medium text-foreground">First name</label>
                  <input id="cd-first" required type="text" placeholder="Elena" className="mt-1.5 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20" />
                </div>
                <div>
                  <label htmlFor="cd-last" className="block text-xs font-medium text-foreground">Last name</label>
                  <input id="cd-last" required type="text" placeholder="Morales" className="mt-1.5 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20" />
                </div>
              </div>
              <div>
                <label htmlFor="cd-email" className="block text-xs font-medium text-foreground">Email</label>
                <input id="cd-email" required type="email" placeholder="elena@company.com" className="mt-1.5 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20" />
              </div>
              <div>
                <label htmlFor="cd-company" className="block text-xs font-medium text-foreground">Company</label>
                <input id="cd-company" type="text" placeholder="Harborwork Inc." className="mt-1.5 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20" />
              </div>
              <div>
                <label htmlFor="cd-msg" className="block text-xs font-medium text-foreground">Project details</label>
                <textarea id="cd-msg" required rows={4} placeholder="Scope, goals, and ideal timeline..." className="mt-1.5 w-full resize-none rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20" />
              </div>
              <button
                type="submit"
                className="h-10 w-full rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 cursor-pointer"
              >
                Send inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default ContentFormContactDetails;
