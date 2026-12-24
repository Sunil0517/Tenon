"use client";

import { useState, useRef, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Move, RotateCcw, Layers } from "lucide-react";

export interface CanvasPlateItem {
  id: string;
  title: string;
  year: string;
  tag: string;
  image: string;
  alt: string;
  leftPercent: number;
  topPercent: number;
  rotateDeg: number;
  widthClass?: string;
}

export interface PortfolioDragCanvasProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  items?: CanvasPlateItem[];
  className?: string;
}

const DEFAULT_PLATES: CanvasPlateItem[] = [
  {
    id: "plate-01",
    title: "Quarry Basalt Sample",
    year: "2026",
    tag: "Material",
    image: "/media/portfolios/portfolio-07.webp",
    alt: "Quarry Basalt material sample plate",
    leftPercent: 5,
    topPercent: 10,
    rotateDeg: -3.5,
    widthClass: "w-[220px] lg:w-[240px]",
  },
  {
    id: "plate-02",
    title: "Alder Timber Study",
    year: "2026",
    tag: "Joinery",
    image: "/media/portfolios/portfolio-08.webp",
    alt: "Alder Timber joinery study plate",
    leftPercent: 32,
    topPercent: 6,
    rotateDeg: 2.2,
    widthClass: "w-[210px] lg:w-[235px]",
  },
  {
    id: "plate-03",
    title: "Kestrel Optical Glass",
    year: "2025",
    tag: "Optics",
    image: "/media/portfolios/portfolio-09.webp",
    alt: "Kestrel Optical Glass studio photograph",
    leftPercent: 64,
    topPercent: 11,
    rotateDeg: -2.4,
    widthClass: "w-[225px] lg:w-[250px]",
  },
  {
    id: "plate-04",
    title: "Tallow & Loom Linen",
    year: "2025",
    tag: "Textile",
    image: "/media/portfolios/portfolio-10.webp",
    alt: "Tallow and Loom woven linen texture plate",
    leftPercent: 12,
    topPercent: 52,
    rotateDeg: 2.8,
    widthClass: "w-[220px] lg:w-[240px]",
  },
  {
    id: "plate-05",
    title: "Sable Synth Prototype",
    year: "2025",
    tag: "Hardware",
    image: "/media/portfolios/portfolio-11.webp",
    alt: "Sable audio synthesizer prototype plate",
    leftPercent: 41,
    topPercent: 47,
    rotateDeg: -1.8,
    widthClass: "w-[225px] lg:w-[250px]",
  },
  {
    id: "plate-06",
    title: "Brine Press Monograph",
    year: "2024",
    tag: "Print",
    image: "/media/portfolios/portfolio-12.webp",
    alt: "Brine Press editorial monograph spread",
    leftPercent: 69,
    topPercent: 50,
    rotateDeg: 3.1,
    widthClass: "w-[210px] lg:w-[230px]",
  },
];

export function PortfolioDragCanvas({
  eyebrow = "Working Moodboard",
  heading = "Arrange the visual archive.",
  subheading = "Drag plates freely across the bounded table to compare tones, proportions, and material pairings. Reset anytime to restore the grid.",
  items = DEFAULT_PLATES,
  className = "",
}: PortfolioDragCanvasProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const boundsRef = useRef<HTMLDivElement>(null);

  const [resetEpoch, setResetEpoch] = useState(0);
  const [selectedId, setSelectedId] = useState<string>(items[0]?.id ?? "");
  const [stack, setStack] = useState<{ topZ: number; zMap: Record<string, number> }>(() => {
    const initial: Record<string, number> = {};
    items.forEach((item, idx) => {
      initial[item.id] = idx + 1;
    });
    return { topZ: items.length + 1, zMap: initial };
  });

  const bringToFront = useCallback((id: string) => {
    setSelectedId(id);
    setStack((prev) => {
      const nextZ = prev.topZ + 1;
      return {
        topZ: nextZ,
        zMap: { ...prev.zMap, [id]: nextZ },
      };
    });
  }, []);

  const handleReset = useCallback(() => {
    setResetEpoch((prev) => prev + 1);
    const base: Record<string, number> = {};
    items.forEach((item, idx) => {
      base[item.id] = idx + 1;
    });
    setStack({ topZ: items.length + 1, zMap: base });
    setSelectedId(items[0]?.id ?? "");
  }, [items]);

  const activePlate = items.find((item) => item.id === selectedId) ?? items[0];

  return (
    <section
      className={`w-full bg-background text-foreground py-16 md:py-24 px-5 sm:px-8 lg:px-12 ${className}`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-6">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              {eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
              {heading}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              {subheading}
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Layout
          </button>
        </div>

        {/* Desktop interactive drag canvas */}
        <div
          ref={boundsRef}
          className="relative mt-8 hidden md:block h-[560px] lg:h-[620px] w-full overflow-hidden rounded-2xl border border-border bg-muted/35"
          style={{
            backgroundImage:
              "radial-gradient(color-mix(in srgb, var(--foreground) 14%, transparent) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        >
          {/* Corner status readout */}
          <div className="pointer-events-none absolute top-4 left-4 right-4 z-[999] flex items-center justify-between text-[11px] font-medium text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/85 px-3 py-1 backdrop-blur-sm">
              <Move className="h-3 w-3" aria-hidden="true" />
              Drag any plate
            </span>
            {activePlate && (
              <span className="rounded-full border border-border bg-background/85 px-3 py-1 backdrop-blur-sm tabular-nums">
                Active: <strong className="font-medium text-foreground">{activePlate.title}</strong> ·{" "}
                {activePlate.year}
              </span>
            )}
          </div>

          {items.map((item, idx) => {
            const zIndex = stack.zMap[item.id] ?? idx + 1;
            const isSelected = item.id === activePlate?.id;

            return (
              <motion.div
                key={`${item.id}-${resetEpoch}`}
                drag
                dragConstraints={boundsRef}
                dragElastic={0.08}
                dragMomentum={false}
                onPointerDown={() => bringToFront(item.id)}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, rotate: 0, scale: 1 }
                    : { opacity: 0, scale: 0.92, rotate: item.rotateDeg }
                }
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: shouldReduceMotion ? 0 : item.rotateDeg,
                }}
                whileHover={
                  shouldReduceMotion ? undefined : { scale: 1.03, rotate: 0 }
                }
                whileDrag={
                  shouldReduceMotion ? undefined : { scale: 1.05, rotate: 0 }
                }
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 24,
                  delay: resetEpoch === 0 && !shouldReduceMotion ? idx * 0.04 : 0,
                }}
                style={{
                  left: `${item.leftPercent}%`,
                  top: `${item.topPercent}%`,
                  zIndex,
                }}
                className={`absolute ${
                  item.widthClass ?? "w-[220px]"
                } rounded-xl border bg-card p-2.5 shadow-lg select-none cursor-grab active:cursor-grabbing ${
                  isSelected
                    ? "border-foreground/45 shadow-xl"
                    : "border-border hover:border-foreground/30"
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-muted">
                  <img
                    src={item.image}
                    alt={item.alt}
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-2 px-0.5">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-foreground">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {item.tag}
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] text-muted-foreground tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile crisp fallback grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
          {items.map((item, idx) => (
            <figure
              key={item.id}
              className="rounded-xl border border-border bg-card p-2.5 shadow-sm"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-muted">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between px-0.5">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {item.title}
                  </p>
                  <p className="text-xs text-muted-foreground">{item.tag}</p>
                </div>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PortfolioDragCanvas;
