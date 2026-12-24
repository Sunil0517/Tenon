"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export interface FooterCurtainColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface FooterCurtainRevealProps {
  brandName?: string;
  eyebrow?: string;
  ctaText?: string;
  ctaHref?: string;
  email?: string;
  columns?: FooterCurtainColumn[];
  copyrightText?: string;
  editionText?: string;
  className?: string;
}

const DEFAULT_COLUMNS: FooterCurtainColumn[] = [
  {
    title: "Navigation",
    links: [
      { label: "Index", href: "#index" },
      { label: "Capabilities", href: "#capabilities" },
      { label: "Case Studies", href: "#work" },
      { label: "Journal", href: "#journal" },
    ],
  },
  {
    title: "Channels",
    links: [
      { label: "GitHub", href: "#github" },
      { label: "X / Twitter", href: "#twitter" },
      { label: "LinkedIn", href: "#linkedin" },
      { label: "Are.na", href: "#arena" },
    ],
  },
  {
    title: "Offices",
    links: [
      { label: "San Francisco", href: "#sf" },
      { label: "Copenhagen", href: "#cph" },
      { label: "Tokyo", href: "#tyo" },
    ],
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function FooterCurtainReveal({
  brandName = "Harbor",
  eyebrow = "Start a conversation",
  ctaText = "Let's build something lasting",
  ctaHref = "#contact",
  email = "hello@harbor.example",
  columns = DEFAULT_COLUMNS,
  copyrightText = "© 2026 Harbor Digital",
  editionText = "Vol. 04 — Q4 2026",
  className = "",
}: FooterCurtainRevealProps) {
  return (
    <footer
      className={[
        "relative w-full overflow-hidden border-t border-border bg-primary text-primary-foreground dark:bg-card dark:text-foreground",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Subtle architectural hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--brand)_20%,transparent),transparent_60%)] opacity-60"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="border-b border-primary-foreground/15 pb-12 dark:border-border lg:pb-16"
        >
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-primary-foreground/65 dark:text-muted-foreground">
            {eyebrow}
          </p>
          <a
            href={ctaHref}
            className="group mt-4 flex items-end justify-between gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <h2 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              {ctaText}
            </h2>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary-foreground/25 transition-all duration-300 group-hover:scale-105 group-hover:border-primary-foreground group-hover:bg-primary-foreground group-hover:text-primary dark:border-border dark:group-hover:border-foreground dark:group-hover:bg-foreground dark:group-hover:text-background sm:h-16 sm:w-16">
              <ArrowUpRight
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-7 sm:w-7"
                aria-hidden="true"
              />
            </span>
          </a>
        </motion.div>

        <div className="grid grid-cols-2 gap-10 py-12 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.05, ease: EASE_OUT }}
            className="col-span-2 md:col-span-5"
          >
            <p className="text-sm font-semibold tracking-tight">{brandName}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-primary-foreground/70 dark:text-muted-foreground">
              Data pipelines and editorial interfaces crafted with durable engineering foundations.
            </p>
            <a
              href={`mailto:${email}`}
              className="mt-5 inline-flex items-center gap-1.5 border-b border-primary-foreground/30 pb-0.5 text-sm font-medium transition-colors hover:border-primary-foreground dark:border-border dark:hover:border-foreground"
            >
              {email}
            </a>
          </motion.div>

          {columns.map((column, index) => (
            <motion.div
              key={column.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.45,
                delay: 0.1 + index * 0.07,
                ease: EASE_OUT,
              }}
              className={[
                "col-span-1 md:col-span-2",
                index === 0 ? "md:col-start-7" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <h3 className="text-xs font-medium uppercase tracking-wider text-primary-foreground/60 dark:text-muted-foreground">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-primary-foreground/85 transition-colors hover:text-primary-foreground dark:text-muted-foreground dark:hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, delay: 0.25, ease: EASE_OUT }}
          className="flex flex-col items-start justify-between gap-3 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/65 dark:border-border dark:text-muted-foreground sm:flex-row sm:items-center"
        >
          <p>{copyrightText}</p>
          <p className="font-mono tracking-wide">{editionText}</p>
        </motion.div>
      </div>
    </footer>
  );
}

export default FooterCurtainReveal;
