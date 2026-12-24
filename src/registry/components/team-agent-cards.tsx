import { ArrowUpRight, Globe, Mail, MapPin } from "lucide-react";

export interface TeamAgentMember {
  id: string;
  name: string;
  role: string;
  badge: string;
  location: string;
  bio: string;
  avatarSrc: string;
  avatarAlt: string;
  email?: string;
  profileHref?: string;
}

export interface TeamAgentCardsProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  members?: TeamAgentMember[];
  className?: string;
}

const DEFAULT_MEMBERS: TeamAgentMember[] = [
  {
    id: "nadia-okafor",
    name: "Nadia Okafor",
    role: "Principal Systems Architect",
    badge: "Leadership",
    location: "Lagos · Remote",
    bio: "Guides distributed API boundaries, multi-region resilience, and long-term platform simplicity across enterprise deployments.",
    avatarSrc: "/media/avatars/avatar-01.webp",
    avatarAlt: "Portrait of Nadia Okafor, Principal Systems Architect",
    email: "mailto:nadia@example.com",
    profileHref: "#nadia-okafor",
  },
  {
    id: "tomas-lindholm",
    name: "Tomas Lindholm",
    role: "Design Director",
    badge: "Leadership",
    location: "Gothenburg, SE",
    bio: "Shapes typographic hierarchy, calm product surfaces, and shared token foundations uniting web and documentation teams.",
    avatarSrc: "/media/avatars/avatar-02.webp",
    avatarAlt: "Portrait of Tomas Lindholm, Design Director",
    email: "mailto:tomas@example.com",
    profileHref: "#tomas-lindholm",
  },
  {
    id: "priya-subramanian",
    name: "Priya Subramanian",
    role: "Staff Frontend Engineer",
    badge: "Specialist",
    location: "Bengaluru, IN",
    bio: "Leads accessible React architecture, runtime rendering budgets, and interactive motion primitives built for strict production apps.",
    avatarSrc: "/media/avatars/avatar-03.webp",
    avatarAlt: "Portrait of Priya Subramanian, Staff Frontend Engineer",
    email: "mailto:priya@example.com",
    profileHref: "#priya-subramanian",
  },
  {
    id: "rafael-morales",
    name: "Rafael Morales",
    role: "Head of Product Ops",
    badge: "Leadership",
    location: "Madrid, ES",
    bio: "Turns quarterly bets into crisp delivery cadences, aligning research synthesis, QA readiness, and customer rollout cohorts.",
    avatarSrc: "/media/avatars/avatar-04.webp",
    avatarAlt: "Portrait of Rafael Morales, Head of Product Ops",
    email: "mailto:rafael@example.com",
    profileHref: "#rafael-morales",
  },
  {
    id: "mei-ling-zhou",
    name: "Mei-Ling Zhou",
    role: "Research Lead",
    badge: "Specialist",
    location: "Taipei, TW",
    bio: "Runs longitudinal field studies and usability benchmarks that ground roadmap priorities in observable operator behavior.",
    avatarSrc: "/media/avatars/avatar-05.webp",
    avatarAlt: "Portrait of Mei-Ling Zhou, Research Lead",
    email: "mailto:meiling@example.com",
    profileHref: "#mei-ling-zhou",
  },
  {
    id: "henrik-solberg",
    name: "Henrik Solberg",
    role: "Security & Reliability Lead",
    badge: "Specialist",
    location: "Oslo, NO",
    bio: "Owns threat modeling, zero-trust auth flows, and automated incident drills that keep high-traffic releases calm and boring.",
    avatarSrc: "/media/avatars/avatar-06.webp",
    avatarAlt: "Portrait of Henrik Solberg, Security and Reliability Lead",
    email: "mailto:henrik@example.com",
    profileHref: "#henrik-solberg",
  },
];

export function TeamAgentCards({
  eyebrow = "Leadership & specialists",
  heading = "Experienced builders behind every release",
  description = "A compact senior team spanning systems architecture, interface craft, applied research, and operational reliability.",
  members = DEFAULT_MEMBERS,
  className = "",
}: TeamAgentCardsProps) {
  return (
    <section
      className={`w-full bg-background py-16 sm:py-24 text-foreground ${className}`}
      aria-labelledby="team-agent-cards-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            {eyebrow}
          </p>
          <h2
            id="team-agent-cards-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <article
              key={member.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-colors hover:border-brand/40"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                <img
                  src={member.avatarSrc}
                  alt={member.avatarAlt}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-white/20 bg-black/55 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
                  {member.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-card-foreground">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-brand">
                      {member.role}
                    </p>
                  </div>
                  {member.profileHref && (
                    <a
                      href={member.profileHref}
                      aria-label={`View profile for ${member.name}`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-brand/50 hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  )}
                </div>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {member.bio}
                </p>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                    {member.location}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {member.email && (
                      <a
                        href={member.email}
                        aria-label={`Email ${member.name}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {member.profileHref && (
                      <a
                        href={member.profileHref}
                        aria-label={`Website for ${member.name}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Globe aria-hidden="true" className="h-3.5 w-3.5" />
                      </a>
                    )}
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

export default TeamAgentCards;
