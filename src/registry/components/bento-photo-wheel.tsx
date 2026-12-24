"use client";

import { useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ArrowLeft, ArrowRight, Camera } from "lucide-react";

export interface PhotoWheelSlide {
  src: string;
  alt: string;
  title: string;
  category: string;
  caption: string;
}

export interface BentoPhotoWheelProps {
  eyebrow?: string;
  heading?: string;
  editorialTitle?: string;
  editorialBody?: string;
  studioNotes?: Array<{ label: string; value: string }>;
  slides?: PhotoWheelSlide[];
  className?: string;
}

const DEFAULT_SLIDES: PhotoWheelSlide[] = [
  {
    src: "/media/heroes/hero-studio-monolith.jpg",
    alt: "Matte anodized dark aluminum monoliths on pale limestone under soft natural studio lighting",
    title: "Monolith Study 01",
    category: "Material",
    caption: "Bead-blasted aluminum forms positioned across honed limestone under diffuse daylight.",
  },
  {
    src: "/media/portfolios/portfolio-01.webp",
    alt: "Turned-on warm pendant lamp against a calm studio backdrop",
    title: "Pendant Illumination",
    category: "Lighting",
    caption: "Warm diffused glow calibrated to soften architectural shadow edges in evening rooms.",
  },
  {
    src: "/media/portfolios/portfolio-04.webp",
    alt: "Row of matte white ceramic vases aligned along a studio counter",
    title: "Vessel Series",
    category: "Ceramics",
    caption: "Slip-cast porcelain studies exploring proportion, rhythm, and quiet matte glazes.",
  },
  {
    src: "/media/portfolios/portfolio-05.webp",
    alt: "Minimal white room featuring a sculptural vase and floor object",
    title: "Gallery Quiet",
    category: "Spatial",
    caption: "Negative space treated as a structural material between low-contrast studio pieces.",
  },
  {
    src: "/media/portfolios/portfolio-06.webp",
    alt: "White ceramic object with subtle surface relief design",
    title: "Relief Surface",
    category: "Detail",
    caption: "Hand-scored geometric grooves catching directional raking light at mid-morning.",
  },
];

const DEFAULT_NOTES = [
  { label: "Location", value: "Copenhagen / Kyoto" },
  { label: "Medium", value: "Stone, ceramic, anodized metal" },
  { label: "Archive", value: "2024–2026 Editions" },
];

export function BentoPhotoWheel({
  eyebrow = "Visual Archive",
  heading = "Objects shaped by light, weight, and restraint.",
  editorialTitle = "Editorial Sequencing",
  editorialBody = "Step through five studio plates paired with tactile notes. Use the wheel controls, thumbnail rail, or arrow keys to move across studies.",
  studioNotes = DEFAULT_NOTES,
  slides = DEFAULT_SLIDES,
  className = "",
}: BentoPhotoWheelProps) {
  const [state, setState] = useState({ index: 0, direction: 1 });
  const total = slides.length;
  const activeSlide = slides[state.index] ?? slides[0];

  const goTo = (nextIndex: number) => {
    const normalized = (nextIndex + total) % total;
    const dir = normalized === state.index ? 0 : normalized > state.index ? 1 : -1;
    setState({ index: normalized, direction: dir === 0 ? 1 : dir });
  };

  const step = (delta: number) => {
    setState((prev) => ({
      index: (prev.index + delta + total) % total,
      direction: delta >= 0 ? 1 : -1,
    }));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="bento-photo-wheel-heading"
        className={`w-full bg-background py-16 text-foreground md:py-24 ${className}`}
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
                {eyebrow}
              </p>
              <h2
                id="bento-photo-wheel-heading"
                className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
              >
                {heading}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous plate"
                onClick={() => step(-1)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="min-w-14 text-center font-mono text-xs tabular-nums text-muted-foreground">
                {String(state.index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
              <button
                type="button"
                aria-label="Next plate"
                onClick={() => step(1)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            tabIndex={0}
            onKeyDown={handleKeyDown}
            aria-label="Interactive studio photo deck"
            className="grid grid-cols-1 gap-5 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background lg:grid-cols-12"
          >
            {/* Primary Animated Photo Deck */}
            <article className="relative overflow-hidden rounded-2xl border border-border bg-muted lg:col-span-8">
              <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/11]">
                <AnimatePresence mode="wait" initial={false} custom={state.direction}>
                  <motion.div
                    key={activeSlide.src}
                    custom={state.direction}
                    initial={{ opacity: 0, x: state.direction > 0 ? 36 : -36, scale: 1.02 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: state.direction > 0 ? -36 : 36, scale: 0.99 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <img
                      src={activeSlide.src}
                      alt={activeSlide.alt}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white sm:p-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] backdrop-blur-sm">
                      <Camera className="h-3 w-3" aria-hidden="true" />
                      {activeSlide.category}
                    </span>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                      {activeSlide.title}
                    </h3>
                  </div>
                  <span className="hidden font-mono text-xs tabular-nums text-white/80 sm:inline">
                    Plate {String(state.index + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </article>

            {/* Right Editorial & Caption Stack */}
            <div className="flex flex-col gap-5 lg:col-span-4">
              <article className="flex flex-1 flex-col justify-between rounded-2xl border border-border bg-card p-6">
                <div>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    {editorialTitle}
                  </span>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={activeSlide.caption}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="mt-3 text-base font-medium leading-relaxed text-card-foreground"
                    >
                      {activeSlide.caption}
                    </motion.p>
                  </AnimatePresence>
                </div>

                <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                  {editorialBody}
                </p>
              </article>

              <article className="rounded-2xl border border-border bg-muted/40 p-6">
                <dl className="space-y-3">
                  {studioNotes.map((note) => (
                    <div
                      key={note.label}
                      className="flex items-baseline justify-between gap-4 border-b border-border/70 pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                        {note.label}
                      </dt>
                      <dd className="text-right text-xs font-medium text-foreground">
                        {note.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            </div>

            {/* Thumbnail Wheel Selector Rail */}
            <div className="grid grid-cols-5 gap-3 lg:col-span-12">
              {slides.map((slide, idx) => {
                const isActive = idx === state.index;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    aria-label={`View ${slide.title}`}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => goTo(idx)}
                    className={`group relative overflow-hidden rounded-xl border text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isActive
                        ? "border-brand ring-1 ring-brand/40"
                        : "border-border opacity-75 hover:opacity-100"
                    }`}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
                      <img
                        src={slide.src}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="hidden items-center justify-between gap-2 bg-card px-3 py-2 sm:flex">
                      <span className="truncate text-xs font-medium text-card-foreground">
                        {slide.title}
                      </span>
                      <span
                        className={`font-mono text-[10px] tabular-nums ${
                          isActive ? "text-brand" : "text-muted-foreground"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default BentoPhotoWheel;
