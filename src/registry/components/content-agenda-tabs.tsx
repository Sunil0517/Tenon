"use client";

import { type KeyboardEvent, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Clock, MapPin, User } from "lucide-react";

export interface AgendaSession {
  id: string;
  time: string;
  duration: string;
  track: string;
  title: string;
  speaker: string;
  role: string;
  room: string;
}

export interface AgendaDay {
  id: string;
  label: string;
  date: string;
  theme: string;
  sessions: AgendaSession[];
}

export interface ContentAgendaTabsProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  days?: AgendaDay[];
  defaultDayId?: string;
  className?: string;
}

const DEFAULT_DAYS: AgendaDay[] = [
  {
    id: "day-1",
    label: "Day 01",
    date: "May 14",
    theme: "Foundations & Systems",
    sessions: [
      {
        id: "d1-s1",
        time: "09:30 – 10:15",
        duration: "45 min",
        track: "Keynote",
        title: "Designing interfaces that survive five product pivots",
        speaker: "Hannah Kowalski",
        role: "VP of Design, Harborwork",
        room: "Main Hall",
      },
      {
        id: "d1-s2",
        time: "10:45 – 11:30",
        duration: "45 min",
        track: "Architecture",
        title: "Semantic token pipelines for multi-brand web apps",
        speaker: "Devon Brooks",
        role: "Staff Frontend Engineer, Northbeam",
        room: "Stage B",
      },
      {
        id: "d1-s3",
        time: "13:15 – 14:00",
        duration: "45 min",
        track: "Typography",
        title: "Optical sizing and variable axes in dense dashboards",
        speaker: "Mei-Ling Tan",
        role: "Type Director, Foundry Nine",
        room: "Studio 2",
      },
      {
        id: "d1-s4",
        time: "15:00 – 16:00",
        duration: "60 min",
        track: "Workshop",
        title: "Auditing motion curves for reduced-motion parity",
        speaker: "Rafael Morales",
        role: "Interaction Lead, Fieldnote",
        room: "Lab A",
      },
    ],
  },
  {
    id: "day-2",
    label: "Day 02",
    date: "May 15",
    theme: "Performance & Engineering",
    sessions: [
      {
        id: "d2-s1",
        time: "09:30 – 10:15",
        duration: "45 min",
        track: "Keynote",
        title: "Server-first layouts without giving up tactile craft",
        speaker: "Priya Natarajan",
        role: "Principal Engineer, Ledgerly",
        room: "Main Hall",
      },
      {
        id: "d2-s2",
        time: "11:00 – 11:45",
        duration: "45 min",
        track: "Performance",
        title: "Keeping scroll-linked choreography locked at 120fps",
        speaker: "Jonas Lindholm",
        role: "Graphics Engineer, CanvasKit",
        room: "Stage B",
      },
      {
        id: "d2-s3",
        time: "13:30 – 14:15",
        duration: "45 min",
        track: "Testing",
        title: "Snapshot strategies that catch real layout regressions",
        speaker: "Claire Beaumont",
        role: "QA Architect, Signalpath",
        room: "Studio 2",
      },
      {
        id: "d2-s4",
        time: "15:15 – 16:00",
        duration: "45 min",
        track: "Panel",
        title: "Bridging design reviews and pull request velocity",
        speaker: "Omar Haddad & Panel",
        role: "Product Engineering Collective",
        room: "Main Hall",
      },
    ],
  },
  {
    id: "day-3",
    label: "Day 03",
    date: "May 16",
    theme: "Live Studio & Critiques",
    sessions: [
      {
        id: "d3-s1",
        time: "10:00 – 11:00",
        duration: "60 min",
        track: "Live Build",
        title: "Rebuilding an onboarding flow from blank file to shipped PR",
        speaker: "Tessa Gallagher",
        role: "Design Engineer, Brightlane",
        room: "Main Hall",
      },
      {
        id: "d3-s2",
        time: "11:30 – 12:30",
        duration: "60 min",
        track: "Critique",
        title: "Open portfolio and component library clinic",
        speaker: "Kenji Sato",
        role: "Creative Director, Pine & Co",
        room: "Studio 1",
      },
      {
        id: "d3-s3",
        time: "14:00 – 15:00",
        duration: "60 min",
        track: "Closing Talk",
        title: "What enduring software tools have in common",
        speaker: "Miriam Okafor",
        role: "Founder, Meridian Studio",
        room: "Main Hall",
      },
    ],
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function ContentAgendaTabs({
  eyebrow = "Conference Schedule",
  heading = "Three days of practical sessions",
  subtitle = "Switch between daily tracks to explore keynotes, technical deep dives, and hands-on studio workshops.",
  days = DEFAULT_DAYS,
  defaultDayId,
  className = "",
}: ContentAgendaTabsProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const pillId = useId();
  const initialId =
    defaultDayId && days.some((d) => d.id === defaultDayId)
      ? defaultDayId
      : days[0]?.id ?? "";

  const [activeDayId, setActiveDayId] = useState<string>(initialId);
  const activeDay = days.find((d) => d.id === activeDayId) ?? days[0];

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const next = days[(index + 1) % days.length];
      if (next) setActiveDayId(next.id);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prev = days[(index - 1 + days.length) % days.length];
      if (prev) setActiveDayId(prev.id);
    }
  };

  if (!activeDay) return null;

  return (
    <section
      className={`w-full bg-background py-20 text-foreground sm:py-24 ${className}`}
      aria-labelledby="agenda-tabs-heading"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">
              {eyebrow}
            </p>
            <h2
              id="agenda-tabs-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Event days"
            className="inline-flex w-fit items-center gap-1 rounded-xl border border-border bg-muted/60 p-1"
          >
            {days.map((day, idx) => {
              const isActive = day.id === activeDay.id;
              return (
                <button
                  key={day.id}
                  id={`${pillId}-tab-${day.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`${pillId}-panel-${day.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveDayId(day.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`relative rounded-lg px-3.5 py-2 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-4 sm:text-sm ${
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={`${pillId}-active-pill`}
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 rounded-lg border border-border bg-card shadow-xs"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5 whitespace-nowrap">
                    <span>{day.label}</span>
                    <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">
                      {day.date}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between border-b border-border pb-4 text-xs sm:text-sm">
          <div className="flex items-center gap-2.5">
            <span className="font-mono uppercase tracking-[0.14em] text-muted-foreground">
              {activeDay.date}
            </span>
            <span className="text-border" aria-hidden="true">
              /
            </span>
            <span className="font-medium text-foreground">{activeDay.theme}</span>
          </div>
          <span className="font-mono tabular-nums text-muted-foreground">
            {activeDay.sessions.length} sessions
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeDay.id}
            id={`${pillId}-panel-${activeDay.id}`}
            role="tabpanel"
            aria-labelledby={`${pillId}-tab-${activeDay.id}`}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReduced ? 0 : 0.28, ease: EASE_OUT }}
            className="divide-y divide-border border-b border-border"
          >
            {activeDay.sessions.map((session) => (
              <div
                key={session.id}
                className="group grid gap-4 py-6 transition-colors hover:bg-muted/35 sm:grid-cols-12 sm:items-start sm:gap-6 sm:px-3"
              >
                <div className="sm:col-span-3">
                  <p className="font-mono text-sm font-medium tabular-nums text-foreground">
                    {session.time}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {session.duration}
                  </p>
                </div>

                <div className="sm:col-span-6">
                  <span className="inline-flex items-center rounded-full border border-border bg-secondary px-2.5 py-0.5 font-mono text-[11px] font-medium text-secondary-foreground">
                    {session.track}
                  </span>
                  <h3 className="mt-2.5 text-base font-semibold tracking-tight text-foreground sm:text-lg">
                    {session.title}
                  </h3>
                  <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
                    <User className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="font-medium text-foreground/90">
                      {session.speaker}
                    </span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{session.role}</span>
                  </div>
                </div>

                <div className="flex items-center sm:col-span-3 sm:justify-end sm:pt-1">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                    {session.room}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export default ContentAgendaTabs;
