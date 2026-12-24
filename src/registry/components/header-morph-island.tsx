"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Command, Sparkles, X } from "lucide-react";

export interface MorphIslandLink {
  label: string;
  href: string;
  description: string;
  shortcut?: string;
}

export interface HeaderMorphIslandProps {
  brandName?: string;
  brandHref?: string;
  links?: MorphIslandLink[];
  ctaLabel?: string;
  ctaHref?: string;
  statusHint?: string;
  className?: string;
}

const DEFAULT_LINKS: MorphIslandLink[] = [
  {
    label: "Workflows",
    href: "#workflows",
    description: "Visual triggers, branching, and retries",
    shortcut: "W",
  },
  {
    label: "Integrations",
    href: "#integrations",
    description: "Connect Postgres, Slack, and webhooks",
    shortcut: "I",
  },
  {
    label: "Pricing",
    href: "#pricing",
    description: "Usage-based plans for scaling teams",
    shortcut: "P",
  },
  {
    label: "Changelog",
    href: "#changelog",
    description: "Weekly runtime and SDK releases",
    shortcut: "C",
  },
];

export function HeaderMorphIsland({
  brandName = "Relay",
  brandHref = "#top",
  links = DEFAULT_LINKS,
  ctaLabel = "Start Free",
  ctaHref = "#signup",
  statusHint = "v2.4 live",
  className = "",
}: HeaderMorphIslandProps) {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    if (!isExpanded) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsExpanded(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isExpanded]);

  const springConfig = shouldReduceMotion
    ? { duration: 0.01 }
    : { type: "spring" as const, stiffness: 380, damping: 32, mass: 0.8 };

  return (
    <div
      className={[
        "relative flex min-h-[340px] w-full flex-col items-center justify-start overflow-hidden rounded-2xl border border-border bg-muted/40 px-4 py-8 sm:px-6",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Subtle dot field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(color-mix(in srgb, var(--foreground) 14%, transparent) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Morphing Island */}
      <motion.header
        layout
        transition={springConfig}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
        className={[
          "relative z-20 w-full overflow-hidden rounded-3xl border border-border bg-card/95 text-card-foreground shadow-lg backdrop-blur-md transition-shadow",
          isExpanded ? "max-w-2xl" : "max-w-md",
        ].join(" ")}
      >
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 sm:px-5">
          <a
            href={brandHref}
            className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span
              aria-hidden="true"
              className="grid h-6 w-6 place-items-center rounded-full bg-primary text-primary-foreground"
            >
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <span>{brandName}</span>
          </a>

          <div className="hidden items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-[10px] font-mono text-muted-foreground sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            {statusHint}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              aria-expanded={isExpanded}
              aria-controls="morph-island-drawer"
              aria-label={isExpanded ? "Collapse navigation island" : "Expand navigation island"}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>{isExpanded ? "Close" : "Menu"}</span>
              {isExpanded ? (
                <X className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>

            <a
              href={ctaHref}
              className="inline-flex items-center gap-1 rounded-full bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>{ctaLabel}</span>
            </a>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {isExpanded ? (
            <motion.div
              id="morph-island-drawer"
              key="island-content"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: "auto" }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.01 }
                  : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
              }
              className="overflow-hidden border-t border-border"
            >
              <nav
                aria-label="Island navigation"
                className="grid grid-cols-1 gap-2 p-3 sm:grid-cols-2 sm:p-4"
              >
                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsExpanded(false)}
                    className="group flex items-start justify-between gap-3 rounded-2xl p-3 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                        <span>{link.label}</span>
                        <ArrowRight className="h-3 w-3 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                        {link.description}
                      </p>
                    </div>
                    {link.shortcut ? (
                      <kbd className="shrink-0 rounded-md border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                        {link.shortcut}
                      </kbd>
                    ) : null}
                  </a>
                ))}
              </nav>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/40 px-4 py-2.5 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Command className="h-3 w-3" aria-hidden="true" />
                  Hover or toggle to expand navigation
                </span>
                <span className="font-mono">Esc to collapse</span>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.header>

      {/* Hint text beneath island */}
      <p className="relative z-10 mt-auto pt-12 text-center text-xs text-muted-foreground">
        Interactive floating island — hover or click{" "}
        <span className="font-medium text-foreground">Menu</span> to morph open.
      </p>
    </div>
  );
}

export default HeaderMorphIsland;
