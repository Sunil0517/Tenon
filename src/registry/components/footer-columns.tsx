import React from "react";
import { Github, Linkedin, Twitter } from "lucide-react";

export interface FooterColumnLink {
  label: string;
  href: string;
  badge?: string;
}

export interface FooterColumnGroup {
  title: string;
  links: FooterColumnLink[];
}

export interface FooterColumnsProps {
  brandName?: string;
  brandHref?: string;
  tagline?: string;
  statusLabel?: string;
  statusHref?: string;
  columns?: FooterColumnGroup[];
  copyrightText?: string;
  legalLinks?: FooterColumnLink[];
  className?: string;
}

const DEFAULT_COLUMNS: FooterColumnGroup[] = [
  {
    title: "Product",
    links: [
      { label: "Workspaces", href: "#workspaces" },
      { label: "Templates", href: "#templates" },
      { label: "Integrations", href: "#integrations" },
      { label: "Pricing", href: "#pricing" },
      { label: "Changelog", href: "#changelog", badge: "New" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Documentation", href: "#docs" },
      { label: "API Reference", href: "#api" },
      { label: "CLI Tooling", href: "#cli" },
      { label: "SDKs", href: "#sdks" },
      { label: "System Status", href: "#status" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Blog", href: "#blog" },
      { label: "Careers", href: "#careers" },
      { label: "Press Kit", href: "#press" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Guides", href: "#guides" },
      { label: "Customer Stories", href: "#stories" },
      { label: "Security", href: "#security" },
      { label: "Community", href: "#community" },
      { label: "Help Center", href: "#help" },
    ],
  },
];

const DEFAULT_LEGAL_LINKS: FooterColumnLink[] = [
  { label: "Privacy Policy", href: "#privacy" },
  { label: "Terms of Service", href: "#terms" },
  { label: "Cookie Preferences", href: "#cookies" },
  { label: "DPA", href: "#dpa" },
];

function BrandMark() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="2" y="2" width="20" height="20" rx="6" className="fill-primary" />
      <path
        d="M8 8.5h8M8 12h5.5M8 15.5h3.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="text-primary-foreground"
      />
      <circle cx="15.5" cy="15.5" r="1.75" className="fill-brand" />
    </svg>
  );
}

export function FooterColumns({
  brandName = "Fieldnote",
  brandHref = "#home",
  tagline = "Structured research notebooks and living product specs for fast-moving engineering teams.",
  statusLabel = "All systems operational",
  statusHref = "#status",
  columns = DEFAULT_COLUMNS,
  copyrightText = "© 2026 Fieldnote Inc. All rights reserved.",
  legalLinks = DEFAULT_LEGAL_LINKS,
  className = "",
}: FooterColumnsProps) {
  return (
    <footer
      className={[
        "w-full border-t border-border bg-card text-card-foreground",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="col-span-2 flex flex-col justify-between gap-6 md:col-span-6 lg:col-span-4 lg:pr-8">
            <div>
              <a
                href={brandHref}
                className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80"
              >
                <BrandMark />
                <span>{brandName}</span>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                {tagline}
              </p>
              <a
                href={statusHref}
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/70 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>{statusLabel}</span>
              </a>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="#github"
                aria-label="GitHub"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:text-foreground"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#twitter"
                aria-label="Twitter"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:text-foreground"
              >
                <Twitter className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#linkedin"
                aria-label="LinkedIn"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 4 Sitemap Columns */}
          {columns.map((column) => (
            <div key={column.title} className="col-span-1 md:col-span-3 lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span>{link.label}</span>
                      {link.badge && (
                        <span className="rounded-full bg-brand/10 px-1.5 py-0.5 text-[10px] font-medium text-brand">
                          {link.badge}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">{copyrightText}</p>
          <nav
            aria-label="Legal links"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {legalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

export default FooterColumns;
