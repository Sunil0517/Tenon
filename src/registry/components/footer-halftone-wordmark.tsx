export interface FooterHalftoneColumn {
  heading: string;
  links: { label: string; href: string }[];
}

export interface FooterHalftoneWordmarkProps {
  wordmark?: string;
  tagline?: string;
  copyright?: string;
  patternId?: string;
  columns?: FooterHalftoneColumn[];
  className?: string;
}

const DEFAULT_COLUMNS: FooterHalftoneColumn[] = [
  {
    heading: "Systems",
    links: [
      { label: "Actuators", href: "#actuators" },
      { label: "Field Compute", href: "#compute" },
      { label: "Enclosure Specs", href: "#specs" },
      { label: "Firmware Notes", href: "#firmware" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Careers", href: "#careers" },
      { label: "Press Kit", href: "#press" },
      { label: "Safety Audits", href: "#safety" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "Documentation", href: "#docs" },
      { label: "Status", href: "#status" },
      { label: "hello@monolith.systems", href: "mailto:hello@monolith.systems" },
      { label: "Munich · Pittsburgh", href: "#offices" },
    ],
  },
];

export function FooterHalftoneWordmark({
  wordmark = "MONOLITH",
  tagline = "Precision industrial robotics and fault-tolerant control hardware built for continuous field operation.",
  copyright = "© 2026 Monolith Systems. All rights reserved.",
  patternId = "tenon-halftone-wordmark-dots",
  columns = DEFAULT_COLUMNS,
  className = "",
}: FooterHalftoneWordmarkProps) {
  return (
    <footer
      className={[
        "relative w-full overflow-hidden rounded-2xl border border-border bg-card text-card-foreground",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Top Sitemap Band */}
      <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-10 pt-14 sm:px-10 lg:grid-cols-12 lg:pb-12">
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-3 w-3 rounded-[2px] bg-foreground"
            />
            <span className="text-sm font-semibold uppercase tracking-[0.22em] text-foreground">
              {wordmark}
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {tagline}
          </p>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            ISO 9001 · Hardware Revision 04
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
          {columns.map((column) => (
            <div key={column.heading}>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                {column.heading}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-foreground/85 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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

      {/* Meta Divider Row */}
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-border px-6 py-4 text-xs text-muted-foreground sm:px-10">
        <span>{copyright}</span>
        <div className="flex items-center gap-5">
          <a href="#privacy" className="transition-colors hover:text-foreground">
            Privacy
          </a>
          <a href="#terms" className="transition-colors hover:text-foreground">
            Terms
          </a>
          <a href="#security" className="transition-colors hover:text-foreground">
            Security
          </a>
        </div>
      </div>

      {/* Giant Halftone Dotted SVG Wordmark */}
      <div className="relative mt-2 w-full select-none overflow-hidden px-3 pb-0 sm:px-6">
        <svg
          viewBox="0 0 1200 220"
          role="img"
          aria-label={wordmark}
          className="block h-auto w-full translate-y-[10%] text-foreground"
        >
          <defs>
            <pattern
              id={patternId}
              width="12"
              height="12"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="4" cy="4" r="2.6" fill="currentColor" opacity="0.9" />
              <circle cx="10" cy="10" r="1.4" fill="currentColor" opacity="0.45" />
            </pattern>
            <linearGradient id={`${patternId}-fade`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="68%" stopColor="white" stopOpacity="0.88" />
              <stop offset="100%" stopColor="white" stopOpacity="0.22" />
            </linearGradient>
            <mask id={`${patternId}-mask`}>
              <rect width="1200" height="220" fill={`url(#${patternId}-fade)`} />
            </mask>
          </defs>
          <text
            x="50%"
            y="84%"
            textAnchor="middle"
            fill={`url(#${patternId})`}
            mask={`url(#${patternId}-mask)`}
            className="font-sans font-black"
            style={{
              fontSize: "198px",
              letterSpacing: "-0.045em",
            }}
          >
            {wordmark}
          </text>
        </svg>
      </div>
    </footer>
  );
}

export default FooterHalftoneWordmark;
