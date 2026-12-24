"use client";

import {
  useState,
  useRef,
  useCallback,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Rotate3D } from "lucide-react";

export interface CylinderProjectItem {
  id: string;
  title: string;
  discipline: string;
  year: string;
  description: string;
  image: string;
  alt: string;
}

export interface PortfolioCylinderGalleryProps {
  eyebrow?: string;
  heading?: string;
  items?: CylinderProjectItem[];
  className?: string;
}

const DEFAULT_ITEMS: CylinderProjectItem[] = [
  {
    id: "vespera-chrono",
    title: "Vespera Field Chrono",
    discipline: "Industrial Design",
    year: "2026",
    description:
      "Machined titanium bezel study pairing matte dial geometry with high-legibility exhibition framing.",
    image: "/media/portfolios/portfolio-01.webp",
    alt: "Vespera Field Chrono industrial design plate",
  },
  {
    id: "ochre-acoustics",
    title: "Ochre Sound Room",
    discipline: "Spatial Systems",
    year: "2026",
    description:
      "Acoustic slat paneling engineered for balanced low-frequency decay inside a compact listening gallery.",
    image: "/media/portfolios/portfolio-02.webp",
    alt: "Ochre Sound Room architectural plate",
  },
  {
    id: "calder-vessels",
    title: "Calder Kiln Series",
    discipline: "Art Direction",
    year: "2025",
    description:
      "Tactile still-life sequence cataloging hand-blown smoked glass forms under directional studio light.",
    image: "/media/portfolios/portfolio-03.webp",
    alt: "Calder Kiln Series glass art direction plate",
  },
  {
    id: "harborline-audio",
    title: "Harborline Reference 04",
    discipline: "Product Identity",
    year: "2025",
    description:
      "Monolithic brushed aluminum enclosure paired with warm tactile rotary controls and restrained typography.",
    image: "/media/portfolios/portfolio-04.webp",
    alt: "Harborline Reference 04 product photography",
  },
  {
    id: "solis-apothecary",
    title: "Solis Botanicals",
    discipline: "Packaging",
    year: "2025",
    description:
      "Refillable amber glass vessels and uncoated cotton labels designed for calm shelf presence.",
    image: "/media/portfolios/portfolio-05.webp",
    alt: "Solis Botanicals packaging study",
  },
  {
    id: "cinder-mobility",
    title: "Cinder Transit Shell",
    discipline: "Concept Form",
    year: "2024",
    description:
      "Aerodynamic commuter fairing study balancing raw composite surfaces with soft interior illumination.",
    image: "/media/portfolios/portfolio-06.webp",
    alt: "Cinder Transit Shell concept vehicle study",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function PortfolioCylinderGallery({
  eyebrow = "Spatial Archive",
  heading = "Selected works in rotation.",
  items = DEFAULT_ITEMS,
  className = "",
}: PortfolioCylinderGalleryProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const count = Math.max(items.length, 1);
  const angleStep = 360 / count;

  const [activeIndex, setActiveIndex] = useState(0);
  const [rotationDeg, setRotationDeg] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);

  const rotateBy = useCallback(
    (steps: number) => {
      setRotationDeg((prev) => prev - steps * angleStep);
      setActiveIndex((prev) => ((prev + steps) % count + count) % count);
    },
    [angleStep, count]
  );

  const jumpToIndex = useCallback(
    (targetIdx: number) => {
      const current = ((activeIndex % count) + count) % count;
      let delta = targetIdx - current;
      if (delta > count / 2) delta -= count;
      if (delta < -count / 2) delta += count;
      rotateBy(delta);
    },
    [activeIndex, count, rotateBy]
  );

  const handlePointerDown = useCallback((event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    dragStartX.current = event.clientX;
    setDragOffset(0);
  }, []);

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!isDragging) return;
      const dx = event.clientX - dragStartX.current;
      setDragOffset(dx * 0.28);
    },
    [isDragging]
  );

  const handlePointerUp = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
      if (!isDragging) return;
      const dx = event.clientX - dragStartX.current;
      setIsDragging(false);
      setDragOffset(0);
      if (Math.abs(dx) > 40) {
        rotateBy(dx < 0 ? 1 : -1);
      }
    },
    [isDragging, rotateBy]
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        rotateBy(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        rotateBy(1);
      }
    },
    [rotateBy]
  );

  const activeItem = items[activeIndex];
  if (!activeItem) return null;

  const formattedIndex = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(count).padStart(2, "0");

  return (
    <section
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="Cylindrical portfolio gallery"
      className={`w-full overflow-hidden bg-background text-foreground py-16 md:py-24 px-5 sm:px-8 lg:px-12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${className}`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-6">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              <Rotate3D className="h-3.5 w-3.5" aria-hidden="true" />
              {eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
              {heading}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-2 text-xs font-medium text-muted-foreground tabular-nums">
              {formattedIndex} / {formattedTotal}
            </span>
            <button
              type="button"
              onClick={() => rotateBy(-1)}
              aria-label="Previous project"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => rotateBy(1)}
              aria-label="Next project"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 3D Cylindrical stage (desktop/motion enabled) */}
        {!shouldReduceMotion ? (
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative mt-10 flex h-[320px] sm:h-[380px] md:h-[420px] w-full items-center justify-center overflow-hidden rounded-2xl border border-border bg-muted/40 select-none touch-none cursor-grab active:cursor-grabbing"
            style={{ perspective: "1300px" }}
          >
            {/* Soft radial floor vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--background)_98%)] opacity-60"
            />

            <motion.div
              animate={{ rotateY: rotationDeg + dragOffset }}
              transition={
                isDragging
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 95, damping: 20, mass: 0.9 }
              }
              className="relative h-[210px] w-[280px] sm:h-[245px] sm:w-[320px] md:h-[270px] md:w-[360px]"
              style={{ transformStyle: "preserve-3d" }}
            >
              {items.map((item, idx) => {
                const faceAngle = idx * angleStep;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpToIndex(idx)}
                    aria-label={`Focus project: ${item.title}`}
                    style={{
                      transform: `rotateY(${faceAngle}deg) translateZ(clamp(220px, 34vw, 390px))`,
                      backfaceVisibility: "hidden",
                    }}
                    className={`absolute inset-0 overflow-hidden rounded-xl border bg-card shadow-xl transition-[border-color,opacity] duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isActive
                        ? "border-foreground/50 opacity-100"
                        : "border-border opacity-75 hover:opacity-95"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-4 text-left">
                      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/80 tabular-nums">
                        {item.discipline} · {item.year}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-white truncate">
                        {item.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </motion.div>
          </div>
        ) : (
          /* Reduced motion flat spotlight fallback */
          <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card">
            <div className="aspect-[16/9] w-full overflow-hidden bg-muted">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        )}

        {/* Active project readout & quick selector pills */}
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="min-h-[84px] max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: EASE_OUT }}
              >
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground tabular-nums">
                  {activeItem.discipline} — {activeItem.year}
                </p>
                <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground">
                  {activeItem.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {activeItem.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Jump to project"
          >
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Select ${item.title}`}
                  onClick={() => jumpToIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isActive
                      ? "w-8 bg-foreground"
                      : "w-2 bg-border hover:bg-muted-foreground"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PortfolioCylinderGallery;
