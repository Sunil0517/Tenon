"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Eye, X, ArrowUpRight } from "lucide-react";

export interface ShelfCaseItem {
  id: string;
  title: string;
  client: string;
  discipline: string;
  year: string;
  summary: string;
  deliverables: string[];
  image: string;
  alt: string;
  href?: string;
}

export interface PortfolioItemShelfProps {
  eyebrow?: string;
  heading?: string;
  items?: ShelfCaseItem[];
  className?: string;
}

const DEFAULT_ITEMS: ShelfCaseItem[] = [
  {
    id: "shelf-01",
    title: "Ochre Sound Room",
    client: "Ochre Sound",
    discipline: "Spatial",
    year: "2026",
    summary:
      "Modular birch acoustic wall system calibrated for intimate listening sessions and architectural daylight.",
    deliverables: ["Acoustic Layout", "Signage System", "Exhibition Plate Book"],
    image: "/media/portfolios/portfolio-02.webp",
    alt: "Ochre Sound Room interior case plate",
  },
  {
    id: "shelf-02",
    title: "Solis Botanicals",
    client: "Solis Care",
    discipline: "Packaging",
    year: "2026",
    summary:
      "UV-filtering amber vessels paired with blind-debossed cotton labels designed to age gracefully on stone shelves.",
    deliverables: ["Vessel Form", "Label Typography", "Retail Display"],
    image: "/media/portfolios/portfolio-05.webp",
    alt: "Solis Botanicals packaging shelf plate",
  },
  {
    id: "shelf-03",
    title: "Dovetail Studio Bench",
    client: "Dovetail Timber",
    discipline: "Furniture",
    year: "2025",
    summary:
      "Solid ash seating system assembled exclusively through dry-fit mortise joinery with zero exposed fasteners.",
    deliverables: ["Joinery Prototyping", "Catalog Shoot", "Spec Drawings"],
    image: "/media/portfolios/portfolio-08.webp",
    alt: "Dovetail Studio Bench furniture plate",
  },
  {
    id: "shelf-04",
    title: "Sable Field Synth",
    client: "Sable Instruments",
    discipline: "Hardware",
    year: "2025",
    summary:
      "Pocket-sized polyphonic workstation uniting bead-blasted aluminum with unmistakable tactile feedback.",
    deliverables: ["Enclosure CAD", "Legend Graphics", "Launch Film Stills"],
    image: "/media/portfolios/portfolio-11.webp",
    alt: "Sable Field Synth hardware plate",
  },
  {
    id: "shelf-05",
    title: "Thornfield Issue 14",
    client: "Thornfield Press",
    discipline: "Editorial",
    year: "2025",
    summary:
      "Biannual architecture journal printed on uncoated archival stock with Swiss sewn spine binding.",
    deliverables: ["Grid System", "Art Direction", "Prepress Proofing"],
    image: "/media/articles/article-01.webp",
    alt: "Thornfield Issue 14 editorial cover plate",
  },
  {
    id: "shelf-06",
    title: "Verge Studio Monograph",
    client: "Verge Acoustic",
    discipline: "Identity",
    year: "2024",
    summary:
      "Complete visual refresh translating studio calibration graphs into quiet typographic rhythm.",
    deliverables: ["Brand Identity", "Web System", "Technical Manuals"],
    image: "/media/articles/article-02.webp",
    alt: "Verge Studio Monograph spread plate",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function PortfolioItemShelf({
  eyebrow = "Curated Shelf",
  heading = "Case studies ready to inspect.",
  items = DEFAULT_ITEMS,
  className = "",
}: PortfolioItemShelfProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [selectedItem, setSelectedItem] = useState<ShelfCaseItem | null>(null);

  const scrollShelf = useCallback((direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 340, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (!selectedItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedItem(null);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [selectedItem]);

  return (
    <section
      className={`w-full overflow-hidden bg-background text-foreground py-16 md:py-24 ${className}`}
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
              onClick={() => scrollShelf(-1)}
              aria-label="Scroll shelf left"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollShelf(1)}
              aria-label="Scroll shelf right"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal angled shelf */}
      <div
        ref={scrollerRef}
        className="mt-6 flex gap-6 overflow-x-auto px-5 sm:px-8 lg:px-12 pb-10 pt-6 snap-x snap-mandatory [scrollbar-width:thin]"
      >
        {items.map((item, idx) => {
          const restAngle = idx % 2 === 0 ? -1.8 : 1.8;

          return (
            <motion.article
              key={item.id}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 16, rotate: restAngle }
              }
              whileInView={{
                opacity: 1,
                y: 0,
                rotate: shouldReduceMotion ? 0 : restAngle,
              }}
              whileHover={
                shouldReduceMotion ? undefined : { y: -8, rotate: 0, scale: 1.02 }
              }
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: "spring", stiffness: 240, damping: 22 }}
              className="group relative w-[275px] sm:w-[310px] shrink-0 snap-start rounded-2xl border border-border bg-card p-3 shadow-md transition-shadow hover:border-foreground/35 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-muted">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className={`h-full w-full object-cover ${
                    shouldReduceMotion
                      ? ""
                      : "transition-transform duration-500 ease-out group-hover:scale-105"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`Inspect case study: ${item.title}`}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1.5 text-[11px] font-medium text-foreground shadow-sm backdrop-blur-md opacity-95 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Eye className="h-3 w-3" aria-hidden="true" />
                  Inspect
                </button>
              </div>

              <div className="mt-3.5 px-1 pb-1">
                <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                  <span>{item.discipline}</span>
                  <span>{item.year}</span>
                </div>
                <h3 className="mt-1.5 text-base font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">{item.client}</p>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Quick inspect modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            key="shelf-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 sm:p-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="shelf-modal-title"
          >
            <motion.div
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.97 }
              }
              transition={{ duration: 0.25, ease: EASE_OUT }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-card text-foreground shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close case inspection"
                className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-md transition-opacity hover:opacity-85 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden bg-muted">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.alt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground tabular-nums">
                  {selectedItem.discipline} · {selectedItem.client} · {selectedItem.year}
                </p>
                <h3
                  id="shelf-modal-title"
                  className="mt-2 text-2xl font-semibold tracking-tight text-foreground"
                >
                  {selectedItem.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {selectedItem.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {selectedItem.deliverables.map((deliverable) => (
                    <span
                      key={deliverable}
                      className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-foreground"
                    >
                      {deliverable}
                    </span>
                  ))}
                </div>

                {selectedItem.href && (
                  <a
                    href={selectedItem.href}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-foreground hover:opacity-75"
                  >
                    View Full Monograph
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default PortfolioItemShelf;
