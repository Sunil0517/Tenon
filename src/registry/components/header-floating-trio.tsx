"use client";

import React, { useEffect, useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";

export interface HeaderFloatingTrioLink {
  label: string;
  href: string;
}

export interface HeaderFloatingTrioProps {
  brandName?: string;
  brandHref?: string;
  links?: HeaderFloatingTrioLink[];
  secondaryLabel?: string;
  secondaryHref?: string;
  ctaLabel?: string;
  ctaHref?: string;
  sticky?: boolean;
  className?: string;
}

const DEFAULT_LINKS: HeaderFloatingTrioLink[] = [
  { label: "Pipelines", href: "#pipelines" },
  { label: "Connectors", href: "#connectors" },
  { label: "Security", href: "#security" },
  { label: "Pricing", href: "#pricing" },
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
      <path
        d="M4 16.5L12 5l8 11.5"
        className="stroke-foreground"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 19h9"
        className="stroke-brand"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HeaderFloatingTrio({
  brandName = "Harbor",
  brandHref = "#home",
  links = DEFAULT_LINKS,
  secondaryLabel = "Sign in",
  secondaryHref = "#signin",
  ctaLabel = "Deploy",
  ctaHref = "#deploy",
  sticky = false,
  className = "",
}: HeaderFloatingTrioProps) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>(links[0]?.label ?? "");
  const [mobileOpen, setMobileOpen] = useState(false);
  const layoutKey = useId();
  const drawerId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const islandClass = [
    "rounded-full border backdrop-blur-xl transition-all duration-200",
    scrolled
      ? "border-border bg-card/90 shadow-md shadow-foreground/[0.06]"
      : "border-border/80 bg-card/70 shadow-xs",
  ].join(" ");

  return (
    <header
      className={[
        sticky ? "sticky top-0 z-40" : "relative z-20",
        "w-full px-4 py-4 sm:px-6 lg:px-8",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        {/* Left Island: Brand Pill */}
        <motion.a
          href={brandHref}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
          className={[
            islandClass,
            "inline-flex h-11 items-center gap-2 px-4 text-sm font-semibold tracking-tight text-foreground hover:border-foreground/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          ].join(" ")}
        >
          <BrandMark />
          <span>{brandName}</span>
        </motion.a>

        {/* Center Island: Nav Cluster */}
        <motion.nav
          aria-label="Primary navigation"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05, ease: [0.22, 1, 0.36, 1] as const }}
          className={[islandClass, "hidden h-11 items-center gap-1 px-1.5 md:flex"].join(
            " "
          )}
        >
          {links.map((link) => {
            const isActive = active === link.label;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setActive(link.label)}
                aria-current={isActive ? "page" : undefined}
                className={[
                  "relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                ].join(" ")}
              >
                {isActive && (
                  <motion.span
                    layoutId={`trio-active-${layoutKey}`}
                    transition={{ type: "spring", stiffness: 450, damping: 36 }}
                    className="absolute inset-0 rounded-full bg-muted"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </motion.nav>

        {/* Right Island: Actions Pill */}
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const }}
          className={[islandClass, "hidden h-11 items-center gap-1.5 px-1.5 md:flex"].join(
            " "
          )}
        >
          <a
            href={secondaryHref}
            className="rounded-full px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {secondaryLabel}
          </a>
          <a
            href={ctaHref}
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-primary px-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </motion.div>

        {/* Mobile Menu Trigger Island */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls={drawerId}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className={[
            islandClass,
            "inline-flex h-11 w-11 items-center justify-center text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden",
          ].join(" ")}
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
            id={drawerId}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
            className="mx-auto mt-3 max-w-6xl rounded-2xl border border-border bg-card/95 p-3 shadow-lg backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => {
                    setActive(link.label);
                    setMobileOpen(false);
                  }}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-border pt-3">
              <a
                href={secondaryHref}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-xl border border-border bg-background px-4 py-2 text-sm font-medium text-foreground"
              >
                {secondaryLabel}
              </a>
              <a
                href={ctaHref}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default HeaderFloatingTrio;
