"use client";

import {
  useState,
  useRef,
  useCallback,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { ArrowLeftRight, RotateCcw } from "lucide-react";

export interface BeforeAfterComparison {
  id: string;
  label: string;
  title: string;
  client: string;
  year: string;
  summary: string;
  beforeLabel?: string;
  afterLabel?: string;
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
}

export interface PortfolioBeforeAfterProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  items?: BeforeAfterComparison[];
  initialPosition?: number;
  className?: string;
}

const DEFAULT_COMPARISONS: BeforeAfterComparison[] = [
  {
    id: "kanso-optical",
    label: "Finish Study",
    title: "Kanso Optical Pavilion",
    client: "Kanso Optics",
    year: "2026",
    summary:
      "Comparison between raw diffused concrete shell study and final calibrated warm-daylight surface treatment.",
    beforeLabel: "Study",
    afterLabel: "Final",
    beforeImage: "/media/portfolios/portfolio-01.webp",
    beforeAlt: "Kanso Optical Pavilion initial architectural surface study",
    afterImage: "/media/portfolios/portfolio-02.webp",
    afterAlt: "Kanso Optical Pavilion finished lighting and material plate",
  },
  {
    id: "monolith-light",
    label: "Lighting Grade",
    title: "Studio Monolith Series",
    client: "Bramwell Architecture",
    year: "2025",
    summary:
      "Natural overcast exposure contrasted against the final refracted prism color grade used across exhibition prints.",
    beforeLabel: "Monolith",
    afterLabel: "Prism Grade",
    beforeImage: "/media/heroes/hero-studio-monolith.jpg",
    beforeAlt: "Studio Monolith raw architectural photography plate",
    afterImage: "/media/heroes/hero-glass-prism.jpg",
    afterAlt: "Studio Monolith final glass prism color-graded plate",
  },
  {
    id: "marrow-edition",
    label: "Art Direction",
    title: "Marrow Vessel Archive",
    client: "Marrow Ceramics",
    year: "2025",
    summary:
      "Unstyled archive cataloging frame set against the composed editorial silhouette created for the seasonal monograph.",
    beforeLabel: "Archive",
    afterLabel: "Editorial",
    beforeImage: "/media/portfolios/portfolio-05.webp",
    beforeAlt: "Marrow Ceramics unstyled archive reference plate",
    afterImage: "/media/portfolios/portfolio-06.webp",
    afterAlt: "Marrow Ceramics final editorial monograph plate",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function PortfolioBeforeAfter({
  eyebrow = "Visual Comparison",
  heading = "Transformation in sharp relief.",
  subheading = "Drag the divider or use left and right arrow keys to inspect each study against its finished production plate.",
  items = DEFAULT_COMPARISONS,
  initialPosition = 50,
  className = "",
}: PortfolioBeforeAfterProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [activeIndex, setActiveIndex] = useState(0);
  const [position, setPosition] = useState(() => clamp(initialPosition, 0, 100));
  const [isDragging, setIsDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const safeIndex = activeIndex < items.length ? activeIndex : 0;
  const activeItem = items[safeIndex];

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(clamp(next, 0, 100));
  }, []);

  const handlePointerDown = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      event.currentTarget.setPointerCapture(event.pointerId);
      setIsDragging(true);
      updateFromClientX(event.clientX);
    },
    [updateFromClientX]
  );

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!isDragging) return;
      updateFromClientX(event.clientX);
    },
    [isDragging, updateFromClientX]
  );

  const handlePointerUp = useCallback((event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setIsDragging(false);
  }, []);

  const handleKeyDown = useCallback((event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 2;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPosition((prev) => clamp(prev - step, 0, 100));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setPosition((prev) => clamp(prev + step, 0, 100));
    } else if (event.key === "Home") {
      event.preventDefault();
      setPosition(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setPosition(100);
    }
  }, []);

  if (!activeItem) return null;

  const beforeText = activeItem.beforeLabel ?? "Before";
  const afterText = activeItem.afterLabel ?? "After";
  const roundedPos = Math.round(position);

  return (
    <section
      className={`w-full bg-background text-foreground py-16 md:py-24 px-5 sm:px-8 lg:px-12 ${className}`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-border pb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              {eyebrow}
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
              {heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
              {subheading}
            </p>
          </div>

          {items.length > 1 && (
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Comparison studies"
            >
              {items.map((item, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveIndex(idx);
                      setPosition(clamp(initialPosition, 0, 100));
                    }}
                    className={`relative rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isActive
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-card text-muted-foreground hover:text-foreground hover:border-foreground/40"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="mt-8"
        >
          <div
            ref={stageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-muted select-none touch-none cursor-ew-resize"
          >
            {/* After layer (full base) */}
            <img
              src={activeItem.afterImage}
              alt={activeItem.afterAlt}
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Before layer clipped smoothly from the right */}
            <div
              className="absolute inset-0 h-full w-full overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <img
                src={activeItem.beforeImage}
                alt={activeItem.beforeAlt}
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            {/* Subtle top corner labels */}
            <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between">
              <span className="rounded-full bg-black/55 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-md">
                {beforeText}
              </span>
              <span className="rounded-full bg-black/55 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-md">
                {afterText}
              </span>
            </div>

            {/* Divider line */}
            <div
              className="pointer-events-none absolute inset-y-0 w-px bg-white/90 shadow-[0_0_12px_rgba(0,0,0,0.45)]"
              style={{ left: `${position}%` }}
            />

            {/* Accessible interactive handle */}
            <div
              role="slider"
              tabIndex={0}
              aria-label={`Compare ${beforeText} and ${afterText} for ${activeItem.title}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={roundedPos}
              onKeyDown={handleKeyDown}
              style={{ left: `${position}%` }}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none group"
            >
              <motion.div
                animate={{
                  scale: isDragging && !shouldReduceMotion ? 1.08 : 1,
                }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-background/90 text-foreground shadow-lg backdrop-blur-md group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-2"
              >
                <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
              </motion.div>
            </div>
          </div>

          {/* Caption & controls bar */}
          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between border-b border-border pb-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
                className="max-w-xl"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground tabular-nums">
                  <span className="font-medium text-foreground">
                    {activeItem.title}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeItem.client}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeItem.year}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {activeItem.summary}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-2 shrink-0">
              {[15, 50, 85].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setPosition(preset)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium tabular-nums transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    Math.abs(position - preset) < 3
                      ? "border-foreground/40 bg-accent text-accent-foreground"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {preset}%
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPosition(clamp(initialPosition, 0, 100))}
                aria-label="Reset comparison split"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:text-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default PortfolioBeforeAfter;
