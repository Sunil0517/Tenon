import { ArrowUpRight } from "lucide-react";

export interface PressMention {
  id: string;
  publication: string;
  logoSrc: string;
  logoAlt: string;
  quote: string;
  section: string;
  date: string;
  href?: string;
}

export interface LogosAwardsPressProps {
  eyebrow?: string;
  heading?: string;
  pressKitLabel?: string;
  pressKitHref?: string;
  mentions?: PressMention[];
  className?: string;
}

const DEFAULT_MENTIONS: PressMention[] = [
  {
    id: "fieldnote-review",
    publication: "fieldnote",
    logoSrc: "/media/logos/fieldnote.svg",
    logoAlt: "fieldnote",
    quote:
      "A refreshingly disciplined toolkit that removes layout guesswork without locking teams into a heavy runtime.",
    section: "Product Review",
    date: "Oct 2026",
    href: "#press-fieldnote",
  },
  {
    id: "meridian-feature",
    publication: "Meridian",
    logoSrc: "/media/logos/meridian.svg",
    logoAlt: "Meridian",
    quote:
      "Every section ships with calm typographic hierarchy and dark mode parity straight out of the box.",
    section: "Design Systems",
    date: "Sep 2026",
    href: "#press-meridian",
  },
  {
    id: "halcyon-journal",
    publication: "Halcyon",
    logoSrc: "/media/logos/halcyon.svg",
    logoAlt: "Halcyon",
    quote:
      "Probably the cleanest way for small product studios to assemble editorial landing pages in an afternoon.",
    section: "Quarterly Index",
    date: "Aug 2026",
    href: "#press-halcyon",
  },
  {
    id: "cairn-dispatch",
    publication: "cairn",
    logoSrc: "/media/logos/cairn.svg",
    logoAlt: "cairn",
    quote:
      "Semantic tokens and zero bloat make customization feel effortless when migrating legacy marketing pages.",
    section: "Frontend Craft",
    date: "Jul 2026",
    href: "#press-cairn",
  },
];

export function LogosAwardsPress({
  eyebrow = "As featured in",
  heading = "Press notes and editorial reviews",
  pressKitLabel = "Download press kit",
  pressKitHref = "#press-kit",
  mentions = DEFAULT_MENTIONS,
  className = "",
}: LogosAwardsPressProps) {
  return (
    <section
      className={`w-full bg-background py-16 text-foreground md:py-24 ${className}`.trim()}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            {eyebrow ? (
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                {eyebrow}
              </p>
            ) : null}
            {heading ? (
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                {heading}
              </h2>
            ) : null}
          </div>

          {pressKitLabel ? (
            <a
              href={pressKitHref}
              className="group inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>{pressKitLabel}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          ) : null}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {mentions.map((mention) => (
            <a
              key={mention.id}
              href={mention.href ?? `#${mention.id}`}
              className="group flex h-full flex-col justify-between rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-foreground/20 hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <img
                    src={mention.logoSrc}
                    alt={mention.logoAlt}
                    width={140}
                    height={36}
                    className="h-6 w-auto opacity-75 transition-opacity duration-200 group-hover:opacity-100 dark:invert"
                  />
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground tabular-nums">
                    {mention.date}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                      aria-hidden="true"
                    />
                  </span>
                </div>

                <blockquote className="mt-6 text-base leading-relaxed text-foreground/90">
                  &ldquo;{mention.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-3.5 text-xs text-muted-foreground">
                <span>{mention.section}</span>
                <span className="font-medium text-foreground/80 transition-colors group-hover:text-foreground">
                  Read excerpt
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LogosAwardsPress;
