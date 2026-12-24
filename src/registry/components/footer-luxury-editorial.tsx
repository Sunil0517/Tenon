export interface EditorialFooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

export interface FooterLuxuryEditorialProps {
  brandName?: string;
  eyebrow?: string;
  headline?: string;
  newsletterLabel?: string;
  newsletterPlaceholder?: string;
  columns?: EditorialFooterColumn[];
  copyright?: string;
  location?: string;
  className?: string;
}

const DEFAULT_COLUMNS: EditorialFooterColumn[] = [
  {
    heading: "Catalogue",
    links: [
      { label: "New Releases", href: "#releases" },
      { label: "Monographs", href: "#monographs" },
      { label: "Backlist Archive", href: "#archive" },
      { label: "Limited Editions", href: "#editions" },
    ],
  },
  {
    heading: "The House",
    links: [
      { label: "Editorial Desk", href: "#editorial" },
      { label: "Bookshops", href: "#stockists" },
      { label: "Reading Room", href: "#reading-room" },
      { label: "Submissions", href: "#submissions" },
    ],
  },
  {
    heading: "Correspondence",
    links: [
      { label: "Press Office", href: "#press" },
      { label: "Rights & Licensing", href: "#rights" },
      { label: "desk@sablepress.org", href: "mailto:desk@sablepress.org" },
    ],
  },
];

export function FooterLuxuryEditorial({
  brandName = "Sable Press",
  eyebrow = "Quarterly Dispatch",
  headline = "Essays on architecture, quiet craft, and enduring print.",
  newsletterLabel = "Subscribe to the seasonal letter",
  newsletterPlaceholder = "Your email address",
  columns = DEFAULT_COLUMNS,
  copyright = "© 2026 Sable Press",
  location = "Edinburgh · Kyoto",
  className = "",
}: FooterLuxuryEditorialProps) {
  return (
    <footer
      className={[
        "w-full rounded-2xl border border-border bg-background px-6 py-14 text-foreground sm:px-10 sm:py-16 lg:px-14",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mx-auto max-w-6xl">
        {/* Top Editorial CTA & Hairline Newsletter Form */}
        <div className="grid gap-10 border-b border-border pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted-foreground">
              {eyebrow}
            </p>
            <h2
              className="mt-4 max-w-xl text-3xl font-normal leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              {headline}
            </h2>
          </div>

          <form
            action="#subscribed"
            method="get"
            className="w-full max-w-md lg:col-span-5 lg:justify-self-end"
            aria-label="Newsletter subscription"
          >
            <label
              htmlFor="editorial-footer-email"
              className="block text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground"
            >
              {newsletterLabel}
            </label>
            <div className="mt-3 flex items-center gap-3 border-b border-foreground/30 pb-2.5 transition-colors focus-within:border-foreground">
              <input
                id="editorial-footer-email"
                name="email"
                type="email"
                required
                placeholder={newsletterPlaceholder}
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 text-[11px] font-medium uppercase tracking-[0.24em] text-foreground transition-opacity hover:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Join
              </button>
            </div>
            <p className="mt-2.5 text-[11px] text-muted-foreground">
              Four letters a year. Unsubscribe anytime with one click.
            </p>
          </form>
        </div>

        {/* Calm Column Hierarchy */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p
              className="text-xl tracking-[0.06em] text-foreground"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              {brandName}
            </p>
            <p className="mt-3 max-w-xs text-xs leading-relaxed tracking-wide text-muted-foreground">
              Independent publisher of clothbound editions, architectural surveys, and contemporary essays since 2012.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:col-span-2 sm:grid-cols-3 lg:col-span-8">
            {columns.map((column) => (
              <div key={column.heading}>
                <h3 className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
                  {column.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Quiet Baseline */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          <span>{copyright}</span>
          <span>{location}</span>
          <div className="flex items-center gap-6">
            <a href="#colophon" className="transition-colors hover:text-foreground">
              Colophon
            </a>
            <a href="#privacy" className="transition-colors hover:text-foreground">
              Privacy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default FooterLuxuryEditorial;
