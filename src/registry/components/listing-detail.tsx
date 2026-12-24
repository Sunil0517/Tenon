"use client";

import { useState } from "react";
import { MapPin, Star, Check, Calendar } from "lucide-react";

export interface ListingDetailProps {
  title?: string;
  location?: string;
  rating?: string;
  reviewCount?: number;
  pricePerDay?: number;
  currency?: string;
  description?: string;
  highlights?: string[];
  images?: string[];
  ctaLabel?: string;
}

const DEFAULT_IMAGES = [
  "/media/heroes/hero-01.webp",
  "/media/heroes/hero-02.webp",
  "/media/heroes/hero-03.webp",
  "/media/heroes/hero-08.webp",
];

const DEFAULT_HIGHLIGHTS = [
  "Seats up to 18 collaborators comfortably",
  "Dual 4K laser projection & ceiling mic array",
  "Private terrace and espresso bar access",
  "Same-day cancellation with full refund",
];

export function ListingDetail({
  title = "Northlight Glass Studio & Offsite Loft",
  location = "Copenhagen · Vesterbro District",
  rating = "4.94",
  reviewCount = 86,
  pricePerDay = 640,
  currency = "$",
  description = "A sun-drenched architectural loft designed for product offsites, design critiques, and intimate workshops. Featuring tall acoustic glazing, modular oak worktables, and curated lighting presets.",
  highlights = DEFAULT_HIGHLIGHTS,
  images = DEFAULT_IMAGES,
  ctaLabel = "Request booking",
}: ListingDetailProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [booked, setBooked] = useState(false);

  const activeImage = images[selectedIdx] ?? images[0];

  return (
    <section className="w-full bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Gallery */}
          <div className="space-y-3 lg:col-span-7">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-muted">
              <img
                src={activeImage}
                alt={`${title} view ${selectedIdx + 1}`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {images.map((src, idx) => {
                const selected = idx === selectedIdx;
                return (
                  <button
                    key={src}
                    type="button"
                    aria-label={`Show photo ${idx + 1}`}
                    aria-pressed={selected}
                    onClick={() => setSelectedIdx(idx)}
                    className={`aspect-[16/10] overflow-hidden rounded-xl border transition-all ${
                      selected
                        ? "border-primary ring-2 ring-primary/25"
                        : "border-border opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Booking panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1 text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {location}
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-foreground">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                  {rating}
                  <span className="text-muted-foreground">({reviewCount})</span>
                </span>
              </div>

              <h2 className="text-2xl leading-tight font-semibold tracking-tight text-card-foreground sm:text-3xl">
                {title}
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>

              <ul className="space-y-2.5 border-t border-border pt-4">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-foreground"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-border pt-6">
              <div className="mb-4 flex items-baseline justify-between">
                <div>
                  <span className="text-3xl font-bold tabular-nums text-card-foreground">
                    {currency}
                    {pricePerDay}
                  </span>
                  <span className="ml-1 text-sm text-muted-foreground">/ day</span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Available next week
                </span>
              </div>

              <button
                type="button"
                onClick={() => setBooked((prev) => !prev)}
                className="w-full rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                {booked ? "Inquiry saved — we will follow up" : ctaLabel}
              </button>
              <p className="mt-2.5 text-center text-[11px] text-muted-foreground">
                No payment charged until host confirms dates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ListingDetail;
