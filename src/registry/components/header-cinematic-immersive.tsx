"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

export interface CinematicNavItem {
  label: string;
  href: string;
  note?: string;
}

export interface HeaderCinematicImmersiveProps {
  brandName?: string;
  brandHref?: string;
  tagline?: string;
  eyebrow?: string;
  headline?: string;
  navItems?: CinematicNavItem[];
  contactEmail?: string;
  locationLabel?: string;
  className?: string;
}

const DEFAULT_NAV_ITEMS: CinematicNavItem[] = [
  { label: "Selected Films", href: "#films", note: "2023—2026" },
  { label: "Spatial Audio", href: "#audio", note: "Atmos & Installations" },
  { label: "Direction", href: "#direction", note: "Studio Ethos" },
  { label: "Journal", href: "#journal", note: "Field Notes" },
  { label: "Inquiries", href: "#contact", note: "New Commissions" },
];

export function HeaderCinematicImmersive({
  brandName = "Kestrel",
  brandHref = "#top",
  tagline = "Moving Image & Spatial Sound",
  eyebrow = "Editorial Navigation",
  headline = "Architectural cinema shaped with restraint, natural grain, and tactile acoustics.",
  navItems = DEFAULT_NAV_ITEMS,
  contactEmail = "commissions@kestrel.studio",
  locationLabel = "Zurich · London",
  className = "",
}: HeaderCinematicImmersiveProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const panelTransition = shouldReduceMotion
    ? { duration: 0.01 }
    : { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div
      className={[
        "relative min-h-[460px] w-full overflow-hidden rounded-2xl border border-border bg-neutral-950 text-neutral-100 shadow-sm dark:border-border dark:bg-background dark:text-foreground",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Ambient architectural backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-32 right-0 h-80 w-80 rounded-full bg-neutral-800/45 blur-3xl dark:bg-muted/60" />
        <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-stone-800/35 blur-3xl dark:bg-accent/50" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      {/* Top Editorial Bar */}
      <header className="relative z-20 flex items-center justify-between border-b border-white/10 px-6 py-5 sm:px-10">
        <a
          href={brandHref}
          className="group inline-flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.28em] text-neutral-50 dark:text-foreground">
            {brandName}
          </span>
          <span className="mt-0.5 text-[11px] tracking-[0.14em] text-neutral-400 dark:text-muted-foreground">
            {tagline}
          </span>
        </a>

        <div className="flex items-center gap-6">
          <span className="hidden text-[11px] uppercase tracking-[0.2em] text-neutral-400 md:inline-block dark:text-muted-foreground">
            {locationLabel}
          </span>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="cinematic-immersive-panel"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className="group inline-flex items-center gap-4 rounded-full border border-white/20 px-4 py-2.5 text-xs uppercase tracking-[0.22em] text-neutral-100 transition-colors hover:border-white/50 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-border dark:text-foreground dark:hover:bg-muted/40"
          >
            <span className="hidden sm:inline">{isOpen ? "Close" : "Menu"}</span>
            {isOpen ? (
              <X className="h-4 w-4 transition-transform duration-300" />
            ) : (
              <span className="flex w-10 flex-col gap-1.5" aria-hidden="true">
                <span className="block h-px w-full bg-current transition-transform duration-300 group-hover:translate-x-1" />
                <span className="block h-px w-3/4 self-end bg-current transition-all duration-300 group-hover:w-full" />
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Resting Canvas Context */}
      <div className="relative z-10 flex min-h-[378px] flex-col justify-between px-6 py-10 sm:px-10 sm:py-12">
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-neutral-400 dark:text-muted-foreground">
            {eyebrow}
          </p>
          <p className="mt-4 text-2xl font-light leading-snug tracking-tight text-neutral-100 sm:text-4xl dark:text-foreground">
            {headline}
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-neutral-400 dark:border-border dark:text-muted-foreground">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center gap-2 uppercase tracking-[0.2em] text-neutral-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:text-foreground"
          >
            Explore Index
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
          <span className="font-mono text-[11px] tracking-wider">
            Press Esc to close overlay
          </span>
        </div>
      </div>

      {/* Reveal Overlay Panel */}
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="cinematic-immersive-panel"
            role="dialog"
            aria-modal="true"
            aria-label={`${brandName} navigation`}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={panelTransition}
            className="absolute inset-0 z-10 flex flex-col justify-between bg-neutral-950/95 px-6 pb-8 pt-28 backdrop-blur-xl sm:px-10 dark:bg-background/95"
          >
            <nav aria-label="Primary" className="grid gap-1 border-t border-white/10 pt-4">
              {navItems.map((item, index) => {
                const isDimmed = hoveredIndex !== null && hoveredIndex !== index;
                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: isDimmed ? 0.35 : 1, y: 0 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.01 }
                        : {
                            duration: 0.4,
                            delay: index * 0.045,
                            ease: [0.22, 1, 0.36, 1],
                          }
                    }
                    className="group flex items-baseline justify-between border-b border-white/10 py-3.5 transition-colors hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono text-xs text-neutral-500">
                        0{index + 1}
                      </span>
                      <span className="text-2xl font-light tracking-tight text-neutral-50 sm:text-4xl dark:text-foreground">
                        {item.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-neutral-400">
                      {item.note ? (
                        <span className="hidden uppercase tracking-[0.18em] sm:inline">
                          {item.note}
                        </span>
                      ) : null}
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                  </motion.a>
                );
              })}
            </nav>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-400 dark:text-muted-foreground">
              <a
                href={`mailto:${contactEmail}`}
                className="tracking-wide text-neutral-200 underline-offset-4 transition-colors hover:text-white hover:underline dark:text-foreground"
              >
                {contactEmail}
              </a>
              <span className="uppercase tracking-[0.2em]">{locationLabel}</span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default HeaderCinematicImmersive;
