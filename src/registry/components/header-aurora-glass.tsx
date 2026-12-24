"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ChevronDown,
  Layers,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

export interface AuroraDropdownItem {
  title: string;
  description: string;
  href: string;
  iconKey?: "activity" | "layers" | "shield" | "sparkles";
}

export interface HeaderAuroraGlassLink {
  label: string;
  href: string;
}

export interface HeaderAuroraGlassProps {
  brandName?: string;
  brandHref?: string;
  dropdownLabel?: string;
  dropdownItems?: AuroraDropdownItem[];
  links?: HeaderAuroraGlassLink[];
  loginLabel?: string;
  loginHref?: string;
  ctaLabel?: string;
  ctaHref?: string;
  sticky?: boolean;
  className?: string;
}

const DEFAULT_DROPDOWN: AuroraDropdownItem[] = [
  {
    title: "Live Tracing",
    description: "Follow latency across services in real time.",
    href: "#tracing",
    iconKey: "activity",
  },
  {
    title: "Incident Timeline",
    description: "Correlate deploys, alerts, and root causes.",
    href: "#incidents",
    iconKey: "layers",
  },
  {
    title: "SLO Guardrails",
    description: "Catch error-budget burn before users notice.",
    href: "#slos",
    iconKey: "shield",
  },
  {
    title: "AI Summaries",
    description: "Draft crisp postmortems from raw telemetry.",
    href: "#summaries",
    iconKey: "sparkles",
  },
];

const DEFAULT_LINKS: HeaderAuroraGlassLink[] = [
  { label: "Enterprise", href: "#enterprise" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "#docs" },
];

function DropdownIcon({ kind }: { kind?: AuroraDropdownItem["iconKey"] }) {
  switch (kind) {
    case "layers":
      return <Layers className="h-4 w-4 text-brand" aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className="h-4 w-4 text-brand" aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className="h-4 w-4 text-brand" aria-hidden="true" />;
    case "activity":
    default:
      return <Activity className="h-4 w-4 text-brand" aria-hidden="true" />;
  }
}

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

export function HeaderAuroraGlass({
  brandName = "Cairn",
  brandHref = "#home",
  dropdownLabel = "Platform",
  dropdownItems = DEFAULT_DROPDOWN,
  links = DEFAULT_LINKS,
  loginLabel = "Log in",
  loginHref = "#login",
  ctaLabel = "Book demo",
  ctaHref = "#demo",
  sticky = false,
  className = "",
}: HeaderAuroraGlassProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownId = useId();
  const mobileId = useId();

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <header
      className={[
        sticky ? "sticky top-0 z-40" : "relative z-20",
        "w-full border-b border-border/80 bg-card/70 backdrop-blur-xl",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Ultra-subtle top edge brand shimmer */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden">
        <motion.div
          initial={{ x: "-35%" }}
          animate={{ x: ["-35%", "35%", "-35%"] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="h-full w-full bg-gradient-to-r from-transparent via-brand/70 to-transparent"
        />
      </div>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <a
            href={brandHref}
            className="inline-flex items-center gap-2 rounded-md text-sm font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <BrandMark />
            <span>{brandName}</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-expanded={dropdownOpen}
                aria-controls={dropdownId}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{dropdownLabel}</span>
                <ChevronDown
                  className={[
                    "h-3.5 w-3.5 transition-transform duration-200",
                    dropdownOpen ? "rotate-180 text-foreground" : "",
                  ].join(" ")}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    id={dropdownId}
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] as const }}
                    className="absolute left-0 top-full mt-2 w-[30rem] rounded-2xl border border-border bg-popover/95 p-2 shadow-xl shadow-foreground/[0.06] backdrop-blur-xl"
                  >
                    <div className="grid grid-cols-2 gap-1">
                      {dropdownItems.map((item) => (
                        <a
                          key={item.title}
                          href={item.href}
                          onClick={() => setDropdownOpen(false)}
                          className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background transition-colors group-hover:border-brand/40">
                            <DropdownIcon kind={item.iconKey} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-foreground">
                              {item.title}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                              {item.description}
                            </p>
                          </div>
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={loginHref}
            className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {loginLabel}
          </a>
          <a
            href={ctaHref}
            className="relative inline-flex items-center justify-center overflow-hidden rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-xs transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          >
            {ctaLabel}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls={mobileId}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background/80 text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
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
            id={mobileId}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] as const }}
            className="overflow-hidden border-t border-border bg-card/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto max-w-6xl space-y-4 px-4 py-4 sm:px-6">
              <div>
                <p className="px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {dropdownLabel}
                </p>
                <div className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {dropdownItems.map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-start gap-2.5 rounded-lg p-2.5 transition-colors hover:bg-accent"
                    >
                      <DropdownIcon kind={item.iconKey} />
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {item.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1 border-t border-border pt-3">
                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-2.5 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2 border-t border-border pt-3">
                <a
                  href={loginHref}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground"
                >
                  {loginLabel}
                </a>
                <a
                  href={ctaHref}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                >
                  {ctaLabel}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default HeaderAuroraGlass;
