"use client";

import { useState, useRef, useCallback, type MouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export interface ProjectIndexEntry {
  id: string;
  index: string;
  title: string;
  discipline: string;
  client: string;
  year: string;
  summary: string;
  image: string;
  alt: string;
  href?: string;
}

export interface PortfolioInteractiveIndexProps {
  eyebrow?: string;
  heading?: string;
  items?: ProjectIndexEntry[];
  className?: string;
}

const DEFAULT_ENTRIES: ProjectIndexEntry[] = [
  {
    id: "kanso-optics",
    index: "01",
    title: "Kanso Optical Pavilion",
    discipline: "Spatial",
    client: "Kanso Optics",
    year: "2026",
    summary: "Architectural showroom and diffused daylight optics archive.",
    image: "/media/portfolios/portfolio-01.webp",
    alt: "Kanso Optical Pavilion preview plate",
  },
  {
    id: "calder-kiln",
    index: "02",
    title: "Calder Kiln Series",
    discipline: "Art Direction",
    client: "Calder Glass",
    year: "2026",
    summary: "Still-life catalog documenting hand-blown borosilicate forms.",
    image: "/media/portfolios/portfolio-03.webp",
    alt: "Calder Kiln Series preview plate",
  },
  {
    id: "marrow-archive",
    index: "03",
    title: "Marrow Vessel Archive",
    discipline: "Identity",
    client: "Marrow Ceramics",
    year: "2025",
    summary: "Minimal packaging system and numbered ceramic edition books.",
    image: "/media/portfolios/portfolio-05.webp",
    alt: "Marrow Vessel Archive preview plate",
  },
  {
    id: "quarry-monolith",
    index: "04",
    title: "Quarry Basalt Study",
    discipline: "Material",
    client: "Quarry Stoneworks",
    year: "2025",
    summary: "Surface specimen taxonomy and architectural specification guide.",
    image: "/media/portfolios/portfolio-07.webp",
    alt: "Quarry Basalt Study preview plate",
  },
  {
    id: "kestrel-lens",
    index: "05",
    title: "Kestrel Rangefinder 09",
    discipline: "Industrial",
    client: "Kestrel Camera",
    year: "2025",
    summary: "Compact anodized body styling and precision dial typography.",
    image: "/media/portfolios/portfolio-09.webp",
    alt: "Kestrel Rangefinder 09 preview plate",
  },
  {
    id: "sable-synth",
    index: "06",
    title: "Sable Modular Field",
    discipline: "Hardware",
    client: "Sable Instruments",
    year: "2024",
    summary: "Tactile aluminum control matrix for portable sound synthesis.",
    image: "/media/portfolios/portfolio-11.webp",
    alt: "Sable Modular Field preview plate",
  },
  {
    id: "lumen-foundry",
    index: "07",
    title: "Lumen Type Specimen",
    discipline: "Editorial",
    client: "Lumen Foundry",
    year: "2024",
    summary: "Swiss-ruled specimen edition showcasing neo-grotesk weight axes.",
    image: "/media/heroes/hero-02.webp",
    alt: "Lumen Type Specimen preview plate",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function PortfolioInteractiveIndex({
  eyebrow = "Project Index",
  heading = "Complete archive ledger.",
  items = DEFAULT_ENTRIES,
  className = "",
}: PortfolioInteractiveIndexProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const listRef = useRef<HTMLDivElement>(null);

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(items[0]?.id ?? null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const previewX = useSpring(rawX, { stiffness: 260, damping: 28, mass: 0.5 });
  const previewY = useSpring(rawY, { stiffness: 260, damping: 28, mass: 0.5 });

  const handleMouseMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      const rect = listRef.current?.getBoundingClientRect();
      if (!rect) return;
      const offsetX = event.clientX - rect.left + 28;
      const offsetY = event.clientY - rect.top - 96;
      const clampedX = Math.max(0, Math.min(rect.width - 280, offsetX));
      const clampedY = Math.max(-24, Math.min(rect.height - 190, offsetY));
      rawX.set(clampedX);
      rawY.set(clampedY);
    },
    [rawX, rawY]
  );

  const activeEntry = items.find((item) => item.id === hoveredId) ?? null;

  return (
    <section
      className={`w-full bg-background text-foreground py-16 md:py-24 px-5 sm:px-8 lg:px-12 ${className}`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              {eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
              {heading}
            </h2>
          </div>
          <p className="text-xs font-medium text-muted-foreground tabular-nums">
            {String(items.length).padStart(2, "0")} Indexed Works · 2024–2026
          </p>
        </div>

        {/* Column headers */}
        <div
          aria-hidden="true"
          className="hidden md:grid grid-cols-12 gap-4 border-b border-border py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground"
        >
          <span className="col-span-1">No.</span>
          <span className="col-span-5">Project</span>
          <span className="col-span-2">Discipline</span>
          <span className="col-span-2">Client</span>
          <span className="col-span-2 text-right">Year</span>
        </div>

        {/* Interactive Swiss rows + floating plate container */}
        <div
          ref={listRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoveredId(null)}
          className="relative divide-y divide-border border-b border-border"
        >
          {items.map((item) => {
            const isHovered = hoveredId === item.id;
            const isExpanded = expandedId === item.id;

            return (
              <div key={item.id} className="group">
                <button
                  type="button"
                  onMouseEnter={() => setHoveredId(item.id)}
                  onFocus={() => setHoveredId(item.id)}
                  onBlur={() => setHoveredId((prev) => (prev === item.id ? null : prev))}
                  onClick={() =>
                    setExpandedId((prev) => (prev === item.id ? null : item.id))
                  }
                  aria-expanded={isExpanded}
                  className="grid w-full grid-cols-12 items-center gap-3 md:gap-4 py-5 text-left transition-colors hover:bg-muted/45 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring px-2 -mx-2 rounded-lg"
                >
                  <span className="col-span-2 md:col-span-1 text-xs font-medium text-muted-foreground tabular-nums">
                    {item.index}
                  </span>

                  <span className="col-span-8 md:col-span-5 flex items-center gap-3 min-w-0">
                    <span
                      className={`truncate text-base sm:text-lg font-medium tracking-tight transition-transform duration-200 ${
                        isHovered && !shouldReduceMotion ? "translate-x-1" : ""
                      } text-foreground`}
                    >
                      {item.title}
                    </span>
                  </span>

                  <span className="hidden md:flex col-span-2">
                    <span className="inline-flex items-center rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground transition-colors group-hover:border-foreground/30 group-hover:text-foreground">
                      {item.discipline}
                    </span>
                  </span>

                  <span className="hidden md:block col-span-2 truncate text-sm text-muted-foreground">
                    {item.client}
                  </span>

                  <span className="col-span-2 flex items-center justify-end gap-2 text-sm text-muted-foreground tabular-nums">
                    <span>{item.year}</span>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-all duration-200 ${
                        isHovered
                          ? "opacity-100 text-foreground translate-x-0.5 -translate-y-0.5"
                          : "opacity-35"
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                {/* Mobile & tablet inline preview accordion */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: EASE_OUT }}
                      className="overflow-hidden lg:hidden"
                    >
                      <div className="mb-5 grid grid-cols-1 sm:grid-cols-12 gap-4 rounded-xl border border-border bg-card p-3">
                        <div className="sm:col-span-5 aspect-[16/10] overflow-hidden rounded-lg bg-muted">
                          <img
                            src={item.image}
                            alt={item.alt}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="sm:col-span-7 flex flex-col justify-between gap-2 py-1">
                          <div>
                            <span className="inline-flex rounded-full border border-border bg-muted px-2.5 py-0.5 text-[11px] font-medium text-foreground">
                              {item.discipline}
                            </span>
                            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                              {item.summary}
                            </p>
                          </div>
                          <p className="text-xs text-muted-foreground tabular-nums">
                            Client: {item.client} · {item.year}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          {/* Desktop floating preview plate */}
          <AnimatePresence>
            {activeEntry && (
              <motion.div
                key="floating-plate"
                aria-hidden="true"
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                style={{
                  x: shouldReduceMotion ? rawX : previewX,
                  y: shouldReduceMotion ? rawY : previewY,
                }}
                className="pointer-events-none absolute top-0 left-0 z-20 hidden lg:block w-[270px] overflow-hidden rounded-xl border border-border bg-card p-2 shadow-2xl"
              >
                <div className="aspect-[16/11] w-full overflow-hidden rounded-lg bg-muted">
                  <img
                    src={activeEntry.image}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-2 flex items-center justify-between gap-2 px-1 pb-0.5">
                  <span className="rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-accent-foreground">
                    {activeEntry.discipline}
                  </span>
                  <span className="text-[11px] text-muted-foreground tabular-nums">
                    {activeEntry.index} / {activeEntry.year}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default PortfolioInteractiveIndex;
