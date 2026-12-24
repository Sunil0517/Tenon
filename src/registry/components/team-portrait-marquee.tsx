"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface TeamMarqueeMember {
  id: string;
  name: string;
  role: string;
  location: string;
  avatarSrc: string;
  avatarAlt: string;
}

export interface TeamPortraitMarqueeProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  members?: TeamMarqueeMember[];
  durationSeconds?: number;
  className?: string;
}

const DEFAULT_MEMBERS: TeamMarqueeMember[] = [
  {
    id: "m-1",
    name: "Nadia Okafor",
    role: "Principal Architect",
    location: "Lagos",
    avatarSrc: "/media/avatars/avatar-01.webp",
    avatarAlt: "Portrait of Nadia Okafor",
  },
  {
    id: "m-2",
    name: "Tomas Lindholm",
    role: "Design Director",
    location: "Gothenburg",
    avatarSrc: "/media/avatars/avatar-02.webp",
    avatarAlt: "Portrait of Tomas Lindholm",
  },
  {
    id: "m-3",
    name: "Priya Subramanian",
    role: "Staff Frontend",
    location: "Bengaluru",
    avatarSrc: "/media/avatars/avatar-03.webp",
    avatarAlt: "Portrait of Priya Subramanian",
  },
  {
    id: "m-4",
    name: "Tariq Al-Rashid",
    role: "Infrastructure",
    location: "Dubai",
    avatarSrc: "/media/avatars/avatar-04.webp",
    avatarAlt: "Portrait of Tariq Al-Rashid",
  },
  {
    id: "m-5",
    name: "Yuna Watanabe",
    role: "Design Systems",
    location: "Fukuoka",
    avatarSrc: "/media/avatars/avatar-05.webp",
    avatarAlt: "Portrait of Yuna Watanabe",
  },
  {
    id: "m-6",
    name: "Benji Osei",
    role: "Product Engineering",
    location: "London",
    avatarSrc: "/media/avatars/avatar-06.webp",
    avatarAlt: "Portrait of Benji Osei",
  },
  {
    id: "m-7",
    name: "Amira Haddad",
    role: "VP Engineering",
    location: "Amman",
    avatarSrc: "/media/avatars/avatar-07.webp",
    avatarAlt: "Portrait of Amira Haddad",
  },
  {
    id: "m-8",
    name: "Kenji Takahashi",
    role: "Motion Craft",
    location: "Osaka",
    avatarSrc: "/media/avatars/avatar-08.webp",
    avatarAlt: "Portrait of Kenji Takahashi",
  },
];

export function TeamPortraitMarquee({
  eyebrow = "The team",
  heading = "Distributed builders across eight cities",
  description = "A calm, senior group of designers and engineers collaborating asynchronously across time zones.",
  members = DEFAULT_MEMBERS,
  durationSeconds = 36,
  className = "",
}: TeamPortraitMarqueeProps) {
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion() ?? false;
  const track = [...members, ...members];

  return (
    <section
      className={`w-full overflow-hidden bg-background py-20 text-foreground sm:py-28 ${className}`}
      aria-labelledby="team-marquee-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand">
              {eyebrow}
            </p>
            <h2
              id="team-marquee-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {description}
            </p>
          </div>
          <p className="font-mono text-xs text-muted-foreground">
            {prefersReduced ? "Reduced motion active" : "Hover strip to pause"}
          </p>
        </div>
      </div>

      <div
        className="relative mt-12 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {prefersReduced ? (
          <div className="mx-auto flex max-w-6xl gap-5 overflow-x-auto px-6 pb-4 sm:px-8">
            {members.map((member) => (
              <article
                key={member.id}
                className="w-60 shrink-0 overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-muted">
                  <img
                    src={member.avatarSrc}
                    alt={member.avatarAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-foreground">{member.name}</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">{member.role}</p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-brand">
                    {member.location}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <motion.div
            className="flex w-max gap-5 pr-5"
            animate={{ x: paused ? undefined : ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              ease: "linear",
              duration: durationSeconds,
            }}
          >
            {track.map((member, idx) => (
              <article
                key={`${member.id}-${idx}`}
                aria-hidden={idx >= members.length ? true : undefined}
                className="group w-60 shrink-0 overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-brand/40 sm:w-64"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-muted">
                  <img
                    src={member.avatarSrc}
                    alt={member.avatarAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-foreground">{member.name}</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">{member.role}</p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-brand">
                    {member.location}
                  </p>
                </div>
              </article>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default TeamPortraitMarquee;
