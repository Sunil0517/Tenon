"use client";

import { useCallback, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers } from "lucide-react";

export interface CarouselCardItem {
  id: string;
  title: string;
  category: string;
  year: string;
  imageSrc: string;
  imageAlt: string;
  href?: string;
}

export interface Hero3DCarouselProps {
  badge?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  items?: CarouselCardItem[];
}

const DEFAULT_ITEMS: CarouselCardItem[] = [
  {
    id: "north-pavilion",
    title: "North Pavilion",
    category: "Spatial Identity",
    year: "2026",
    imageSrc: "/media/portfolios/portfolio-01.webp",
    imageAlt: "Minimalist architectural showcase for North Pavilion spatial identity",
    href: "#north-pavilion",
  },
  {
    id: "halcyon-press",
    title: "Halcyon Press",
    category: "Editorial System",
    year: "2026",
    imageSrc: "/media/portfolios/portfolio-02.webp",
    imageAlt: "Editorial print and digital monograph series for Halcyon Press",
    href: "#halcyon-press",
  },
  {
    id: "vesper-audio",
    title: "Vesper Audio",
    category: "Hardware Launch",
    year: "2026",
    imageSrc: "/media/portfolios/portfolio-03.webp",
    imageAlt: "Industrial design photography for Vesper Audio launch campaign",
    href: "#vesper-audio",
  },
  {
    id: "lumen-transit",
    title: "Lumen Transit",
    category: "Wayfinding UI",
    year: "2025",
    imageSrc: "/media/portfolios/portfolio-04.webp",
    imageAlt: "Digital wayfinding and signage design for Lumen Transit",
    href: "#lumen-transit",
  },
  {
    id: "atelier-kora",
    title: "Atelier Kora",
    category: "Digital Flagship",
    year: "2025",
    imageSrc: "/media/portfolios/portfolio-05.webp",
    imageAlt: "Sculptural digital flagship presentation for Atelier Kora",
    href: "#atelier-kora",
  },
];

function getCircularOffset(index: number, active: number, total: number): number {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export function Hero3DCarousel({
  badge = "Kestrel Archive",
  headline = "Selected works staged in spatial depth.",
  description = "Browse commissioned brand systems, interactive flagships, and architectural launches across a tactile perspective carousel built for keyboard and pointer exploration.",
  primaryCtaLabel = "Explore archive",
  primaryCtaHref = "#archive",
  secondaryCtaLabel = "Book a review",
  secondaryCtaHref = "#contact",
  items = DEFAULT_ITEMS,
}: Hero3DCarouselProps) {
  const safeItems = items.length > 0 ? items : DEFAULT_ITEMS;
  const [activeIndex, setActiveIndex] = useState(Math.min(2, safeItems.length - 1));
  const prefersReducedMotion = useReducedMotion();

  const total = safeItems.length;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  const activeItem = safeItems[activeIndex % total];

  return (
    <section
      className="relative w-full overflow-hidden bg-background text-foreground"
      onKeyDown={handleKeyDown}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-[radial-gradient(ellipse_65%_55%_at_50%_0%,color-mix(in_srgb,var(--brand)_12%,transparent),transparent_72%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-16 sm:px-10 sm:pb-24 sm:pt-24 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
            <Layers className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            <span>{badge}</span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-6xl">
            {headline}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={primaryCtaHref}
              className="group inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {primaryCtaLabel}
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={secondaryCtaHref}
              className="inline-flex items-center rounded-lg border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              {secondaryCtaLabel}
            </a>
          </div>
        </div>

        {/* 3D Perspective Stage */}
        <div
          className="relative mt-14 h-[340px] w-full select-none outline-none focus-visible:ring-2 focus-visible:ring-brand/40 sm:mt-16 sm:h-[420px]"
          style={{ perspective: "1300px" }}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured works carousel"
        >
          <div className="relative flex h-full w-full items-center justify-center [transform-style:preserve-3d]">
            {safeItems.map((item, idx) => {
              const offset = getCircularOffset(idx, activeIndex % total, total);
              const absOffset = Math.abs(offset);
              const isVisible = absOffset <= 2;
              const isActive = offset === 0;

              const translateX = offset * 185;
              const translateZ = isActive ? 0 : -absOffset * 130;
              const rotateY = offset * -20;
              const scale = isActive ? 1 : absOffset === 1 ? 0.86 : 0.72;
              const opacity = !isVisible ? 0 : isActive ? 1 : absOffset === 1 ? 0.72 : 0.36;

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${item.title} (${idx + 1} of ${total})`}
                  aria-pressed={isActive}
                  initial={false}
                  animate={{
                    x: translateX,
                    z: translateZ,
                    rotateY: prefersReducedMotion ? 0 : rotateY,
                    scale,
                    opacity,
                  }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.15 }
                      : { type: "spring", stiffness: 220, damping: 28, mass: 0.9 }
                  }
                  style={{
                    zIndex: total - absOffset,
                    pointerEvents: isVisible ? "auto" : "none",
                  }}
                  className={`group absolute h-[300px] w-[240px] overflow-hidden rounded-2xl border bg-card text-left shadow-[0_28px_70px_-28px_rgba(15,17,21,0.32)] transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:shadow-[0_28px_70px_-28px_rgba(0,0,0,0.85)] sm:h-[370px] sm:w-[300px] ${
                    isActive ? "border-brand/50" : "border-border hover:border-foreground/30"
                  }`}
                >
                  <div className="relative h-full w-full overflow-hidden bg-muted">
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      draggable={false}
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-white/75">
                        <span>{item.category}</span>
                        <span className="font-mono">{item.year}</span>
                      </div>
                      <p className="mt-1.5 text-lg font-semibold tracking-tight">{item.title}</p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Controls Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-muted-foreground">
              {String((activeIndex % total) + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <span className="h-3.5 w-px bg-border" aria-hidden="true" />
            <span className="text-sm font-medium text-foreground">{activeItem.title}</span>
            <span className="hidden text-xs text-muted-foreground sm:inline">
              {activeItem.category}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose slide">
              {safeItems.map((item, idx) => {
                const isSelected = idx === activeIndex % total;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Jump to ${item.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isSelected ? "w-6 bg-brand" : "w-1.5 bg-border hover:bg-muted-foreground"
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero3DCarousel;
