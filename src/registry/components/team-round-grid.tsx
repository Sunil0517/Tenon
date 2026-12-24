import { ArrowUpRight } from "lucide-react";

export interface TeamRoundMember {
  id: string;
  name: string;
  role: string;
  avatarSrc: string;
  avatarAlt: string;
  href?: string;
}

export interface TeamRoundGridProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  members?: TeamRoundMember[];
  className?: string;
}

const DEFAULT_MEMBERS: TeamRoundMember[] = [
  {
    id: "r-1",
    name: "Elena Morales",
    role: "Product Strategy",
    avatarSrc: "/media/avatars/avatar-09.webp",
    avatarAlt: "Portrait of Elena Morales",
    href: "#elena-morales",
  },
  {
    id: "r-2",
    name: "David Osei",
    role: "Frontend Systems",
    avatarSrc: "/media/avatars/avatar-10.webp",
    avatarAlt: "Portrait of David Osei",
    href: "#david-osei",
  },
  {
    id: "r-3",
    name: "Mei-Ling Zhou",
    role: "Design Advisor",
    avatarSrc: "/media/avatars/avatar-11.webp",
    avatarAlt: "Portrait of Mei-Ling Zhou",
    href: "#mei-ling-zhou",
  },
  {
    id: "r-4",
    name: "Jonas Berg",
    role: "Security Review",
    avatarSrc: "/media/avatars/avatar-12.webp",
    avatarAlt: "Portrait of Jonas Berg",
    href: "#jonas-berg",
  },
  {
    id: "r-5",
    name: "Ananya Rao",
    role: "Accessibility Lead",
    avatarSrc: "/media/avatars/avatar-13.webp",
    avatarAlt: "Portrait of Ananya Rao",
    href: "#ananya-rao",
  },
  {
    id: "r-6",
    name: "Samir Patel",
    role: "Developer Advocacy",
    avatarSrc: "/media/avatars/avatar-14.webp",
    avatarAlt: "Portrait of Samir Patel",
    href: "#samir-patel",
  },
  {
    id: "r-7",
    name: "Freya Lind",
    role: "Technical Writing",
    avatarSrc: "/media/avatars/avatar-15.webp",
    avatarAlt: "Portrait of Freya Lind",
    href: "#freya-lind",
  },
  {
    id: "r-8",
    name: "Gabriel Costa",
    role: "Open Source Maintainer",
    avatarSrc: "/media/avatars/avatar-16.webp",
    avatarAlt: "Portrait of Gabriel Costa",
    href: "#gabriel-costa",
  },
];

export function TeamRoundGrid({
  eyebrow = "Contributors",
  heading = "Advisors & core maintainers",
  description = "Built and reviewed in the open with help from engineers, writers, and accessibility specialists around the world.",
  members = DEFAULT_MEMBERS,
  className = "",
}: TeamRoundGridProps) {
  return (
    <section
      className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}
      aria-labelledby="team-round-heading"
    >
      <div className="mx-auto max-w-5xl px-6 text-center sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand">
          {eyebrow}
        </p>
        <h2
          id="team-round-heading"
          className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
        >
          {heading}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>

        <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {members.map((member) => (
            <li key={member.id} className="group flex flex-col items-center">
              <div className="h-24 w-24 overflow-hidden rounded-full border border-border bg-muted p-1 transition-colors group-hover:border-brand/50 sm:h-28 sm:w-28">
                <img
                  src={member.avatarSrc}
                  alt={member.avatarAlt}
                  loading="lazy"
                  className="h-full w-full rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-foreground">
                {member.href ? (
                  <a
                    href={member.href}
                    className="inline-flex items-center gap-0.5 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  >
                    <span>{member.name}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  member.name
                )}
              </h3>
              <p className="mt-0.5 text-xs text-muted-foreground">{member.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default TeamRoundGrid;
