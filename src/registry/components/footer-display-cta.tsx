import React from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export interface FooterDisplayColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface FooterDisplayCtaProps {
  brandName?: string;
  eyebrow?: string;
  heading?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  columns?: FooterDisplayColumn[];
  locationText?: string;
  copyrightText?: string;
  className?: string;
}

const DEFAULT_COLUMNS: FooterDisplayColumn[] = [
  {
    title: "Platform",
    links: [
      { label: "Live Tracing", href: "#tracing" },
      { label: "Incident Timeline", href: "#incidents" },
      { label: "SLO Guardrails", href: "#slos" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Quickstart", href: "#quickstart" },
      { label: "OpenTelemetry", href: "#otel" },
      { label: "API Docs", href: "#api" },
      { label: "Status Page", href: "#status" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Engineering Blog", href: "#blog" },
      { label: "Security", href: "#security" },
      { label: "Careers", href: "#careers" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#privacy" },
      { label: "Terms", href: "#terms" },
      { label: "SOC 2", href: "#soc2" },
      { label: "Subprocessors", href: "#subprocessors" },
    ],
  },
];

function BrandMark() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M12 3L20.5 19.5H3.5L12 3Z"
        className="stroke-foreground"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="14.5" r="2.25" className="fill-brand" />
    </svg>
  );
}

export function FooterDisplayCta({
  brandName = "Cairn",
  eyebrow = "Get started today",
  heading = "Ready to build?",
  description = "Launch observability across your services in under ten minutes with zero sampling surprises.",
  primaryCtaLabel = "Start free trial",
  primaryCtaHref = "#trial",
  secondaryCtaLabel = "Talk to sales",
  secondaryCtaHref = "#sales",
  columns = DEFAULT_COLUMNS,
  locationText = "Built in Seattle & Zurich",
  copyrightText = "© 2026 Cairn Reliability Labs",
  className = "",
}: FooterDisplayCtaProps) {
  return (
    <footer
      className={[
        "w-full border-t border-border bg-background text-foreground",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Top Conversion Band */}
      <div className="border-b border-border bg-muted/35">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 py-14 sm:px-6 md:flex-row md:items-end lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              {eyebrow}
            </p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {heading}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              {description}
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={primaryCtaHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-xs transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span>{primaryCtaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={secondaryCtaHref}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>{secondaryCtaLabel}</span>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Multi-column Directory */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 sm:col-span-4 lg:col-span-1">
            <a
              href="#home"
              className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground"
            >
              <BrandMark />
              <span>{brandName}</span>
            </a>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Calm telemetry for teams that ship frequently.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                {column.title}
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Metadata Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>{copyrightText}</p>
          <div className="flex items-center gap-4">
            <span>{locationText}</span>
            <span className="h-3 w-px bg-border" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              99.99% uptime
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default FooterDisplayCta;
