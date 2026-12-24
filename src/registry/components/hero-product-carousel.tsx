"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export interface ProductHeroSlide {
  id: string;
  tabLabel: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  imageSrc: string;
  imageAlt: string;
}

export interface HeroProductCarouselProps {
  eyebrow?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  slides?: ProductHeroSlide[];
  autoPlayMs?: number;
}

const DEFAULT_SLIDES: ProductHeroSlide[] = [
  {
    id: "workflows",
    tabLabel: "Workflows",
    title: "Branching automation graph",
    description: "Route webhooks, approvals, and retries across teams with typed conditionals and zero glue scripts.",
    metric: "1.8M",
    metricLabel: "Runs orchestrated daily",
    imageSrc: "/media/features/workflow-canvas.svg",
    imageAlt: "Connected node graph workflow automation board with conditional branching and property inspector",
  },
  {
    id: "observability",
    tabLabel: "Observability",
    title: "Real-time API telemetry",
    description: "Inspect percentile latency, throughput spikes, and endpoint health from a single unified console.",
    metric: "p99 · 38ms",
    metricLabel: "Global ingestion latency",
    imageSrc: "/media/features/api-metrics.svg",
    imageAlt: "API observability console featuring latency percentile sparklines and throughput histogram",
  },
  {
    id: "tokens",
    tabLabel: "Design Tokens",
    title: "Synchronized UI primitives",
    description: "Distribute typography scales, surface tokens, and contrast-verified themes across every client app.",
    metric: "48",
    metricLabel: "Connected brand packages",
    imageSrc: "/media/features/design-tokens.svg",
    imageAlt: "Layered design system cards illustrating typography scale, color tokens, and spacing bars",
  },
  {
    id: "edge",
    tabLabel: "Edge Mesh",
    title: "Regional failover routing",
    description: "Shift traffic automatically across seven continents before degraded nodes touch end-user sessions.",
    metric: "99.99%",
    metricLabel: "Measured annual uptime",
    imageSrc: "/media/features/global-latency.svg",
    imageAlt: "Isometric edge network lattice with signal indigo routing arcs connecting global regions",
  },
];

export function HeroProductCarousel({
  eyebrow = "Kestrel Platform 3.0",
  headline = "Every surface your operations team runs, unified in one shell.",
  description = "Switch between live automation canvases, endpoint telemetry, design systems, and global edge routing without bouncing across four tools.",
  primaryCtaLabel = "Start building",
  primaryCtaHref = "#start",
  secondaryCtaLabel = "Book a technical demo",
  secondaryCtaHref = "#demo",
  slides = DEFAULT_SLIDES,
  autoPlayMs = 5200,
}: HeroProductCarouselProps) {
  const safeSlides = slides.length > 0 ? slides : DEFAULT_SLIDES;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const current = safeSlides[activeIndex % safeSlides.length];

  useEffect(() => {
    if (prefersReducedMotion || isPaused || safeSlides.length <= 1) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeSlides.length);
    }, autoPlayMs);
    return () => window.clearInterval(id);
  }, [autoPlayMs, isPaused, prefersReducedMotion, safeSlides.length]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + safeSlides.length) % safeSlides.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % safeSlides.length);
  };

  return (
    <section
      className="w-full overflow-hidden bg-background text-foreground"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 sm:px-10 sm:py-24 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Left Copy & Slide Selector */}
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
            {eyebrow}
          </p>

          <h1 className="mt-6 text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-foreground sm:text-5xl">
            {headline}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={primaryCtaHref}
              className="group inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {primaryCtaLabel}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={secondaryCtaHref}
              className="inline-flex items-center rounded-lg border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              {secondaryCtaLabel}
            </a>
          </div>

          {/* Interactive Slide Tabs */}
          <div className="mt-10 border-t border-border pt-6">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Product showcase views">
              {safeSlides.map((slide, idx) => {
                const selected = idx === activeIndex % safeSlides.length;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      selected
                        ? "text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="hero-product-carousel-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{slide.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-4">
              <div className="min-w-0">
                <div className="text-sm font-semibold text-card-foreground">{current.title}</div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {current.description}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <div className="font-mono text-base font-semibold text-brand">{current.metric}</div>
                <div className="text-[11px] text-muted-foreground">{current.metricLabel}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Showcase Stage */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-2.5 shadow-[0_24px_70px_-28px_rgba(15,17,21,0.2)] dark:shadow-[0_24px_70px_-28px_rgba(0,0,0,0.72)] sm:p-3.5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-muted/40">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={current.id}
                  src={current.imageSrc}
                  alt={current.imageAlt}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 24, scale: 0.99 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, x: -24, scale: 0.99 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>

            {/* Bottom Controls Bar */}
            <div className="mt-3 flex items-center justify-between gap-4 px-2 pb-1">
              <div className="flex items-center gap-1.5">
                {safeSlides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`Show ${slide.tabLabel}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex % safeSlides.length
                        ? "w-8 bg-brand"
                        : "w-2 bg-border hover:bg-muted-foreground/50"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous slide"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-muted"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next slide"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-muted"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroProductCarousel;
