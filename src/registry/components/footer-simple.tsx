import React from "react";
import { Github, Globe, Mail, Twitter } from "lucide-react";

export interface FooterSimpleLink {
  label: string;
  href: string;
}

export interface FooterSimpleSocial {
  label: string;
  href: string;
  iconKey: "github" | "twitter" | "globe" | "mail";
}

export interface FooterSimpleProps {
  brandName?: string;
  brandHref?: string;
  links?: FooterSimpleLink[];
  socials?: FooterSimpleSocial[];
  copyrightText?: string;
  licenseText?: string;
  className?: string;
}

const DEFAULT_LINKS: FooterSimpleLink[] = [
  { label: "Product", href: "#product" },
  { label: "Docs", href: "#docs" },
  { label: "Changelog", href: "#changelog" },
  { label: "Privacy", href: "#privacy" },
  { label: "Terms", href: "#terms" },
];

const DEFAULT_SOCIALS: FooterSimpleSocial[] = [
  { label: "GitHub", href: "#github", iconKey: "github" },
  { label: "X / Twitter", href: "#twitter", iconKey: "twitter" },
  { label: "Website", href: "#website", iconKey: "globe" },
  { label: "Email", href: "mailto:hello@kestrel.example", iconKey: "mail" },
];

function BrandMark() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="3" y="3" width="8" height="8" rx="2" className="fill-foreground" />
      <rect x="13" y="3" width="8" height="8" rx="2" className="fill-brand" />
      <rect x="3" y="13" width="8" height="8" rx="2" className="fill-foreground/30" />
      <rect x="13" y="13" width="8" height="8" rx="4" className="fill-foreground" />
    </svg>
  );
}

function SocialIcon({ kind }: { kind: FooterSimpleSocial["iconKey"] }) {
  const cls = "h-4 w-4";
  switch (kind) {
    case "twitter":
      return <Twitter className={cls} aria-hidden="true" />;
    case "globe":
      return <Globe className={cls} aria-hidden="true" />;
    case "mail":
      return <Mail className={cls} aria-hidden="true" />;
    case "github":
    default:
      return <Github className={cls} aria-hidden="true" />;
  }
}

export function FooterSimple({
  brandName = "Kestrel",
  brandHref = "#home",
  links = DEFAULT_LINKS,
  socials = DEFAULT_SOCIALS,
  copyrightText = "© 2026 Kestrel Systems",
  licenseText = "MIT Licensed",
  className = "",
}: FooterSimpleProps) {
  return (
    <footer
      className={[
        "w-full border-t border-border bg-background",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-8 sm:px-6 md:flex-row lg:px-8">
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-3">
          <a
            href={brandHref}
            className="inline-flex items-center gap-2 rounded-md text-sm font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <BrandMark />
            <span>{brandName}</span>
          </a>
          <span className="hidden h-3.5 w-px bg-border sm:inline-block" aria-hidden="true" />
          <p className="text-xs text-muted-foreground">
            {copyrightText} · {licenseText}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          {socials.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-label={item.label}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-muted-foreground transition-colors hover:border-border hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <SocialIcon kind={item.iconKey} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default FooterSimple;
