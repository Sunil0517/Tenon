"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Clock, Layers } from "lucide-react";

export interface ServiceDetailItem {
  id: string;
  index: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
  imageSrc: string;
  imageAlt: string;
}

export interface FeatureServiceDetailProps {
  eyebrow?: string;
  heading?: string;
  services?: ServiceDetailItem[];
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
}

const DEFAULT_SERVICES: ServiceDetailItem[] = [
  {
    id: "design-systems",
    index: "01",
    title: "Design Systems & Token Architecture",
    duration: "3–5 weeks",
    summary:
      "Unify product UI, marketing pages, and documentation under one accessible token graph and production React primitive suite.",
    deliverables: ["Semantic CSS token matrix", "Core component library", "Light/dark contrast audit", "Figma & code parity docs"],
    idealFor: "Multi-product teams retiring UI drift across squads.",
    imageSrc: "/media/features/design-tokens.svg",
    imageAlt: "Design token matrix diagram showing surface and type variables",
  },
  {
    id: "product-engineering",
    index: "02",
    title: "Frontend Performance & Engineering",
    duration: "4–6 weeks",
    summary:
      "Accelerate Core Web Vitals, streamline client bundles, and refactor critical user flows into clean, strictly typed Next.js architecture.",
    deliverables: ["Bundle & hydration audit", "Server-first route migration", "Motion reduced-motion pass", "Automated CI gates"],
    idealFor: "Growth-stage apps preparing for high-traffic launches.",
    imageSrc: "/media/features/api-metrics.svg",
    imageAlt: "Latency sparklines and Core Web Vitals performance telemetry plate",
  },
  {
    id: "launch-flagships",
    index: "03",
    title: "Flagship Launch Sites",
    duration: "2–4 weeks",
    summary:
      "Ship crisp editorial marketing pages, interactive product demos, and SEO-first category hubs built for fast organic compounding.",
    deliverables: ["Information architecture", "Custom interactive showcases", "Structured JSON-LD SEO", "Responsive QA sweep"],
    idealFor: "Seed through Series B launches needing standout craft.",
    imageSrc: "/media/features/analytics-dashboard.svg",
    imageAlt: "Analytics dashboard illustrating launch conversion and traffic metrics",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function FeatureServiceDetail({
  eyebrow = "Capabilities",
  heading = "Focused engagements built to ship cleanly",
  services = DEFAULT_SERVICES,
  ctaLabel = "Book a scoping call",
  ctaHref = "#contact",
  className = "",
}: FeatureServiceDetailProps) {
  const [activeId, setActiveId] = useState(services[0]?.id ?? "");
  const prefersReduced = useReducedMotion() ?? false;
  const active = services.find((s) => s.id === activeId) ?? services[0];

  if (!active) return null;

  return (
    <section className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {heading}
          </h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            {services.map((service) => {
              const selected = service.id === active.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveId(service.id)}
                  className={`rounded-xl border p-5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    selected
                      ? "border-brand bg-card shadow-xs"
                      : "border-border bg-card/50 hover:bg-card"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                    <span className={selected ? "text-brand" : ""}>{service.index}</span>
                    <span>{service.duration}</span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-card-foreground">
                    {service.title}
                  </h3>
                </button>
              );
            })}
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-card lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={prefersReduced ? { duration: 0.01 } : { duration: 0.25, ease: EASE_OUT }}
              >
                <div className="aspect-[21/10] w-full overflow-hidden border-b border-border bg-muted/40">
                  <img
                    src={active.imageSrc}
                    alt={active.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-2.5 py-0.5 font-mono">
                      <Clock className="h-3 w-3 text-brand" aria-hidden="true" />
                      {active.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Layers className="h-3 w-3 text-brand" aria-hidden="true" />
                      {active.idealFor}
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold tracking-tight text-card-foreground">
                    {active.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                    {active.summary}
                  </p>
                  <ul className="mt-6 grid gap-2.5 border-t border-border pt-5 sm:grid-cols-2">
                    {active.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-2 text-sm text-foreground">
                        <Check className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7">
                    <a
                      href={ctaHref}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      {ctaLabel}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeatureServiceDetail;
