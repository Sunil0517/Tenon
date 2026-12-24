import { ArrowUpRight, Mail } from "lucide-react";

export interface TeamDirectoryEntry {
  id: string;
  index: string;
  name: string;
  role: string;
  location: string;
  focusAreas: string[];
  tenure: string;
  avatarSrc: string;
  avatarAlt: string;
  email?: string;
  profileHref?: string;
}

export interface TeamFullWidthVerticalProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  members?: TeamDirectoryEntry[];
  className?: string;
}

const DEFAULT_MEMBERS: TeamDirectoryEntry[] = [
  {
    id: "amira-haddad",
    index: "01",
    name: "Amira Haddad",
    role: "VP of Engineering",
    location: "Amman, JO",
    focusAreas: ["Platform Scaling", "Hiring"],
    tenure: "Since 2020",
    avatarSrc: "/media/avatars/avatar-07.webp",
    avatarAlt: "Portrait of Amira Haddad, VP of Engineering",
    email: "mailto:amira@example.com",
    profileHref: "#amira-haddad",
  },
  {
    id: "kenji-takahashi",
    index: "02",
    name: "Kenji Takahashi",
    role: "Design Systems Engineer",
    location: "Osaka, JP",
    focusAreas: ["UI Primitives", "Tokens"],
    tenure: "Since 2021",
    avatarSrc: "/media/avatars/avatar-08.webp",
    avatarAlt: "Portrait of Kenji Takahashi, Design Systems Engineer",
    email: "mailto:kenji@example.com",
    profileHref: "#kenji-takahashi",
  },
  {
    id: "camille-laurent",
    index: "03",
    name: "Camille Laurent",
    role: "Product Strategist",
    location: "Lyon, FR",
    focusAreas: ["Pricing", "Enterprise UX"],
    tenure: "Since 2021",
    avatarSrc: "/media/avatars/avatar-09.webp",
    avatarAlt: "Portrait of Camille Laurent, Product Strategist",
    email: "mailto:camille@example.com",
    profileHref: "#camille-laurent",
  },
  {
    id: "samuel-boateng",
    index: "04",
    name: "Samuel Boateng",
    role: "Developer Relations",
    location: "Accra, GH",
    focusAreas: ["Docs", "Community"],
    tenure: "Since 2022",
    avatarSrc: "/media/avatars/avatar-10.webp",
    avatarAlt: "Portrait of Samuel Boateng, Developer Relations",
    email: "mailto:samuel@example.com",
    profileHref: "#samuel-boateng",
  },
  {
    id: "ingrid-halvorsen",
    index: "05",
    name: "Ingrid Halvorsen",
    role: "Data Infrastructure Lead",
    location: "Bergen, NO",
    focusAreas: ["Pipelines", "Observability"],
    tenure: "Since 2022",
    avatarSrc: "/media/avatars/avatar-11.webp",
    avatarAlt: "Portrait of Ingrid Halvorsen, Data Infrastructure Lead",
    email: "mailto:ingrid@example.com",
    profileHref: "#ingrid-halvorsen",
  },
  {
    id: "mateusz-kowalski",
    index: "06",
    name: "Mateusz Kowalski",
    role: "Accessibility Specialist",
    location: "Gdansk, PL",
    focusAreas: ["WCAG AA", "Screen Readers"],
    tenure: "Since 2023",
    avatarSrc: "/media/avatars/avatar-12.webp",
    avatarAlt: "Portrait of Mateusz Kowalski, Accessibility Specialist",
    email: "mailto:mateusz@example.com",
    profileHref: "#mateusz-kowalski",
  },
];

export function TeamFullWidthVertical({
  eyebrow = "Team directory",
  heading = "People across six time zones",
  description = "An editorial index of engineers, designers, and strategists stewarding our roadmap and open documentation.",
  members = DEFAULT_MEMBERS,
  className = "",
}: TeamFullWidthVerticalProps) {
  return (
    <section
      className={`w-full bg-background py-16 sm:py-24 text-foreground ${className}`}
      aria-labelledby="team-directory-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              {eyebrow}
            </p>
            <h2
              id="team-directory-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {description}
            </p>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
            {String(members.length).padStart(2, "0")} members
          </p>
        </div>

        <ul className="mt-12 border-t border-border">
          {members.map((member) => (
            <li
              key={member.id}
              className="group border-b border-border transition-colors hover:bg-muted/40"
            >
              <div className="grid grid-cols-1 gap-4 px-2 py-5 sm:px-4 lg:grid-cols-12 lg:items-center lg:gap-6">
                {/* Index + portrait + identity */}
                <div className="flex items-center gap-4 lg:col-span-5">
                  <span className="hidden w-7 shrink-0 font-mono text-xs font-medium text-muted-foreground tabular-nums sm:inline-block">
                    {member.index}
                  </span>
                  <img
                    src={member.avatarSrc}
                    alt={member.avatarAlt}
                    className="h-14 w-14 shrink-0 rounded-xl border border-border object-cover object-top"
                  />
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold tracking-tight text-foreground sm:text-lg">
                      {member.name}
                    </h3>
                    <p className="truncate text-xs text-muted-foreground">
                      {member.location} · {member.tenure}
                    </p>
                  </div>
                </div>

                {/* Role */}
                <div className="lg:col-span-3">
                  <p className="text-sm font-medium text-foreground">
                    {member.role}
                  </p>
                </div>

                {/* Focus area tags */}
                <div className="flex flex-wrap gap-2 lg:col-span-3">
                  {member.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center rounded-full border border-border bg-card px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
                    >
                      {area}
                    </span>
                  ))}
                </div>

                {/* Quick links */}
                <div className="flex items-center gap-2 lg:col-span-1 lg:justify-end">
                  {member.email && (
                    <a
                      href={member.email}
                      aria-label={`Email ${member.name}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-brand/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <Mail aria-hidden="true" className="h-4 w-4" />
                    </a>
                  )}
                  {member.profileHref && (
                    <a
                      href={member.profileHref}
                      aria-label={`Open profile for ${member.name}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all hover:border-brand/50 hover:text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default TeamFullWidthVertical;
