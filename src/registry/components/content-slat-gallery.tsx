"use client";

import { useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";

export interface SlatGalleryItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  tag: string;
  src: string;
  alt: string;
}

export interface ContentSlatGalleryProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  items?: SlatGalleryItem[];
  defaultActiveIndex?: number;
  className?: string;
}

const DEFAULT_ITEMS: SlatGalleryItem[] = [
  {
    id: "slat-01",
    index: "01",
    title: "Daylight Atelier",
    subtitle: "Acoustic timber slats engineered to soften midday studio glare.",
    tag: "Architecture",
    src: "/media/articles/article-05.webp",
    alt: "Modern sunlit architectural interior with clean vertical geometry",
  },
  {
    id: "slat-02",
    index: "02",
    title: "Vellum Edition",
    subtitle: "Uncoated cotton monograph printed in restrained two-tone ink.",
    tag: "Print",
    src: "/media/articles/article-06.webp",
    alt: "Editorial print spread resting gently on pale desk surface",
  },
  {
    id: "slat-03",
    index: "03",
    title: "Quiet Instrument",
    subtitle: "Milled aluminum desk hardware calibrated for tactile clarity.",
    tag: "Hardware",
    src: "/media/articles/article-07.webp",
    alt: "Precision industrial product photographed in soft studio shadows",
  },
  {
    id: "slat-04",
    index: "04",
    title: "Mineral Study",
    subtitle: "Surface pigment tests balancing cool slate and warm limestone.",
    tag: "Materials",
    src: "/media/articles/article-08.webp",
    alt: "Neutral material samples arranged neatly in overhead daylight",
  },
  {
    id: "slat-05",
    index: "05",
    title: "Meridian Hall",
    subtitle: "Minimalist exhibition wayfinding anchored by crisp sans typography.",
    tag: "Spatial",
    src: "/media/portfolios/portfolio-05.webp",
    alt: "Minimalist gallery lighting casting calm lines over neutral planes",
  },
  {
    id: "slat-06",
    index: "06",
    title: "Kestrel Identity",
    subtitle: "Cohesive packaging architecture built across twelve modular boxes.",
    tag: "Brand",
    src: "/media/portfolios/portfolio-09.webp",
    alt: "Tactile packaging stationery composed cleanly on matte backdrop",
  },
];

export function ContentSlatGallery({
  eyebrow = "Visual Index",
  heading = "Selected frames across disciplines",
  description = "Hover, click, or use the left and right arrow keys to expand any vertical slat in full detail.",
  items = DEFAULT_ITEMS,
  defaultActiveIndex = 0,
  className = "",
}: ContentSlatGalleryProps) {
  const prefersReducedMotion = useReducedMotion() === true;
  const safeInitial = Math.min(Math.max(defaultActiveIndex, 0), Math.max(items.length - 1, 0));
  const [activeIndex, setActiveIndex] = useState(safeInitial);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((idx + 1) % items.length);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((idx - 1 + items.length) % items.length);
    }
  };

  return (
    <section
      className={`relative w-full overflow-x-clip bg-background py-20 text-foreground md:py-28 ${className}`}
      aria-labelledby="slat-gallery-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <header className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
              {eyebrow}
            </p>
            <h2
              id="slat-gallery-heading"
              className="text-3xl font-medium tracking-[-0.03em] text-balance sm:text-4xl md:text-5xl"
            >
              {heading}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground md:text-base">
            {description}
          </p>
        </header>

        {/* Desktop horizontal slatted strip */}
        <div
          className="hidden h-[460px] w-full gap-2.5 lg:flex xl:h-[520px]"
          role="listbox"
          aria-label="Expandable photo slats"
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <motion.button
                key={item.id}
                type="button"
                role="option"
                aria-selected={isActive}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(event) => handleKeyDown(event, idx)}
                animate={{ flexGrow: isActive ? 4.8 : 0.75 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.01 }
                    : { type: "spring", stiffness: 260, damping: 30, mass: 0.85 }
                }
                className="group relative h-full min-w-[68px] flex-1 cursor-pointer overflow-hidden rounded-3xl border border-border bg-muted text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  draggable={false}
                  className={`h-full w-full object-cover transition-transform duration-700 ease-out ${
                    isActive ? "scale-100" : "scale-110 brightness-90 saturate-75"
                  }`}
                />

                {/* Scrim overlay */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? "bg-gradient-to-t from-black/80 via-black/20 to-black/15 opacity-100"
                      : "bg-black/40 opacity-100 group-hover:bg-black/30"
                  }`}
                />

                {/* Collapsed vertical index + label */}
                <div
                  aria-hidden={isActive}
                  className={`absolute inset-0 flex flex-col items-center justify-between py-6 text-white transition-opacity duration-300 ${
                    isActive ? "pointer-events-none opacity-0" : "opacity-100"
                  }`}
                >
                  <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-white/85">
                    {item.index}
                  </span>
                  <span
                    className="whitespace-nowrap text-xs font-medium tracking-[0.12em] text-white/90 uppercase"
                    style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                  >
                    {item.title}
                  </span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-white/10">
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </div>

                {/* Expanded caption overlay */}
                <div
                  className={`absolute inset-0 flex flex-col justify-between p-7 text-white transition-opacity duration-300 ${
                    isActive ? "opacity-100 delay-100" : "pointer-events-none opacity-0"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-white/25 bg-black/35 px-3 py-1 font-mono text-[10px] tracking-[0.16em] uppercase backdrop-blur-sm">
                      {item.tag}
                    </span>
                    <span className="font-mono text-xs tracking-[0.16em] text-white/80">
                      {item.index} / {String(items.length).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-6">
                    <div className="max-w-md">
                      <h3 className="text-2xl font-medium tracking-[-0.025em] xl:text-3xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/80">
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 backdrop-blur-sm">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Mobile / tablet vertical expandable cards */}
        <div className="space-y-3 lg:hidden">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                aria-expanded={isActive}
                onClick={() => setActiveIndex(idx)}
                className="relative block w-full overflow-hidden rounded-2xl border border-border bg-muted text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div
                  className={`relative w-full overflow-hidden transition-[height] duration-300 ease-out ${
                    isActive ? "h-64 sm:h-72" : "h-20"
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 ${
                      isActive
                        ? "bg-gradient-to-t from-black/80 via-black/25 to-black/15"
                        : "bg-black/55"
                    }`}
                  />
                  <div className="absolute inset-0 flex items-end justify-between gap-4 p-4 text-white">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] tracking-[0.16em] text-white/75 uppercase">
                        {item.index} · {item.tag}
                      </p>
                      <p className="truncate text-lg font-medium tracking-[-0.02em]">
                        {item.title}
                      </p>
                      {isActive ? (
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/80">
                          {item.subtitle}
                        </p>
                      ) : null}
                    </div>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10">
                      {isActive ? (
                        <ArrowUpRight className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ContentSlatGallery;
