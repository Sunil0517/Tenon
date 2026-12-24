"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

export interface FullscreenMenuLink {
  label: string;
  href: string;
  description: string;
}

export interface FullscreenSocialLink {
  label: string;
  href: string;
}

export interface HeaderFullscreenMenuProps {
  brandName?: string;
  brandHref?: string;
  menuLinks?: FullscreenMenuLink[];
  socialLinks?: FullscreenSocialLink[];
  contactEmail?: string;
  address?: string;
  className?: string;
}

const DEFAULT_MENU_LINKS: FullscreenMenuLink[] = [
  { label: "Typefaces", href: "#typefaces", description: "Retail & custom families" },
  { label: "Specimens", href: "#specimens", description: "Interactive type testers" },
  { label: "Commission", href: "#commission", description: "Bespoke lettering & wordmarks" },
  { label: "About", href: "#about", description: "Independent foundry since 2018" },
];

const DEFAULT_SOCIAL_LINKS: FullscreenSocialLink[] = [
  { label: "Are.na", href: "#arena" },
  { label: "Instagram", href: "#instagram" },
  { label: "Read.cv", href: "#readcv" },
  { label: "GitHub", href: "#github" },
];

export function HeaderFullscreenMenu({
  brandName = "Alder & Co.",
  brandHref = "#top",
  menuLinks = DEFAULT_MENU_LINKS,
  socialLinks = DEFAULT_SOCIAL_LINKS,
  contactEmail = "desk@alderandco.type",
  address = "24 Clerkenwell Rd, London",
  className = "",
}: HeaderFullscreenMenuProps) {
  const [open, setOpen] = React.useState(false);
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div
      className={[
        "relative min-h-[480px] w-full overflow-hidden rounded-2xl border border-border bg-background text-foreground shadow-sm",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Minimal Top Bar */}
      <header className="relative z-30 flex items-center justify-between px-6 py-5 sm:px-10">
        <a
          href={brandHref}
          className={[
            "text-base font-semibold tracking-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            open ? "text-background" : "text-foreground",
          ].join(" ")}
        >
          {brandName}
        </a>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="fullscreen-nav-overlay"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-card-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span>{open ? "Close" : "Index"}</span>
          {open ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
        </button>
      </header>

      {/* Resting Preview Content */}
      <div className="flex min-h-[404px] flex-col justify-end px-6 pb-10 sm:px-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
          Release 09 — Grotesque & Editorial Serifs
        </p>
        <p className="mt-3 max-w-xl text-3xl font-medium tracking-tight text-foreground sm:text-5xl">
          Tools for calm, legible typography across print and screen.
        </p>
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-foreground underline underline-offset-4 transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Open Full Menu
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Full-Viewport Style Typographic Overlay */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="fullscreen-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={`${brandName} full navigation`}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={
              shouldReduceMotion
                ? { duration: 0.01 }
                : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
            }
            className="absolute inset-0 z-20 flex flex-col justify-between bg-foreground px-6 pb-8 pt-24 text-background sm:px-10"
          >
            <nav aria-label="Full navigation" className="my-auto flex flex-col divide-y divide-background/15">
              {menuLinks.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.01 }
                      : { duration: 0.42, delay: 0.08 + idx * 0.055, ease: [0.22, 1, 0.36, 1] }
                  }
                  className="group flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline sm:py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs opacity-50">0{idx + 1}</span>
                    <span className="text-3xl font-medium tracking-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-5xl">
                      {item.label}
                    </span>
                  </div>
                  <span className="pl-8 text-xs opacity-65 sm:pl-0 sm:text-sm">
                    {item.description}
                  </span>
                </motion.a>
              ))}
            </nav>

            <motion.footer
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={shouldReduceMotion ? { duration: 0.01 } : { delay: 0.25, duration: 0.35 }}
              className="mt-6 flex flex-col justify-between gap-4 border-t border-background/15 pt-5 text-xs sm:flex-row sm:items-center"
            >
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href={`mailto:${contactEmail}`}
                  className="font-medium underline-offset-4 hover:underline"
                >
                  {contactEmail}
                </a>
                <span className="opacity-65">{address}</span>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="opacity-75 transition-opacity hover:opacity-100"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </motion.footer>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default HeaderFullscreenMenu;
