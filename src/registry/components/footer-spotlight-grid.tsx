"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Check,
  Github,
  Globe,
  Linkedin,
  Twitter,
} from "lucide-react";

export interface FooterSpotlightGroup {
  title: string;
  links: { label: string; href: string }[];
}

export interface FooterSpotlightGridProps {
  brandName?: string;
  statement?: string;
  statusTitle?: string;
  statusMetric?: string;
  groups?: FooterSpotlightGroup[];
  copyrightText?: string;
  className?: string;
}

const DEFAULT_GROUPS: FooterSpotlightGroup[] = [
  {
    title: "Product",
    links: [
      { label: "Compute", href: "#compute" },
      { label: "Storage", href: "#storage" },
      { label: "Edge Queues", href: "#queues" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Docs", href: "#docs" },
      { label: "Benchmarks", href: "#benchmarks" },
      { label: "Changelog", href: "#changelog" },
      { label: "Security", href: "#security" },
    ],
  },
];

const SOCIALS = [
  { label: "GitHub", href: "#github", icon: Github },
  { label: "X / Twitter", href: "#twitter", icon: Twitter },
  { label: "LinkedIn", href: "#linkedin", icon: Linkedin },
  { label: "Website", href: "#site", icon: Globe },
];

function SpotlightCell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  function handleMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    setSpot({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    });
  }

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as const }}
      className={[
        "relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand/30",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${spot.x}px ${spot.y}px, color-mix(in srgb, var(--brand) 12%, transparent), transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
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
        d="M5 12L12 5l7 7-7 7-7-7Z"
        className="stroke-foreground"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2.2" className="fill-brand" />
    </svg>
  );
}

export function FooterSpotlightGrid({
  brandName = "Quarry",
  statement = "Predictable developer infrastructure built for low-latency APIs, resilient queues, and transparent pricing.",
  statusTitle = "All regions healthy",
  statusMetric = "99.98% / 30d",
  groups = DEFAULT_GROUPS,
  copyrightText = "© 2026 Quarry Cloud Inc.",
  className = "",
}: FooterSpotlightGridProps) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function handleSubscribe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setDone(true);
  }

  return (
    <footer
      className={[
        "w-full border-t border-border bg-background py-10 sm:py-12",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          {/* Brand Statement Cell */}
          <SpotlightCell className="flex flex-col justify-between gap-6 md:col-span-5">
            <div>
              <a
                href="#home"
                className="inline-flex items-center gap-2 text-base font-semibold tracking-tight text-foreground"
              >
                <BrandMark />
                <span>{brandName}</span>
              </a>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                {statement}
              </p>
            </div>
            <p className="text-xs text-muted-foreground">{copyrightText}</p>
          </SpotlightCell>

          {/* Sitemap Cell */}
          <SpotlightCell className="md:col-span-4">
            <div className="grid grid-cols-2 gap-6">
              {groups.map((group) => (
                <div key={group.title}>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                    {group.title}
                  </h3>
                  <ul className="mt-3.5 space-y-2.5">
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </SpotlightCell>

          {/* Status & Social Stack */}
          <div className="grid grid-cols-1 gap-3 md:col-span-3">
            <SpotlightCell className="p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-foreground">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                  {statusTitle}
                </span>
                <Activity className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              </div>
              <p className="mt-3 font-mono text-lg font-semibold tracking-tight text-foreground">
                {statusMetric}
              </p>
              <a
                href="#status"
                className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline"
              >
                <span>View live status</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </SpotlightCell>

            <SpotlightCell className="p-4">
              <div className="grid grid-cols-4 gap-2">
                {SOCIALS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      aria-label={item.label}
                      className="flex h-10 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </SpotlightCell>
          </div>

          {/* Wide Newsletter Cell */}
          <SpotlightCell className="md:col-span-12">
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Engineering dispatch
                </h3>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Release notes and latency deep-dives once a month.
                </p>
              </div>

              {done ? (
                <div
                  role="status"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-foreground"
                >
                  <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                  <span>Subscribed — thanks for joining!</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex w-full max-w-md items-center gap-2"
                >
                  <label htmlFor="spotlight-grid-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="spotlight-grid-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="dev@company.com"
                    className="h-9 flex-1 rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    <span>Join</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </SpotlightCell>
        </div>
      </div>
    </footer>
  );
}

export default FooterSpotlightGrid;
