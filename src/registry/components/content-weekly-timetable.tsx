"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Calendar, Clock, MapPin, Users } from "lucide-react";

export type TimetableDay = "Mon" | "Tue" | "Wed" | "Thu" | "Fri";

export interface TimetableSlot {
  id: string;
  day: TimetableDay;
  startTime: string;
  endTime: string;
  title: string;
  category: string;
  room: string;
  host: string;
  capacity?: string;
  badge?: string;
  summary: string;
}

export interface ContentWeeklyTimetableProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  days?: TimetableDay[];
  slots?: TimetableSlot[];
  className?: string;
}

const DEFAULT_DAYS: TimetableDay[] = ["Mon", "Tue", "Wed", "Thu", "Fri"];

const DAY_LABELS: Record<TimetableDay, string> = {
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
};

const DEFAULT_SLOTS: TimetableSlot[] = [
  {
    id: "slot-mon-1",
    day: "Mon",
    startTime: "09:30",
    endTime: "10:30",
    title: "Weekly Direction Brief",
    category: "Strategy",
    room: "Studio A",
    host: "Claire Donovan",
    capacity: "18 seats",
    badge: "Live",
    summary: "Align on sprint milestones, customer insights, and release sequencing for the week.",
  },
  {
    id: "slot-mon-2",
    day: "Mon",
    startTime: "14:00",
    endTime: "15:15",
    title: "Typography Grid Clinic",
    category: "Design",
    room: "North Loft",
    host: "Tomasz Nowak",
    capacity: "12 seats",
    summary: "Hands-on optical spacing critique across web headers and long-form article templates.",
  },
  {
    id: "slot-tue-1",
    day: "Tue",
    startTime: "10:00",
    endTime: "11:30",
    title: "Motion Tokens Architecture",
    category: "Engineering",
    room: "Lab 02",
    host: "Priya Nair",
    capacity: "20 seats",
    badge: "Workshop",
    summary: "Standardizing spring curves, exit durations, and reduced-motion fallbacks across packages.",
  },
  {
    id: "slot-tue-2",
    day: "Tue",
    startTime: "15:00",
    endTime: "16:00",
    title: "Dark Mode Contrast Review",
    category: "Review",
    room: "Remote",
    host: "Mateo Silva",
    summary: "Auditing hairline borders, card surfaces, and focus indicators against WCAG AA targets.",
  },
  {
    id: "slot-wed-1",
    day: "Wed",
    startTime: "09:30",
    endTime: "10:45",
    title: "Editorial Voice Lab",
    category: "Strategy",
    room: "Library",
    host: "Sora Takahashi",
    capacity: "10 seats",
    summary: "Refining product headlines and empty-state microcopy for clarity and restraint.",
  },
  {
    id: "slot-wed-2",
    day: "Wed",
    startTime: "13:30",
    endTime: "15:00",
    title: "Interactive Prototype Sprint",
    category: "Design",
    room: "Studio A",
    host: "Hannah Lindholm",
    capacity: "14 seats",
    badge: "Featured",
    summary: "Rapid pairing on scroll choreography, theater modals, and responsive drawer states.",
  },
  {
    id: "slot-thu-1",
    day: "Thu",
    startTime: "10:30",
    endTime: "12:00",
    title: "Server Component Audit",
    category: "Engineering",
    room: "Lab 02",
    host: "Devon Brooks",
    capacity: "24 seats",
    summary: "Trimming client bundles by moving static narrative sections back to pure server rendering.",
  },
  {
    id: "slot-thu-2",
    day: "Thu",
    startTime: "15:30",
    endTime: "16:30",
    title: "Open Critique Circle",
    category: "Review",
    room: "North Loft",
    host: "Amara Okafor",
    badge: "Open",
    summary: "Cross-disciplinary feedback session showcasing in-progress explorations from every squad.",
  },
  {
    id: "slot-fri-1",
    day: "Fri",
    startTime: "10:00",
    endTime: "11:00",
    title: "Release Readiness Check",
    category: "Engineering",
    room: "Remote",
    host: "Priya Nair",
    summary: "Verifying metadata completeness, responsive breakpoints, and keyboard navigation paths.",
  },
  {
    id: "slot-fri-2",
    day: "Fri",
    startTime: "14:00",
    endTime: "15:00",
    title: "Studio Demo & Notes",
    category: "Strategy",
    room: "Main Hall",
    host: "Claire Donovan",
    capacity: "40 seats",
    badge: "Weekly",
    summary: "Recorded five-minute demos celebrating shipped craft and next week's priorities.",
  },
];

const CATEGORY_DOT_CLASS: Record<string, string> = {
  Strategy: "bg-foreground",
  Design: "bg-emerald-500",
  Engineering: "bg-sky-500",
  Review: "bg-amber-500",
};

export function ContentWeeklyTimetable({
  eyebrow = "Program Schedule",
  heading = "Weekly studio timetable",
  description = "Filter sessions by discipline across Monday through Friday, or select any slot to inspect host and room details.",
  days = DEFAULT_DAYS,
  slots = DEFAULT_SLOTS,
  className = "",
}: ContentWeeklyTimetableProps) {
  const prefersReducedMotion = useReducedMotion() === true;
  const categories = ["All", ...Array.from(new Set(slots.map((slot) => slot.category)))];

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDay, setSelectedDay] = useState<TimetableDay>(days[0] ?? "Mon");
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(
    slots[0]?.id ?? null
  );

  const filteredSlots =
    selectedCategory === "All"
      ? slots
      : slots.filter((slot) => slot.category === selectedCategory);

  const activeSlot =
    filteredSlots.find((slot) => slot.id === selectedSlotId) ??
    filteredSlots[0] ??
    null;

  const mobileDaySlots = filteredSlots.filter((slot) => slot.day === selectedDay);

  return (
    <section
      className={`relative w-full overflow-x-clip bg-background py-20 text-foreground md:py-28 ${className}`}
      aria-labelledby="weekly-timetable-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <header className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
              <Calendar className="h-3.5 w-3.5" />
              <span>{eyebrow}</span>
            </div>
            <h2
              id="weekly-timetable-heading"
              className="text-3xl font-medium tracking-[-0.03em] text-balance sm:text-4xl md:text-5xl"
            >
              {heading}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              {description}
            </p>
          </div>

          {/* Category filter pills */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter schedule by category"
          >
            {categories.map((category) => {
              const isSelected = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isSelected
                      ? "border-transparent text-background"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="timetable-filter-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.01 }
                          : { type: "spring", stiffness: 360, damping: 30 }
                      }
                      className="absolute inset-0 -z-0 rounded-full bg-foreground"
                    />
                  ) : null}
                  {category !== "All" ? (
                    <span
                      aria-hidden="true"
                      className={`relative z-10 h-1.5 w-1.5 rounded-full ${
                        isSelected
                          ? "bg-background"
                          : (CATEGORY_DOT_CLASS[category] ?? "bg-muted-foreground")
                      }`}
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Mobile day selector tabs */}
        <div
          className="mb-6 grid grid-cols-5 gap-1.5 rounded-2xl border border-border bg-muted/50 p-1.5 lg:hidden"
          role="tablist"
          aria-label="Select weekday"
        >
          {days.map((day) => {
            const isActive = day === selectedDay;
            const count = filteredSlots.filter((s) => s.day === day).length;
            return (
              <button
                key={day}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedDay(day)}
                className={`flex flex-col items-center rounded-xl px-2 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isActive
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span>{day}</span>
                <span className="mt-0.5 font-mono text-[10px] opacity-70">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile single-day list */}
        <div className="space-y-3 lg:hidden">
          <p className="font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
            {DAY_LABELS[selectedDay]} · {mobileDaySlots.length} session
            {mobileDaySlots.length === 1 ? "" : "s"}
          </p>
          {mobileDaySlots.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card/50 p-6 text-center text-sm text-muted-foreground">
              No {selectedCategory.toLowerCase()} sessions scheduled for{" "}
              {DAY_LABELS[selectedDay]}.
            </div>
          ) : (
            mobileDaySlots.map((slot) => {
              const isSelected = activeSlot?.id === slot.id;
              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => setSelectedSlotId(slot.id)}
                  className={`block w-full rounded-2xl border p-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isSelected
                      ? "border-foreground/40 bg-card shadow-sm"
                      : "border-border bg-card/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      {slot.startTime}–{slot.endTime}
                    </span>
                    {slot.badge ? (
                      <span className="rounded-full border border-border bg-muted px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.12em] text-foreground uppercase">
                        {slot.badge}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-2.5 text-base font-medium tracking-[-0.015em]">
                    {slot.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {slot.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${CATEGORY_DOT_CLASS[slot.category] ?? "bg-foreground"}`}
                      />
                      {slot.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {slot.room}
                    </span>
                    <span>{slot.host}</span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Desktop 5-column Mon–Fri timetable grid */}
        <div className="hidden overflow-hidden rounded-3xl border border-border bg-card lg:grid lg:grid-cols-5 lg:divide-x lg:divide-border">
          {days.map((day) => {
            const daySlots = filteredSlots.filter((slot) => slot.day === day);
            return (
              <div key={day} className="flex flex-col">
                <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-3.5">
                  <span className="text-sm font-medium tracking-[-0.01em]">
                    {DAY_LABELS[day]}
                  </span>
                  <span className="rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {daySlots.length}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-3 p-3.5">
                  {daySlots.length === 0 ? (
                    <div className="flex flex-1 items-center justify-center rounded-2xl border border-dashed border-border/70 p-4 text-center text-xs text-muted-foreground">
                      Open studio
                    </div>
                  ) : (
                    daySlots.map((slot) => {
                      const isSelected = activeSlot?.id === slot.id;
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          onClick={() => setSelectedSlotId(slot.id)}
                          aria-pressed={isSelected}
                          className={`group flex flex-col rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            isSelected
                              ? "border-foreground bg-foreground text-background shadow-sm"
                              : "border-border bg-background text-foreground hover:border-foreground/30"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`font-mono text-[11px] ${
                                isSelected ? "text-background/75" : "text-muted-foreground"
                              }`}
                            >
                              {slot.startTime}
                            </span>
                            {slot.badge ? (
                              <span
                                className={`rounded-full border px-2 py-0.5 font-mono text-[9px] tracking-[0.12em] uppercase ${
                                  isSelected
                                    ? "border-background/25 bg-background/10 text-background"
                                    : "border-border bg-muted text-foreground/80"
                                }`}
                              >
                                {slot.badge}
                              </span>
                            ) : null}
                          </div>

                          <h3 className="mt-2.5 text-sm font-medium leading-snug tracking-[-0.01em]">
                            {slot.title}
                          </h3>

                          <div
                            className={`mt-3 flex items-center gap-1.5 text-[11px] ${
                              isSelected ? "text-background/80" : "text-muted-foreground"
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`h-1.5 w-1.5 rounded-full ${
                                isSelected
                                  ? "bg-background"
                                  : (CATEGORY_DOT_CLASS[slot.category] ?? "bg-muted-foreground")
                              }`}
                            />
                            <span>{slot.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="truncate">{slot.room}</span>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected slot detail bar (desktop) */}
        <div className="mt-5 hidden lg:block">
          <AnimatePresence mode="wait">
            {activeSlot ? (
              <motion.div
                key={activeSlot.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: prefersReducedMotion ? 0.05 : 0.2 }}
                className="flex items-center justify-between gap-8 rounded-2xl border border-border bg-muted/40 px-6 py-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                    <span>{DAY_LABELS[activeSlot.day]}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {activeSlot.startTime} – {activeSlot.endTime}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-foreground">{activeSlot.category}</span>
                  </div>
                  <p className="mt-1 text-base font-medium tracking-[-0.015em]">
                    {activeSlot.title}
                  </p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {activeSlot.summary}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-6 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {activeSlot.room}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5" />
                    {activeSlot.host}
                    {activeSlot.capacity ? ` (${activeSlot.capacity})` : ""}
                  </span>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default ContentWeeklyTimetable;
