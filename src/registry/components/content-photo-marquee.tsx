"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Pause, Play } from "lucide-react";

export interface PhotoMarqueeItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  aspect?: "landscape" | "portrait" | "square";
}

export interface ContentPhotoMarqueeProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  topRow?: PhotoMarqueeItem[];
  bottomRow?: PhotoMarqueeItem[];
  topSpeedPxPerSecond?: number;
  bottomSpeedPxPerSecond?: number;
  pauseOnHover?: boolean;
  className?: string;
}

const DEFAULT_TOP_ROW: PhotoMarqueeItem[] = [
  {
    id: "top-1",
    src: "/media/portfolios/portfolio-05.webp",
    alt: "Minimalist studio lighting setup over architectural surfaces",
    title: "Monolith Table System",
    category: "Industrial",
    aspect: "landscape",
  },
  {
    id: "top-2",
    src: "/media/portfolios/portfolio-06.webp",
    alt: "Clean workspace objects arranged on neutral matte stone",
    title: "Harbor Desk Collection",
    category: "Objects",
    aspect: "portrait",
  },
  {
    id: "top-3",
    src: "/media/portfolios/portfolio-07.webp",
    alt: "Editorial product frame highlighting crisp geometric shadow",
    title: "Nordic Audio Chassis",
    category: "Hardware",
    aspect: "landscape",
  },
  {
    id: "top-4",
    src: "/media/portfolios/portfolio-08.webp",
    alt: "Warm natural light washing across textured gallery wall",
    title: "Solstice Pavilion Study",
    category: "Architecture",
    aspect: "square",
  },
];

const DEFAULT_BOTTOM_ROW: PhotoMarqueeItem[] = [
  {
    id: "bot-1",
    src: "/media/portfolios/portfolio-09.webp",
    alt: "Tactile print packaging layout captured overhead in daylight",
    title: "Kestrel Print Identity",
    category: "Editorial",
    aspect: "square",
  },
  {
    id: "bot-2",
    src: "/media/portfolios/portfolio-10.webp",
    alt: "Architectural glass corridor with soft diffused morning light",
    title: "Cinder Atrium Retrofit",
    category: "Spatial",
    aspect: "landscape",
  },
  {
    id: "bot-3",
    src: "/media/portfolios/portfolio-11.webp",
    alt: "Detailed close-up of matte ceramic vessel and linen swatch",
    title: "Alder Material Library",
    category: "Materials",
    aspect: "portrait",
  },
  {
    id: "bot-4",
    src: "/media/portfolios/portfolio-12.webp",
    alt: "Contemporary exhibition interior showing curated design forms",
    title: "Forma Autumn Archive",
    category: "Exhibition",
    aspect: "landscape",
  },
];

interface GalleryRowProps {
  items: PhotoMarqueeItem[];
  speedPxPerSecond: number;
  direction: "left" | "right";
  isPausedGlobal: boolean;
  pauseOnHover: boolean;
  reducedMotion: boolean;
  onHoverChange: (hovered: boolean) => void;
}

function getAspectClass(aspect: PhotoMarqueeItem["aspect"]) {
  if (aspect === "portrait") return "w-[220px] sm:w-[250px] md:w-[280px] aspect-[4/5]";
  if (aspect === "square") return "w-[240px] sm:w-[280px] md:w-[320px] aspect-square";
  return "w-[300px] sm:w-[360px] md:w-[420px] aspect-[4/3]";
}

function GalleryRow({
  items,
  speedPxPerSecond,
  direction,
  isPausedGlobal,
  pauseOnHover,
  reducedMotion,
  onHoverChange,
}: GalleryRowProps) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const rowHoveredRef = useRef(false);
  const pausedGlobalRef = useRef(isPausedGlobal);
  const progress = useMotionValue(direction === "right" ? 25 : 0);

  useEffect(() => {
    pausedGlobalRef.current = isPausedGlobal;
  }, [isPausedGlobal]);

  const x = useTransform(progress, (value) => {
    const normalized = ((value % 50) + 50) % 50;
    return `-${normalized}%`;
  });

  useAnimationFrame((_, delta) => {
    if (reducedMotion || pausedGlobalRef.current || rowHoveredRef.current) return;
    const width = rowRef.current?.scrollWidth ?? 0;
    const loopDistance = width / 2;
    if (loopDistance <= 0) return;

    const deltaSeconds = Math.min(delta, 64) / 1000;
    const percentStep = ((speedPxPerSecond * deltaSeconds) / loopDistance) * 50;
    progress.set(progress.get() + (direction === "left" ? percentStep : -percentStep));
  });

  const handleEnter = () => {
    if (!pauseOnHover) return;
    rowHoveredRef.current = true;
    onHoverChange(true);
  };

  const handleLeave = () => {
    if (!pauseOnHover) return;
    rowHoveredRef.current = false;
    onHoverChange(false);
  };

  const repeated = [...items, ...items];

  return (
    <div
      className="relative overflow-hidden py-2"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <motion.div
        ref={rowRef}
        style={{ x: reducedMotion ? 0 : x }}
        className="flex w-max items-end gap-4 will-change-transform md:gap-5"
      >
        {repeated.map((item, idx) => {
          const isDuplicate = idx >= items.length;
          return (
            <figure
              key={`${item.id}-${idx}`}
              aria-hidden={isDuplicate}
              className={`group relative shrink-0 overflow-hidden rounded-2xl border border-border/70 bg-muted ${getAspectClass(item.aspect)}`}
            >
              <img
                src={item.src}
                alt={isDuplicate ? "" : item.alt}
                loading="lazy"
                draggable={false}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 translate-y-2">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-white/75 uppercase">
                    {item.category}
                  </p>
                  <p className="truncate text-sm font-medium tracking-[-0.01em] sm:text-base">
                    {item.title}
                  </p>
                </div>
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-sm">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </figcaption>
            </figure>
          );
        })}
      </motion.div>
    </div>
  );
}

export function ContentPhotoMarquee({
  eyebrow = "Studio Archive",
  heading = "Recent commissions in motion",
  description = "A living contact sheet across industrial hardware, tactile print systems, and quiet architectural spaces.",
  topRow = DEFAULT_TOP_ROW,
  bottomRow = DEFAULT_BOTTOM_ROW,
  topSpeedPxPerSecond = 44,
  bottomSpeedPxPerSecond = 28,
  pauseOnHover = true,
  className = "",
}: ContentPhotoMarqueeProps) {
  const prefersReducedMotion = useReducedMotion() === true;
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const effectivePaused = prefersReducedMotion || isPaused || isHovered;

  return (
    <section
      className={`relative w-full overflow-x-clip bg-background py-16 text-foreground md:py-24 ${className}`}
      aria-labelledby="photo-marquee-heading"
    >
      <div className="mx-auto mb-10 flex max-w-7xl flex-col gap-6 px-6 md:mb-14 md:flex-row md:items-end md:justify-between md:px-10">
        <div className="max-w-2xl">
          <p className="mb-3 font-mono text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
            {eyebrow}
          </p>
          <h2
            id="photo-marquee-heading"
            className="text-3xl font-medium tracking-[-0.03em] text-balance sm:text-4xl md:text-5xl"
          >
            {heading}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {!prefersReducedMotion ? (
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium tracking-[0.04em] text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-pressed={isPaused}
            >
              {effectivePaused ? (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>{isPaused ? "Resume stream" : "Paused on hover"}</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Pause stream</span>
                </>
              )}
            </button>
          ) : (
            <span className="rounded-full border border-border bg-muted px-3.5 py-1.5 font-mono text-[11px] text-muted-foreground">
              Reduced motion active
            </span>
          )}
        </div>
      </div>

      <div className="relative space-y-3 md:space-y-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent sm:w-24 md:w-36"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent sm:w-24 md:w-36"
        />

        <GalleryRow
          items={topRow}
          speedPxPerSecond={topSpeedPxPerSecond}
          direction="left"
          isPausedGlobal={isPaused}
          pauseOnHover={pauseOnHover}
          reducedMotion={prefersReducedMotion}
          onHoverChange={setIsHovered}
        />

        <GalleryRow
          items={bottomRow}
          speedPxPerSecond={bottomSpeedPxPerSecond}
          direction="right"
          isPausedGlobal={isPaused}
          pauseOnHover={pauseOnHover}
          reducedMotion={prefersReducedMotion}
          onHoverChange={setIsHovered}
        />
      </div>
    </section>
  );
}

export default ContentPhotoMarquee;
