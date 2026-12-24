"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export interface ContentFormDarkCinematicProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  backdropSrc?: string;
  className?: string;
}

export function ContentFormDarkCinematic({
  eyebrow = "Private Inquiries",
  heading = "Commission your next flagship release",
  description = "We take on two new product partnerships each quarter. Tell us about your vision and timeline.",
  backdropSrc = "/media/heroes/hero-dark-04.webp",
  className = "",
}: ContentFormDarkCinematicProps) {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className={`relative w-full overflow-hidden bg-[#090a0c] py-24 text-zinc-100 sm:py-32 ${className}`}>
      <img
        src={backdropSrc}
        alt=""
        loading="lazy"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090a0c] via-[#090a0c]/80 to-[#090a0c]/60"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 sm:px-8">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8ca6ff]">{eyebrow}</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            {heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            {description}
          </p>
        </div>

        <div className="mt-12 rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-md sm:p-8">
          {sent ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold text-white">Brief received</h3>
              <p className="mt-2 text-sm text-zinc-300">
                A partner will respond directly within 48 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="dc-name" className="block text-xs font-medium text-zinc-300">Name</label>
                <input id="dc-name" required type="text" placeholder="Your name" className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-black/40 px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#8ca6ff] focus:outline-none" />
              </div>
              <div>
                <label htmlFor="dc-email" className="block text-xs font-medium text-zinc-300">Email</label>
                <input id="dc-email" required type="email" placeholder="you@studio.com" className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-black/40 px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#8ca6ff] focus:outline-none" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="dc-brief" className="block text-xs font-medium text-zinc-300">Project brief</label>
                <textarea id="dc-brief" required rows={4} placeholder="Goals, scope, and target launch window..." className="mt-1.5 w-full resize-none rounded-lg border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#8ca6ff] focus:outline-none" />
              </div>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-medium text-zinc-950 transition-opacity hover:opacity-90 cursor-pointer"
                >
                  Request availability
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default ContentFormDarkCinematic;
