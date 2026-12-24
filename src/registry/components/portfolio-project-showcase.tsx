"use client";

import { useState, useMemo } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export interface ShowcaseMetric {
  label: string;
  value: string;
}

export interface ShowcaseCaseStudy {
  id: string;
  title: string;
  client: string;
  discipline: string;
  year: string;
  summary: string;
  image: string;
  alt: string;
  metrics: ShowcaseMetric[];
  href?: string;
}

export interface PortfolioProjectShowcaseProps {
  eyebrow?: string;
  heading?: string;
  items?: ShowcaseCaseStudy[];
  className?: string;
}

const DEFAULT_CASES: ShowcaseCaseStudy[] = [
  {
    id: "case-calder",
    title: "Calder Kiln Collection",
    client: "Calder Glass",
    discipline: "Brand Identity",
    year: "2026",
    summary:
      "Reframed a heritage borosilicate workshop for architectural specifiers through restrained typography, specimen numbering, and quiet daylight photography.",
    image: "/media/portfolios/portfolio-03.webp",
    alt: "Calder Kiln Collection glass vessels showcase plate",
    metrics: [
      { label: "Trade Inquiries", value: "+64%" },
      { label: "Edition Sell-Out", value: "11 days" },
    ],
  },
  {
    id: "case-cinder",
    title: "Cinder Commuter Platform",
    client: "Cinder Mobility",
    discipline: "Product Design",
    year: "2026",
    summary:
      "Unified physical cockpit ergonomics and companion wayfinding software under one calm monochrome visual language built for urban dusk legibility.",
    image: "/media/portfolios/portfolio-06.webp",
    alt: "Cinder Commuter Platform industrial study plate",
    metrics: [
      { label: "Task Time", value: "−38%" },
      { label: "Pre-Orders", value: "4.2k" },
    ],
  },
  {
    id: "case-kestrel",
    title: "Kestrel Optical System",
    client: "Kestrel Camera",
    discipline: "Product Design",
    year: "2025",
    summary:
      "Translated decades of mechanical lens precision into modular barrel graphics, tactile engraving scales, and a comprehensive owner manual.",
    image: "/media/portfolios/portfolio-09.webp",
    alt: "Kestrel Optical System precision lens plate",
    metrics: [
      { label: "NPS Score", value: "84" },
      { label: "Launch Markets", value: "14" },
    ],
  },
  {
    id: "case-brine",
    title: "Brine Monograph Series",
    client: "Brine Press",
    discipline: "Editorial",
    year: "2025",
    summary:
      "Designed a durable Swiss grid system for four quarterly monographs uniting archival marine photography with annotated field essays.",
    image: "/media/portfolios/portfolio-12.webp",
    alt: "Brine Monograph Series editorial book plate",
    metrics: [
      { label: "Print Run", value: "12,000" },
      { label: "Subscribers", value: "+92%" },
    ],
  },
  {
    id: "case-thornfield",
    title: "Thornfield Civic Review",
    client: "Thornfield Press",
    discipline: "Editorial",
    year: "2024",
    summary:
      "Rebuilt a regional urbanism publication across print and responsive web templates with crisp footnote hierarchy and effortless longform pacing.",
    image: "/media/articles/article-03.webp",
    alt: "Thornfield Civic Review print and digital plate",
    metrics: [
      { label: "Read Completion", value: "71%" },
      { label: "Issues Shipped", value: "8" },
    ],
  },
  {
    id: "case-helios",
    title: "Helios Concourse Identity",
    client: "Helios Transit",
    discipline: "Spatial",
    year: "2024",
    summary:
      "Developed high-contrast architectural signage and modular digital departure boards scaled cleanly across six regional terminal halls.",
    image: "/media/heroes/hero-04.webp",
    alt: "Helios Concourse architectural signage plate",
    metrics: [
      { label: "Wayfinding Clarity", value: "+47%" },
      { label: "Terminals", value: "6" },
    ],
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function PortfolioProjectShowcase({
  eyebrow = "Selected Case Studies",
  heading = "Measured outcomes across disciplines.",
  items = DEFAULT_CASES,
  className = "",
}: PortfolioProjectShowcaseProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [activeDiscipline, setActiveDiscipline] = useState("All");

  const disciplines = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.discipline)));
    return ["All", ...unique];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (activeDiscipline === "All") return items;
    return items.filter((item) => item.discipline === activeDiscipline);
  }, [activeDiscipline, items]);

  return (
    <section
      className={`w-full bg-background text-foreground py-16 md:py-24 px-5 sm:px-8 lg:px-12 ${className}`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 border-b border-border pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              {eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
              {heading}
            </h2>
          </div>

          {/* Discipline filter chips */}
          <div
            role="tablist"
            aria-label="Filter case studies by discipline"
            className="flex flex-wrap gap-2"
          >
            {disciplines.map((discipline) => {
              const isActive = discipline === activeDiscipline;
              return (
                <button
                  key={discipline}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveDiscipline(discipline)}
                  className={`relative rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isActive
                      ? "border-transparent text-background"
                      : "border-border bg-card text-muted-foreground hover:text-foreground hover:border-foreground/30"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="showcase-active-filter"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 320, damping: 28 }
                      }
                      className="absolute inset-0 rounded-full bg-foreground"
                    />
                  )}
                  <span className="relative z-10">{discipline}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Alternating 2-column case studies */}
        <div className="mt-12 space-y-16 md:space-y-24">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((study, idx) => {
              const reverse = idx % 2 === 1;

              return (
                <motion.article
                  key={study.id}
                  layout={!shouldReduceMotion}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: EASE_OUT }}
                  className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
                >
                  {/* Plate column */}
                  <div
                    className={`lg:col-span-7 ${
                      reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="group overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-sm">
                      <div className="aspect-[16/11] w-full overflow-hidden rounded-xl bg-muted">
                        <img
                          src={study.image}
                          alt={study.alt}
                          loading="lazy"
                          className={`h-full w-full object-cover ${
                            shouldReduceMotion
                              ? ""
                              : "transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Narrative & metrics column */}
                  <div
                    className={`lg:col-span-5 flex flex-col justify-center ${
                      reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground tabular-nums">
                      <span className="rounded-full border border-border bg-card px-2.5 py-0.5 text-foreground">
                        {study.discipline}
                      </span>
                      <span>·</span>
                      <span>{study.year}</span>
                    </div>

                    <h3 className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                      {study.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-muted-foreground">
                      {study.client}
                    </p>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted-foreground">
                      {study.summary}
                    </p>

                    {/* Outcome metrics */}
                    <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-6">
                      {study.metrics.map((metric) => (
                        <div key={metric.label}>
                          <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                            {metric.label}
                          </dt>
                          <dd className="mt-1 text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    {study.href && (
                      <a
                        href={study.href}
                        className="mt-6 group inline-flex items-center gap-1.5 self-start text-xs font-medium uppercase tracking-[0.16em] text-foreground transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                      >
                        Explore Case Study
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default PortfolioProjectShowcase;
