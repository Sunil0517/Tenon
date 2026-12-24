"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Globe, Mail } from "lucide-react";

export interface BentoSocialTile {
  label: string;
  handle: string;
  href: string;
}

export interface BentoSitemapGroup {
  title: string;
  links: { label: string; href: string }[];
}

export interface FooterInteractiveBentoProps {
  brandName?: string;
  tagline?: string;
  email?: string;
  statusText?: string;
  timezoneNote?: string;
  socialTiles?: BentoSocialTile[];
  sitemapGroups?: BentoSitemapGroup[];
  copyright?: string;
  className?: string;
}

const DEFAULT_SOCIAL_TILES: BentoSocialTile[] = [
  { label: "GitHub", handle: "@bramwell-dev", href: "#github" },
  { label: "X / Twitter", handle: "@bramwell", href: "#twitter" },
  { label: "Are.na", handle: "bramwell-archive", href: "#arena" },
  { label: "Read.cv", handle: "bramwell", href: "#readcv" },
];

const DEFAULT_SITEMAP: BentoSitemapGroup[] = [
  {
    title: "Studio",
    links: [
      { label: "Selected Work", href: "#work" },
      { label: "Capabilities", href: "#capabilities" },
      { label: "Open Source", href: "#oss" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Field Notes", href: "#notes" },
      { label: "Design Systems", href: "#systems" },
      { label: "Colophon", href: "#colophon" },
    ],
  },
];

export function FooterInteractiveBento({
  brandName = "Bramwell",
  tagline = "Design engineering studio crafting tactile interfaces, web tools, and durable component libraries.",
  email = "hello@bramwell.studio",
  statusText = "Available for Q2",
  timezoneNote = "CET · Remote friendly",
  socialTiles = DEFAULT_SOCIAL_TILES,
  sitemapGroups = DEFAULT_SITEMAP,
  copyright = "© 2026 Bramwell Studio",
  className = "",
}: FooterInteractiveBentoProps) {
  const [copied, setCopied] = React.useState(false);
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(email);
      }
    } catch {
      // Clipboard may be blocked in sandboxed previews; still provide visual feedback.
    }
    setCopied(true);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setCopied(false);
    }, 2200);
  };

  const hoverMotion = shouldReduceMotion ? undefined : { y: -2 };

  return (
    <footer
      className={[
        "w-full rounded-2xl border border-border bg-muted/40 p-4 sm:p-6",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-3 md:grid-cols-12">
        {/* Brand & Copyable Email Tile */}
        <div className="flex flex-col justify-between gap-8 rounded-2xl border border-border bg-card p-6 md:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-lg font-semibold tracking-tight text-foreground">
                {brandName}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3 py-1 text-[11px] font-medium text-foreground">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {statusText}
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              {tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              onClick={handleCopyEmail}
              whileHover={hoverMotion}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              aria-label={`Copy email address ${email}`}
              className="inline-flex items-center gap-2.5 rounded-full bg-primary px-4 py-2.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-mono">{email}</span>
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-400 dark:text-emerald-600" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
              )}
            </motion.button>
            <span
              role="status"
              aria-live="polite"
              className="text-xs text-muted-foreground"
            >
              {copied ? "Copied to clipboard" : "Click pill to copy email"}
            </span>
          </div>
        </div>

        {/* Sitemap Tile */}
        <div className="grid grid-cols-2 gap-6 rounded-2xl border border-border bg-card p-6 md:col-span-5">
          {sitemapGroups.map((group) => (
            <div key={group.title}>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                {group.title}
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {group.links.map((link) => (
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

        {/* Social Tiles Row */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:col-span-12">
          {socialTiles.map((tile) => (
            <motion.a
              key={tile.label}
              href={tile.href}
              whileHover={hoverMotion}
              transition={shouldReduceMotion ? { duration: 0.01 } : { type: "spring", stiffness: 420, damping: 28 }}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-4 transition-colors hover:border-foreground/25 hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">
                  {tile.label}
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
              </div>
              <span className="mt-4 truncate font-mono text-[11px] text-muted-foreground">
                {tile.handle}
              </span>
            </motion.a>
          ))}
        </div>

        {/* Bottom Meta Pill Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card px-5 py-3.5 text-xs text-muted-foreground md:col-span-12">
          <span>{copyright}</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            {timezoneNote}
          </span>
        </div>
      </div>
    </footer>
  );
}

export default FooterInteractiveBento;
