"use client";

import React, { useEffect, useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

export interface HeaderCapsuleLink {
  label: string;
  href: string;
}

export interface HeaderCapsuleProps {
  brandName?: string;
  brandHref?: string;
  links?: HeaderCapsuleLink[];
  defaultActiveLabel?: string;
  ctaLabel?: string;
  ctaHref?: string;
  sticky?: boolean;
  className?: string;
}

const DEFAULT_LINKS: HeaderCapsuleLink[] = [
  { label: "Components", href: "#components" },
  { label: "Tokens", href: "#tokens" },
  { label: "Showcase", href: "#showcase" },
  { label: "Pricing", href: "#pricing" },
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
      <circle cx="12" cy="12" r="9.5" className="stroke-foreground" strokeWidth="2" />
      <path
        d="M7 12h10M12 7v10"
        className="stroke-brand"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HeaderCapsule({
  brandName = "Gridline",
  brandHref = "#home",
  links = DEFAULT_LINKS,
  defaultActiveLabel = "Components",
  ctaLabel = "Try studio",
  ctaHref = "#studio",
  sticky = false,
  className = "",
}: HeaderCapsuleProps) {
  const [active, setActive] = useState(defaultActiveLabel);
  const [hovered, setHovered] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pillGroupId = useId();
  const sheetId = useId();

  const highlightLabel = hovered ?? active;

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={[
        sticky ? "sticky top-0 z-40" : "relative z-20",
        "w-full px-4 py-4 sm:px-6",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mx-auto flex max-w-4xl items-center justify-between rounded-full border border-border/80 bg-card/75 px-3 py-2 shadow-sm shadow-foreground/[0.03] backdrop-blur-xl sm:px-4">
        <a
          href={brandHref}
          className="inline-flex items-center gap-2 rounded-full pl-1 pr-2 text-sm font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <BrandMark />
          <span>{brandName}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          onMouseLeave={() => setHovered(null)}
          className="hidden items-center gap-0.5 rounded-full bg-muted/50 p-1 md:flex"
        >
          {links.map((link) => {
            const isHighlighted = highlightLabel === link.label;
            const isSelected = active === link.label;
            return (
              <a
                key={link.label}
                href={link.href}
                onMouseEnter={() => setHovered(link.label)}
                onFocus={() => setHovered(link.label)}
                onBlur={() => setHovered(null)}
                onClick={() => setActive(link.label)}
                aria-current={isSelected ? "page" : undefined}
                className={[
                  "relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isHighlighted
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                ].join(" ")}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId={`capsule-pill-${pillGroupId}`}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full border border-border/70 bg-background shadow-xs"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={ctaHref}
            className="inline-flex items-center gap-1 rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls={sheetId}
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/90 text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id={sheetId}
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
            className="mx-auto mt-2.5 max-w-4xl rounded-2xl border border-border/80 bg-card/95 p-3 shadow-lg backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {links.map((link) => {
                const isSelected = active === link.label;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => {
                      setActive(link.label);
                      setMobileOpen(false);
                    }}
                    aria-current={isSelected ? "page" : undefined}
                    className={[
                      "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isSelected
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                    ].join(" ")}
                  >
                    <span>{link.label}</span>
                    {isSelected && (
                      <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                    )}
                  </a>
                );
              })}
              <a
                href={ctaHref}
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{ctaLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default HeaderCapsule;
