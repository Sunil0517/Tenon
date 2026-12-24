"use client";

import {
  useState,
  useRef,
  useCallback,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

export interface FocusReelItem {
  id: string;
  title: string;
  client: string;
  discipline: string;
  year: string;
  image: string;
  alt: string;
  href?: string;
}

export interface PortfolioFocusReelProps {
  eyebrow?: string;
  heading?: string;
  items?: FocusReelItem[];
  initialIndex?: number;
  className?: string;
}

const DEFAULT_ITEMS: FocusReelItem[] = [
  {
    id: "reel-01",
    title: "Pillar Modular Desk",
    client: "Pillar Systems",
    discipline: "Industrial",
    year: "2026",
    image: "/media/portfolios/portfolio-02.webp",
    alt: "Pillar Modular Desk industrial design photograph",
  },
  {
    id: "reel-02",
    title: "Harborline Studio 04",
    client: "Harborline Audio",
    discipline: "Hardware",
    year: "2026",
    image: "/media/portfolios/portfolio-04.webp",
    alt: "Harborline Studio 04 audio hardware photograph",
  },
  {
    id: "reel-03",
    title: "Cinder Electric Frame",
    client: "Cinder Mobility",
    discipline: "Concept",
    year: "2025",
    image: "/media/portfolios/portfolio-06.webp",
    alt: "Cinder Electric Frame concept design photograph",
  },
  {
    id: "reel-04",
    title: "Alder Joinery Edition",
    client: "Dovetail Timber",
    discipline: "Furniture",
    year: "2025",
    image: "/media/portfolios/portfolio-08.webp",
    alt: "Alder Joinery Edition furniture photograph",
  },
  {
    id: "reel-05",
    title: "Loom Archive Series",
    client: "Tallow & Loom",
    discipline: "Editorial",
    year: "2025",
    image: "/media/portfolios/portfolio-10.webp",
    alt: "Loom Archive Series textile monograph plate",
  },
  {
    id: "reel-06",
    title: "Helios Glass Atrium",
    client: "Helios Transit",
    discipline: "Architecture",
    year: "2024",
    image: "/media/heroes/hero-01.webp",
    alt: "Helios Glass Atrium architectural photograph",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function PortfolioFocusReel({
  eyebrow = "Focus Reel",
  heading = "Spotlight one work at a time.",
  items = DEFAULT_ITEMS,
  initialIndex = 1,
  className = "",
}: PortfolioFocusReelProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const maxIndex = Math.max(items.length - 1, 0);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.min(Math.max(initialIndex, 0), maxIndex)
  );
  const dragStartX = useRef<number | null>(null);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      }
    },
    [goPrev, goNext]
  );

  const handlePointerDown = useCallback((event: PointerEvent<HTMLDivElement>) => {
    dragStartX.current = event.clientX;
  }, []);

  const handlePointerUp = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (dragStartX.current === null) return;
      const dx = event.clientX - dragStartX.current;
      dragStartX.current = null;
      if (Math.abs(dx) > 48) {
        if (dx < 0) goNext();
        else goPrev();
      }
    },
    [goPrev, goNext]
  );

  const activeItem = items[activeIndex];
  if (!activeItem) return null;

  const progressPct =
    items.length > 1 ? ((activeIndex + 1) / items.length) * 100 : 100;

  return (
    <section
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Horizontal focus portfolio reel"
      className={`w-full overflow-hidden bg-background text-foreground py-16 md:py-24 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              {eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
              {heading}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous featured work"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next featured work"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Centered horizontal track using deterministic CSS var width */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStartX.current = null;
        }}
        className="mt-10 w-full overflow-hidden select-none [--slide-w:78vw] sm:[--slide-w:58vw] md:[--slide-w:46vw] lg:[--slide-w:42vw]"
      >
        <div
          className={`flex items-center ${
            shouldReduceMotion
              ? ""
              : "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          }`}
          style={{
            transform: `translate3d(calc(50% - var(--slide-w) / 2 - ${activeIndex} * var(--slide-w)), 0, 0)`,
          }}
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            const distance = Math.abs(idx - activeIndex);

            return (
              <div
                key={item.id}
                className="shrink-0 px-2 sm:px-3"
                style={{ width: "var(--slide-w)" }}
              >
                <motion.button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Focus ${item.title}`}
                  aria-pressed={isActive}
                  animate={{
                    scale: shouldReduceMotion
                      ? 1
                      : isActive
                      ? 1
                      : distance === 1
                      ? 0.88
                      : 0.82,
                    opacity: isActive ? 1 : distance === 1 ? 0.52 : 0.28,
                  }}
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                  className={`group relative block w-full overflow-hidden rounded-2xl border bg-card text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isActive ? "border-foreground/35 shadow-2xl" : "border-border shadow-sm"
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
                    <img
                      src={item.image}
                      alt={item.alt}
                      draggable={false}
                      className={`h-full w-full object-cover transition-[filter,transform] duration-500 ${
                        isActive ? "grayscale-0" : "grayscale-[35%]"
                      } ${
                        !shouldReduceMotion && isActive
                          ? "group-hover:scale-[1.03]"
                          : ""
                      }`}
                    />
                  </div>
                </motion.button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Caption & progress bar */}
      <div className="mx-auto mt-8 max-w-6xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-h-[60px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
              >
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground tabular-nums">
                  {activeItem.discipline} · {activeItem.client} · {activeItem.year}
                </p>
                <h3 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                  {activeItem.title}
                </h3>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs font-medium text-muted-foreground tabular-nums">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>
            <div className="h-px w-28 overflow-hidden bg-border">
              <motion.div
                className="h-full bg-foreground"
                animate={{ width: `${progressPct}%` }}
                transition={
                  shouldReduceMotion ? { duration: 0 } : { duration: 0.35, ease: EASE_OUT }
                }
              />
            </div>
            {activeItem.href && (
              <a
                href={activeItem.href}
                aria-label={`Open ${activeItem.title}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PortfolioFocusReel;
