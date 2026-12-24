import { ArrowUpRight } from "lucide-react";

export interface TeamGridMember {
  id: string;
  name: string;
  role: string;
  department: string;
  avatarSrc: string;
  avatarAlt: string;
  profileHref?: string;
}

export interface TeamGridDefaultProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  members?: TeamGridMember[];
  className?: string;
}

const DEFAULT_MEMBERS: TeamGridMember[] = [
  {
    id: "farah-mansour",
    name: "Farah Mansour",
    role: "Co-Founder & CEO",
    department: "Executive · Toronto",
    avatarSrc: "/media/avatars/avatar-01.webp",
    avatarAlt: "Portrait of Farah Mansour, Co-Founder and CEO",
    profileHref: "#farah-mansour",
  },
  {
    id: "diego-alvarez",
    name: "Diego Alvarez",
    role: "Co-Founder & CTO",
    department: "Architecture · Bogota",
    avatarSrc: "/media/avatars/avatar-02.webp",
    avatarAlt: "Portrait of Diego Alvarez, Co-Founder and CTO",
    profileHref: "#diego-alvarez",
  },
  {
    id: "hannah-bergstrom",
    name: "Hannah Bergstrom",
    role: "Head of Design",
    department: "Product Design · Malmo",
    avatarSrc: "/media/avatars/avatar-03.webp",
    avatarAlt: "Portrait of Hannah Bergstrom, Head of Design",
    profileHref: "#hannah-bergstrom",
  },
  {
    id: "tariq-al-rashid",
    name: "Tariq Al-Rashid",
    role: "Staff Backend Engineer",
    department: "Infrastructure · Dubai",
    avatarSrc: "/media/avatars/avatar-04.webp",
    avatarAlt: "Portrait of Tariq Al-Rashid, Staff Backend Engineer",
    profileHref: "#tariq-al-rashid",
  },
  {
    id: "yuna-watanabe",
    name: "Yuna Watanabe",
    role: "Product Designer",
    department: "Design Systems · Fukuoka",
    avatarSrc: "/media/avatars/avatar-05.webp",
    avatarAlt: "Portrait of Yuna Watanabe, Product Designer",
    profileHref: "#yuna-watanabe",
  },
  {
    id: "benji-osei",
    name: "Benji Osei",
    role: "Growth Engineer",
    department: "Web Platform · London",
    avatarSrc: "/media/avatars/avatar-06.webp",
    avatarAlt: "Portrait of Benji Osei, Growth Engineer",
    profileHref: "#benji-osei",
  },
  {
    id: "sofia-conti",
    name: "Sofia Conti",
    role: "Customer Advisory",
    department: "Solutions · Milan",
    avatarSrc: "/media/avatars/avatar-07.webp",
    avatarAlt: "Portrait of Sofia Conti, Customer Advisory",
    profileHref: "#sofia-conti",
  },
  {
    id: "arjun-nair",
    name: "Arjun Nair",
    role: "Platform Reliability",
    department: "Operations · Kochi",
    avatarSrc: "/media/avatars/avatar-08.webp",
    avatarAlt: "Portrait of Arjun Nair, Platform Reliability",
    profileHref: "#arjun-nair",
  },
];

export function TeamGridDefault({
  eyebrow = "Our team",
  heading = "Meet the people shaping the platform",
  description = "Engineers, designers, and operators working asynchronously with shared standards and direct customer ownership.",
  members = DEFAULT_MEMBERS,
  className = "",
}: TeamGridDefaultProps) {
  return (
    <section
      className={`w-full bg-background py-16 sm:py-24 text-foreground ${className}`}
      aria-labelledby="team-grid-default-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            {eyebrow}
          </p>
          <h2
            id="team-grid-default-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((member) => (
            <article key={member.id} className="group flex flex-col">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-border bg-muted">
                <img
                  src={member.avatarSrc}
                  alt={member.avatarAlt}
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="mt-4 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="truncate text-base font-semibold tracking-tight text-foreground">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 truncate text-sm text-brand">
                    {member.role}
                  </p>
                  <p className="mt-1 truncate text-xs text-muted-foreground">
                    {member.department}
                  </p>
                </div>

                {member.profileHref && (
                  <a
                    href={member.profileHref}
                    aria-label={`View profile for ${member.name}`}
                    className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TeamGridDefault;
