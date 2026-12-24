"use client";

import { useState } from "react";
import { Calendar, MapPin, ArrowUpRight, Video } from "lucide-react";

export interface EventCardItem {
  id: string;
  month: string;
  day: string;
  title: string;
  format: "In-person" | "Live stream" | "Workshop";
  location: string;
  time: string;
  summary: string;
  image: string;
  href: string;
}

export interface ArticleEventCardsProps {
  heading?: string;
  subheading?: string;
  events?: EventCardItem[];
}

const DEFAULT_EVENTS: EventCardItem[] = [
  {
    id: "evt-1",
    month: "JAN",
    day: "14",
    title: "Design Tokens in Production: Live Architecture Clinic",
    format: "Live stream",
    location: "Online · Global",
    time: "10:00 AM PST",
    summary: "Walk through multi-brand semantic token pipelines and dark-mode contrast checks with live Q&A.",
    image: "/media/articles/article-05.webp",
    href: "#event-tokens",
  },
  {
    id: "evt-2",
    month: "JAN",
    day: "28",
    title: "Craft & Speed: Frontend Meetup Zurich",
    format: "In-person",
    location: "Limmatstrasse 92, Zurich",
    time: "6:30 PM CET",
    summary: "Three short lightning talks on layout animations, streaming SSR, and zero-CLS typography.",
    image: "/media/articles/article-06.webp",
    href: "#event-zurich",
  },
  {
    id: "evt-3",
    month: "FEB",
    day: "11",
    title: "Hands-On Workshop: AI-Ready Component Contracts",
    format: "Workshop",
    location: "Toronto · Hybrid",
    time: "1:00 PM EST",
    summary: "Turn existing React libraries into clean, prompt-friendly specs that copilots adapt accurately.",
    image: "/media/articles/article-07.webp",
    href: "#event-workshop",
  },
];

const FILTERS = ["All", "In-person", "Live stream", "Workshop"] as const;

export function ArticleEventCards({
  heading = "Upcoming events & workshops",
  subheading = "Join engineering sessions, regional meetups, and practical design systems clinics.",
  events = DEFAULT_EVENTS,
}: ArticleEventCardsProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>("All");

  const filtered =
    activeFilter === "All"
      ? events
      : events.filter((event) => event.format === activeFilter);

  return (
    <section className="w-full bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-medium tracking-wider text-brand uppercase">
              Calendar
            </p>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              {heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {subheading}
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter events by format"
          >
            {FILTERS.map((filter) => {
              const selected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    selected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {filtered.map((event) => (
            <article
              key={event.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-foreground/30"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                <img
                  src={event.image}
                  alt={event.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3.5 left-3.5 flex min-w-[52px] flex-col items-center rounded-xl border border-border/80 bg-background/95 px-2.5 py-1.5 text-center shadow-sm backdrop-blur-sm">
                  <span className="text-[10px] font-semibold tracking-wider text-brand uppercase">
                    {event.month}
                  </span>
                  <span className="text-lg leading-tight font-bold tabular-nums text-foreground">
                    {event.day}
                  </span>
                </div>
                <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                  {event.format === "Live stream" ? (
                    <Video className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                  )}
                  {event.format}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg leading-snug font-semibold tracking-tight text-card-foreground">
                  {event.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {event.summary}
                </p>

                <div className="mt-auto space-y-2 border-t border-border pt-5 text-xs text-muted-foreground">
                  <p className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{event.location}</span>
                  </p>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="font-medium text-foreground">{event.time}</span>
                    <a
                      href={event.href}
                      className="inline-flex items-center gap-1 font-medium text-brand transition-opacity hover:opacity-80"
                    >
                      Save seat
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ArticleEventCards;
