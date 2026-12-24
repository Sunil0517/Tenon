"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  ChevronDown,
  Code2,
  Compass,
  GitBranch,
  Menu,
  Palette,
  X,
} from "lucide-react";

export interface MegaMenuItem {
  title: string;
  description: string;
  href: string;
  iconKey: "chart" | "branch" | "palette" | "book" | "code" | "compass";
}

export interface MegaMenuSpotlight {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  ctaLabel: string;
}

export interface MegaMenuGroup {
  label: string;
  items: MegaMenuItem[];
  spotlight: MegaMenuSpotlight;
}

export interface HeaderSpotlightMegaProps {
  brandName?: string;
  brandHref?: string;
  groups?: MegaMenuGroup[];
  directLinks?: { label: string; href: string }[];
  secondaryLabel?: string;
  secondaryHref?: string;
  ctaLabel?: string;
  ctaHref?: string;
  sticky?: boolean;
  className?: string;
}

const DEFAULT_GROUPS: MegaMenuGroup[] = [
  {
    label: "Product",
    items: [
      {
        title: "Product Analytics",
        description: "Cohort retention, funnels, and live query paths.",
        href: "#analytics",
        iconKey: "chart",
      },
      {
        title: "Workflow Canvas",
        description: "Automate triggers across webhooks and queues.",
        href: "#workflows",
        iconKey: "branch",
      },
      {
        title: "Design Tokens",
        description: "Sync themes between Figma variables and code.",
        href: "#tokens",
        iconKey: "palette",
      },
    ],
    spotlight: {
      eyebrow: "New Release",
      title: "Real-time Funnel Explorer 2.0",
      description:
        "Break down activation drop-offs by release flag, region, and device without waiting on nightly jobs.",
      href: "#funnels-release",
      imageSrc: "/media/features/analytics-dashboard.svg",
      imageAlt: "Preview of the Meridian analytics dashboard showing conversion funnels",
      ctaLabel: "Read release notes",
    },
  },
  {
    label: "Developers",
    items: [
      {
        title: "Quickstart Guides",
        description: "Instrument Next.js and Node apps in five minutes.",
        href: "#quickstart",
        iconKey: "compass",
      },
      {
        title: "SDK Reference",
        description: "Typed clients for TypeScript, Python, and Go.",
        href: "#sdk",
        iconKey: "code",
      },
      {
        title: "Architecture Docs",
        description: "Schema design, batching, and edge ingestion.",
        href: "#architecture",
        iconKey: "book",
      },
    ],
    spotlight: {
      eyebrow: "Automation",
      title: "Visual Workflow Builder",
      description:
        "Compose event pipelines with branching rules, retries, and live payload inspection.",
      href: "#workflow-builder",
      imageSrc: "/media/features/workflow-canvas.svg",
      imageAlt: "Node-based workflow canvas linking events to downstream actions",
      ctaLabel: "Explore workflows",
    },
  },
];

const DEFAULT_DIRECT_LINKS = [
  { label: "Pricing", href: "#pricing" },
  { label: "Customers", href: "#customers" },
];

function MegaIcon({ kind }: { kind: MegaMenuItem["iconKey"] }) {
  const cls = "h-4 w-4 text-brand";
  switch (kind) {
    case "branch":
      return <GitBranch className={cls} aria-hidden="true" />;
    case "palette":
      return <Palette className={cls} aria-hidden="true" />;
    case "book":
      return <BookOpen className={cls} aria-hidden="true" />;
    case "code":
      return <Code2 className={cls} aria-hidden="true" />;
    case "compass":
      return <Compass className={cls} aria-hidden="true" />;
    case "chart":
    default:
      return <BarChart3 className={cls} aria-hidden="true" />;
  }
}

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
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" className="fill-primary" />
      <path
        d="M7 16V9l5 4 5-4v7"
        className="stroke-primary-foreground"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="7.2" r="1.4" className="fill-brand" />
    </svg>
  );
}

export function HeaderSpotlightMega({
  brandName = "Meridian",
  brandHref = "#home",
  groups = DEFAULT_GROUPS,
  directLinks = DEFAULT_DIRECT_LINKS,
  secondaryLabel = "Sign in",
  secondaryHref = "#signin",
  ctaLabel = "Start building",
  ctaHref = "#start",
  sticky = false,
  className = "",
}: HeaderSpotlightMegaProps) {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const mobileId = useId();

  const activeGroup = groups.find((group) => group.label === openGroup) ?? null;

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpenGroup(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenGroup(null);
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
      ref={containerRef}
      onMouseLeave={() => setOpenGroup(null)}
      className={[
        sticky ? "sticky top-0 z-40" : "relative z-30",
        "w-full border-b border-border bg-background/95 backdrop-blur-md",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <a
            href={brandHref}
            className="inline-flex items-center gap-2.5 rounded-md text-sm font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <BrandMark />
            <span>{brandName}</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {groups.map((group) => {
              const isOpen = openGroup === group.label;
              return (
                <button
                  key={group.label}
                  type="button"
                  onMouseEnter={() => setOpenGroup(group.label)}
                  onClick={() => setOpenGroup(isOpen ? null : group.label)}
                  aria-expanded={isOpen}
                  className={[
                    "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isOpen
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                  ].join(" ")}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={[
                      "h-3.5 w-3.5 transition-transform duration-200",
                      isOpen ? "rotate-180" : "",
                    ].join(" ")}
                    aria-hidden="true"
                  />
                </button>
              );
            })}

            {directLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onMouseEnter={() => setOpenGroup(null)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={secondaryHref}
            className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {secondaryLabel}
          </a>
          <a
            href={ctaHref}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-xs transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls={mobileId}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-muted md:hidden"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Desktop Mega Panel */}
      <AnimatePresence mode="wait">
        {activeGroup && (
          <motion.div
            key={activeGroup.label}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
            className="absolute inset-x-0 top-full hidden border-b border-border bg-popover/98 shadow-xl shadow-foreground/[0.06] backdrop-blur-xl md:block"
          >
            <div className="mx-auto grid max-w-6xl grid-cols-12 gap-6 px-6 py-6 lg:px-8">
              <div className="col-span-7 flex flex-col justify-between gap-2">
                <p className="px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {activeGroup.label} suite
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  {activeGroup.items.map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      onClick={() => setOpenGroup(null)}
                      className="group flex items-start gap-3.5 rounded-xl border border-transparent p-3 transition-all hover:border-border hover:bg-accent/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card shadow-2xs transition-colors group-hover:border-brand/40">
                        <MegaIcon kind={item.iconKey} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-medium text-foreground">
                            {item.title}
                          </span>
                          <ArrowRight
                            className="h-3.5 w-3.5 -translate-x-1 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="col-span-5">
                <a
                  href={activeGroup.spotlight.href}
                  onClick={() => setOpenGroup(null)}
                  className="group block overflow-hidden rounded-2xl border border-border bg-card p-3 transition-colors hover:border-brand/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-border/70 bg-muted">
                    <img
                      src={activeGroup.spotlight.imageSrc}
                      alt={activeGroup.spotlight.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-3 px-1 pb-1">
                    <span className="inline-flex rounded-full bg-brand/10 px-2.5 py-0.5 text-[11px] font-medium text-brand">
                      {activeGroup.spotlight.eyebrow}
                    </span>
                    <p className="mt-2 text-sm font-semibold text-foreground">
                      {activeGroup.spotlight.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {activeGroup.spotlight.description}
                    </p>
                    <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-foreground">
                      <span>{activeGroup.spotlight.ctaLabel}</span>
                      <ArrowRight
                        className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id={mobileId}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] as const }}
            className="overflow-hidden border-t border-border bg-card md:hidden"
          >
            <div className="mx-auto max-w-6xl space-y-4 px-4 py-5 sm:px-6">
              {groups.map((group) => (
                <div key={group.label}>
                  <p className="px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {group.label}
                  </p>
                  <div className="mt-1.5 space-y-1">
                    {group.items.map((item) => (
                      <a
                        key={item.title}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-start gap-3 rounded-lg px-2 py-2 hover:bg-muted"
                      >
                        <MegaIcon kind={item.iconKey} />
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
              ))}

              <div className="flex flex-col gap-1 border-t border-border pt-3">
                {directLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-2 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2 border-t border-border pt-3">
                <a
                  href={secondaryHref}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground"
                >
                  {secondaryLabel}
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

export default HeaderSpotlightMega;
