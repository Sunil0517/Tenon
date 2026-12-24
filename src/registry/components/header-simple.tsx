"use client";

import React, { useEffect, useId, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

export interface HeaderSimpleLink {
  label: string;
  href: string;
}

export interface HeaderSimpleProps {
  brandName?: string;
  brandHref?: string;
  links?: HeaderSimpleLink[];
  ctaLabel?: string;
  ctaHref?: string;
  sticky?: boolean;
  className?: string;
}

const DEFAULT_LINKS: HeaderSimpleLink[] = [
  { label: "Product", href: "#product" },
  { label: "Pricing", href: "#pricing" },
  { label: "Changelog", href: "#changelog" },
  { label: "Docs", href: "#docs" },
];

function BrandMark() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-foreground"
    >
      <rect
        x="3"
        y="3"
        width="8"
        height="8"
        rx="2"
        className="fill-foreground"
      />
      <rect
        x="13"
        y="3"
        width="8"
        height="8"
        rx="2"
        className="fill-brand"
      />
      <rect
        x="3"
        y="13"
        width="8"
        height="8"
        rx="2"
        className="fill-foreground/30"
      />
      <rect
        x="13"
        y="13"
        width="8"
        height="8"
        rx="4"
        className="fill-foreground"
      />
    </svg>
  );
}

export function HeaderSimple({
  brandName = "Kestrel",
  brandHref = "#home",
  links = DEFAULT_LINKS,
  ctaLabel = "Start free",
  ctaHref = "#signup",
  sticky = false,
  className = "",
}: HeaderSimpleProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={[
        sticky ? "sticky top-0 z-40" : "relative z-20",
        "w-full border-b border-border bg-background/95 backdrop-blur-md",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href={brandHref}
          className="inline-flex items-center gap-2.5 rounded-md text-sm font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <BrandMark />
          <span>{brandName}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {link.label}
            </a>
          ))}
          <a
            href={ctaHref}
            className="ml-3 inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground shadow-xs transition-all hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
        >
          {open ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      <div
        id={panelId}
        className={[
          "overflow-hidden border-t border-border bg-background transition-all duration-200 ease-out md:hidden",
          open ? "max-h-96 opacity-100" : "pointer-events-none max-h-0 border-t-0 opacity-0",
        ].join(" ")}
      >
        <nav
          aria-label="Mobile navigation"
          className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {link.label}
            </a>
          ))}
          <a
            href={ctaHref}
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}

export default HeaderSimple;
