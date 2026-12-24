"use client";

import React, { useEffect, useId, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

export interface HeaderClassicLink {
  label: string;
  href: string;
  active?: boolean;
}

export interface HeaderClassicProps {
  brandName?: string;
  brandHref?: string;
  links?: HeaderClassicLink[];
  secondaryActionLabel?: string;
  secondaryActionHref?: string;
  primaryActionLabel?: string;
  primaryActionHref?: string;
  sticky?: boolean;
  className?: string;
}

const DEFAULT_LINKS: HeaderClassicLink[] = [
  { label: "Features", href: "#features", active: true },
  { label: "Workflows", href: "#workflows" },
  { label: "Customers", href: "#customers" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "#docs" },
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
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="6"
        className="fill-primary"
      />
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

export function HeaderClassic({
  brandName = "Fieldnote",
  brandHref = "#home",
  links = DEFAULT_LINKS,
  secondaryActionLabel = "Sign in",
  secondaryActionHref = "#signin",
  primaryActionLabel = "Get started",
  primaryActionHref = "#signup",
  sticky = false,
  className = "",
}: HeaderClassicProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const mobileId = useId();

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  return (
    <header
      className={[
        sticky ? "sticky top-0 z-40" : "relative z-20",
        "w-full border-b border-border bg-card/90 backdrop-blur-md",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-2 items-center px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="flex items-center justify-self-start">
          <a
            href={brandHref}
            className="inline-flex items-center gap-2.5 rounded-md text-sm font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <BrandMark />
            <span>{brandName}</span>
          </a>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center justify-center gap-1 justify-self-center lg:flex"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              aria-current={link.active ? "page" : undefined}
              className={[
                "rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                link.active
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
              ].join(" ")}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 justify-self-end lg:flex">
          <a
            href={secondaryActionHref}
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {secondaryActionLabel}
          </a>
          <a
            href={primaryActionHref}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-xs transition-all hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          >
            <span>{primaryActionLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-center justify-self-end lg:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls={mobileId}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id={mobileId}
        className={[
          "overflow-hidden border-t border-border bg-card transition-all duration-200 ease-out lg:hidden",
          menuOpen
            ? "max-h-[28rem] opacity-100"
            : "pointer-events-none max-h-0 border-t-0 opacity-0",
        ].join(" ")}
      >
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                aria-current={link.active ? "page" : undefined}
                className={[
                  "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  link.active
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                ].join(" ")}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 grid grid-cols-1 gap-2 border-t border-border pt-4 sm:grid-cols-2">
            <a
              href={secondaryActionHref}
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {secondaryActionLabel}
            </a>
            <a
              href={primaryActionHref}
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>{primaryActionLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export default HeaderClassic;
