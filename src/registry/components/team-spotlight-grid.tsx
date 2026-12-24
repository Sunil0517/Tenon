"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

export interface TeamSpotlightMember {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  bio: string;
  focus: string[];
  avatarSrc: string;
  avatarAlt: string;
  profileHref?: string;
}

export interface TeamSpotlightGridProps {
  eyebrow?: string;
  heading?: string;
  members?: TeamSpotlightMember[];
  defaultMemberId?: string;
  className?: string;
}

const DEFAULT_MEMBERS: TeamSpotlightMember[] = [
  {
    id: "sp-1",
    name: "Farah Mansour",
    role: "Co-Founder & CEO",
    location: "Toronto, CA",
    quote: "Good tooling disappears so teams can focus on the craft they care about.",
    bio: "Leads product direction and customer research after a decade shipping developer platforms and collaborative publishing tools.",
    focus: ["Product Strategy", "Customer Research", "Partnerships"],
    avatarSrc: "/media/avatars/avatar-01.webp",
    avatarAlt: "Portrait of Farah Mansour",
    profileHref: "#farah-mansour",
  },
  {
    id: "sp-2",
    name: "Diego Alvarez",
    role: "Co-Founder & CTO",
    location: "Bogota, CO",
    quote: "Simple, well-typed primitives outperform clever abstractions every time.",
    bio: "Architects the runtime compiler, static analysis pipeline, and zero-lock-in component packaging across the platform.",
    focus: ["Systems Architecture", "Compilers", "Performance"],
    avatarSrc: "/media/avatars/avatar-02.webp",
    avatarAlt: "Portrait of Diego Alvarez",
    profileHref: "#diego-alvarez",
  },
  {
    id: "sp-3",
    name: "Hannah Bergstrom",
    role: "Head of Design",
    location: "Malmo, SE",
    quote: "Light and dark modes deserve equal typographic care, never a quick invert.",
    bio: "Oversees visual systems, semantic token choreography, and interactive motion standards across web and documentation.",
    focus: ["Design Systems", "Typography", "Motion"],
    avatarSrc: "/media/avatars/avatar-03.webp",
    avatarAlt: "Portrait of Hannah Bergstrom",
    profileHref: "#hannah-bergstrom",
  },
  {
    id: "sp-4",
    name: "Tariq Al-Rashid",
    role: "Staff Infrastructure Engineer",
    location: "Dubai, AE",
    quote: "Fast global previews depend on boring, predictable edge caching.",
    bio: "Runs multi-region deployment reliability, observability dashboards, and automated Core Web Vitals regression checks.",
    focus: ["Edge Networks", "Observability", "Security"],
    avatarSrc: "/media/avatars/avatar-04.webp",
    avatarAlt: "Portrait of Tariq Al-Rashid",
    profileHref: "#tariq-al-rashid",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function TeamSpotlightGrid({
  eyebrow = "Leadership",
  heading = "Meet the people shaping the product",
  members = DEFAULT_MEMBERS,
  defaultMemberId = "sp-1",
  className = "",
}: TeamSpotlightGridProps) {
  const [selectedId, setSelectedId] = useState<string>(defaultMemberId);
  const prefersReduced = useReducedMotion() ?? false;
  const active = members.find((m) => m.id === selectedId) ?? members[0];

  return (
    <section
      className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}
      aria-labelledby="team-spotlight-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand">
            {eyebrow}
          </p>
          <h2
            id="team-spotlight-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {heading}
          </h2>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card">
          <AnimatePresence mode="wait">
            {active ? (
              <motion.div
                key={active.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={prefersReduced ? { duration: 0.01 } : { duration: 0.25, ease: EASE_OUT }}
                className="grid gap-8 p-6 sm:p-10 md:grid-cols-12 md:items-center md:gap-12"
              >
                <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-muted md:col-span-4">
                  <img
                    src={active.avatarSrc}
                    alt={active.avatarAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="md:col-span-8">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="rounded-full border border-brand/30 bg-brand/10 px-2.5 py-0.5 font-mono text-[11px] text-brand">
                      {active.role}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {active.location}
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {active.name}
                  </h3>
                  <blockquote className="mt-4 border-l-2 border-brand/60 pl-4 text-base font-medium leading-relaxed text-foreground sm:text-lg">
                    &ldquo;{active.quote}&rdquo;
                  </blockquote>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                    {active.bio}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {active.focus.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-border bg-muted px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {active.profileHref ? (
                      <a
                        href={active.profileHref}
                        className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                      >
                        Full profile
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <div
          className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4"
          role="tablist"
          aria-label="Select team member spotlight"
        >
          {members.map((member) => {
            const isSelected = member.id === active?.id;
            return (
              <button
                key={member.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(member.id)}
                className={`group flex items-center gap-3 rounded-xl border p-3 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isSelected
                    ? "border-brand/60 bg-accent"
                    : "border-border bg-card hover:border-foreground/30 hover:bg-muted/40"
                }`}
              >
                <img
                  src={member.avatarSrc}
                  alt=""
                  loading="lazy"
                  className="h-11 w-11 shrink-0 rounded-lg object-cover"
                />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-foreground">
                    {member.name}
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {member.role}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default TeamSpotlightGrid;
