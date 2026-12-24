"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";

export interface MasonryGalleryItem {
  id: string;
  title: string;
  discipline: string;
  client: string;
  year: string;
  caption: string;
  image: string;
  alt: string;
  aspectClass?: string;
}

export interface PortfolioMasonryLightboxProps {
  eyebrow?: string;
  heading?: string;
  items?: MasonryGalleryItem[];
  className?: string;
}

const DEFAULT_ITEMS: MasonryGalleryItem[] = [
  {
    id: "m-01",
    title: "Kanso North Court",
    discipline: "Architecture",
    client: "Kanso Optics",
    year: "2026",
    caption: "Vertical daylight louvers framing raw lime plaster interiors.",
    image: "/media/portfolios/portfolio-01.webp",
    alt: "Kanso North Court architectural plate",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "m-02",
    title: "Ochre Acoustic Wall",
    discipline: "Spatial",
    client: "Ochre Sound",
    year: "2026",
    caption: "Rhythmic timber baffles engineered for dry vocal clarity.",
    image: "/media/portfolios/portfolio-02.webp",
    alt: "Ochre Acoustic Wall gallery plate",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "m-03",
    title: "Harborline Amp 04",
    discipline: "Hardware",
    client: "Harborline Audio",
    year: "2025",
    caption: "Anodized faceplate study balanced with micro-chamfered dials.",
    image: "/media/portfolios/portfolio-04.webp",
    alt: "Harborline Amp 04 industrial plate",
    aspectClass: "aspect-square",
  },
  {
    id: "m-04",
    title: "Cinder Shell Profile",
    discipline: "Mobility",
    client: "Cinder Mobility",
    year: "2025",
    caption: "Wind-tunnel fairing mock photographed in matte studio primer.",
    image: "/media/portfolios/portfolio-06.webp",
    alt: "Cinder Shell Profile concept photograph",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "m-05",
    title: "Quarry Specimen 12",
    discipline: "Material",
    client: "Quarry Stoneworks",
    year: "2025",
    caption: "Split-face basalt block archived under neutral 5000K lighting.",
    image: "/media/portfolios/portfolio-07.webp",
    alt: "Quarry Specimen 12 basalt photograph",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "m-06",
    title: "Kestrel Lens Housing",
    discipline: "Optics",
    client: "Kestrel Camera",
    year: "2025",
    caption: "Knurled brass focus ring contrasted with matte satin barrel.",
    image: "/media/portfolios/portfolio-09.webp",
    alt: "Kestrel Lens Housing macro plate",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "m-07",
    title: "Tallow Linen Study",
    discipline: "Textile",
    client: "Tallow & Loom",
    year: "2024",
    caption: "Undyed Belgian warp photographed to reveal natural weave tension.",
    image: "/media/portfolios/portfolio-10.webp",
    alt: "Tallow Linen Study textile plate",
    aspectClass: "aspect-square",
  },
  {
    id: "m-08",
    title: "Brine Monograph Vol. 2",
    discipline: "Editorial",
    client: "Brine Press",
    year: "2024",
    caption: "Flat-lay spread pairing generous margins with archival duotones.",
    image: "/media/portfolios/portfolio-12.webp",
    alt: "Brine Monograph editorial spread",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "m-09",
    title: "Nori Gallery Pavilion",
    discipline: "Exhibition",
    client: "Nori Robotics",
    year: "2024",
    caption: "Suspended lighting grid isolating kinetic prototypes in silence.",
    image: "/media/heroes/hero-03.webp",
    alt: "Nori Gallery Pavilion wide view",
    aspectClass: "aspect-[3/4]",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function PortfolioMasonryLightbox({
  eyebrow = "Visual Archive",
  heading = "Masonry plate index.",
  items = DEFAULT_ITEMS,
  className = "",
}: PortfolioMasonryLightboxProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lastTriggerRef = useRef<number | null>(null);

  const openLightbox = useCallback((idx: number) => {
    lastTriggerRef.current = idx;
    setActiveIndex(idx);
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    const prevIdx = lastTriggerRef.current;
    if (prevIdx !== null) {
      triggerRefs.current[prevIdx]?.focus();
    }
  }, []);

  const stepLightbox = useCallback(
    (delta: -1 | 1) => {
      setActiveIndex((prev) => {
        if (prev === null || items.length === 0) return prev;
        return (prev + delta + items.length) % items.length;
      });
    },
    [items.length]
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepLightbox(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepLightbox(1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, closeLightbox, stepLightbox]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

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
            {String(items.length).padStart(2, "0")} Plates · Click any frame to expand
          </p>
        </div>

        {/* Multi-column masonry layout */}
        <div className="mt-8 columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : (idx % 3) * 0.05,
                ease: EASE_OUT,
              }}
              className="break-inside-avoid"
            >
              <button
                ref={(el) => {
                  triggerRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => openLightbox(idx)}
                aria-label={`Open ${item.title} in lightbox`}
                className="group relative block w-full overflow-hidden rounded-xl border border-border bg-card text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <div
                  className={`relative w-full overflow-hidden bg-muted ${
                    item.aspectClass ?? "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className={`h-full w-full object-cover ${
                      shouldReduceMotion
                        ? ""
                        : "transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    }`}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/80 tabular-nums">
                        {item.discipline} · {item.year}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-white">
                        {item.title}
                      </p>
                    </div>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Keyboard-accessible lightbox modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            key="masonry-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.title} lightbox preview`}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/85 p-4 sm:p-8 backdrop-blur-md"
          >
            {/* Top bar */}
            <div
              onClick={(event) => event.stopPropagation()}
              className="mb-4 flex w-full max-w-4xl items-center justify-between text-white"
            >
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-white/75 tabular-nums">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")} — {activeItem.discipline}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Plate stage with arrow buttons */}
            <div
              onClick={(event) => event.stopPropagation()}
              className="relative flex w-full max-w-4xl items-center justify-center"
            >
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                aria-label="Previous plate"
                className="absolute left-2 sm:-left-14 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white transition-colors hover:bg-white/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <AnimatePresence mode="wait">
                <motion.figure
                  key={activeItem.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.22, ease: EASE_OUT }}
                  className="w-full overflow-hidden rounded-2xl border border-white/15 bg-neutral-950"
                >
                  <div className="max-h-[65vh] w-full overflow-hidden bg-black flex items-center justify-center">
                    <img
                      src={activeItem.image}
                      alt={activeItem.alt}
                      className="max-h-[65vh] w-full object-contain"
                    />
                  </div>
                  <figcaption className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between border-t border-white/10 px-5 py-4 text-white">
                    <div>
                      <h3 className="text-base font-medium">{activeItem.title}</h3>
                      <p className="text-xs text-white/70">{activeItem.caption}</p>
                    </div>
                    <p className="shrink-0 text-xs text-white/60 tabular-nums">
                      {activeItem.client} · {activeItem.year}
                    </p>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>

              <button
                type="button"
                onClick={() => stepLightbox(1)}
                aria-label="Next plate"
                className="absolute right-2 sm:-right-14 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white transition-colors hover:bg-white/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default PortfolioMasonryLightbox;
