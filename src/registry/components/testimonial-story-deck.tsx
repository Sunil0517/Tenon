"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
import { ArrowLeft, ArrowRight, MoveHorizontal } from "lucide-react";
import { useState } from "react";

export interface StoryDeckCard {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  logo: string;
}

export interface TestimonialStoryDeckProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  cards?: StoryDeckCard[];
  className?: string;
}

const DEFAULT_CARDS: StoryDeckCard[] = [
  {
    id: "d1",
    quote:
      "Pulling this deck into our launch page took five minutes, and visitors literally spend extra time flipping through every customer note.",
    author: "Simone Laurent",
    role: "VP of Brand",
    company: "Meridian",
    avatar: "/media/avatars/avatar-01.webp",
    logo: "/media/logos/meridian.svg",
  },
  {
    id: "d2",
    quote:
      "Spring physics give the stack physical weight without feeling playful or gimmicky. It fits our enterprise security brand remarkably well.",
    author: "Kenji Watanabe",
    role: "Principal Product Designer",
    company: "Pebble",
    avatar: "/media/avatars/avatar-06.webp",
    logo: "/media/logos/pebble.svg",
  },
  {
    id: "d3",
    quote:
      "Zero weird layout jumps when resizing across laptops and tablets. Dragging left or right on touch devices feels completely native.",
    author: "Aisha Rahman",
    role: "Frontend Architect",
    company: "Kestrel",
    avatar: "/media/avatars/avatar-09.webp",
    logo: "/media/logos/kestrel.svg",
  },
  {
    id: "d4",
    quote:
      "Having accessible previous and next buttons right beside the deck meant keyboard users enjoy the exact same story flow as pointer users.",
    author: "Patrick Byrne",
    role: "Engineering Lead",
    company: "Northwind",
    avatar: "/media/avatars/avatar-13.webp",
    logo: "/media/logos/northwind.svg",
  },
  {
    id: "d5",
    quote:
      "Every single theme token switched cleanly to dark mode on the first deploy. One of the cleanest interactive proof blocks we have adopted.",
    author: "Maya Krishnan",
    role: "Director of Product",
    company: "Trellis",
    avatar: "/media/avatars/avatar-16.webp",
    logo: "/media/logos/trellis.svg",
  },
];

const STACK_OFFSETS = [
  { rotate: 0, y: 0, x: 0, scale: 1, zIndex: 30, opacity: 1 },
  { rotate: 4, y: 12, x: 18, scale: 0.95, zIndex: 20, opacity: 0.88 },
  { rotate: -3, y: 24, x: -16, scale: 0.9, zIndex: 10, opacity: 0.7 },
];

export function TestimonialStoryDeck({
  eyebrow = "Interactive deck",
  heading = "Drag or click to flip through customer stories",
  subheading = "A tactile card stack engineered with calm spring motion, keyboard controls, and automatic reduced-motion support.",
  cards = DEFAULT_CARDS,
  className = "",
}: TestimonialStoryDeckProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [exitDirection, setExitDirection] = useState<1 | -1>(1);
  const prefersReducedMotion = useReducedMotion();

  const total = cards.length;
  if (total === 0) return null;

  const paginate = (dir: 1 | -1) => {
    setExitDirection(dir);
    setActiveIndex((prev) => (prev + dir + total) % total);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -70 || info.velocity.x < -450) {
      paginate(1);
    } else if (info.offset.x > 70 || info.velocity.x > 450) {
      paginate(-1);
    }
  };

  // Build visible ordered stack (front 3 cards)
  const visibleCount = Math.min(3, total);
  const stack = Array.from({ length: visibleCount }, (_, offset) => {
    const idx = (activeIndex + offset) % total;
    return { card: cards[idx], offset };
  });

  return (
    <section
      className={`overflow-hidden bg-background py-20 sm:py-24 ${className}`}
      aria-labelledby="story-deck-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          {/* Left Narrative & Controls */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand">
              {eyebrow}
            </p>
            <h2
              id="story-deck-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {subheading}
            </p>

            <div className="mt-9 flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => paginate(-1)}
                  aria-label="Previous story card"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => paginate(1)}
                  aria-label="Next story card"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-primary text-primary-foreground transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <span className="h-5 w-px bg-border" aria-hidden="true" />

              <div className="text-sm font-medium text-foreground tabular-nums">
                {String(activeIndex + 1).padStart(2, "0")}{" "}
                <span className="text-muted-foreground">
                  / {String(total).padStart(2, "0")}
                </span>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
              <MoveHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Drag the top card or click to advance</span>
            </div>
          </div>

          {/* Right Stacked Card Deck */}
          <div className="flex justify-center lg:col-span-7 lg:justify-end">
            <div className="relative h-[340px] w-full max-w-[440px] sm:h-[360px]">
              <AnimatePresence initial={false} mode="popLayout">
                {[...stack].reverse().map(({ card, offset }) => {
                  const isFront = offset === 0;
                  const pose = STACK_OFFSETS[offset] ?? STACK_OFFSETS[2];

                  return (
                    <motion.article
                      key={card.id}
                      drag={isFront && !prefersReducedMotion ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.45}
                      onDragEnd={isFront ? handleDragEnd : undefined}
                      onClick={isFront ? () => paginate(1) : undefined}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : {
                              scale: 0.9,
                              y: 28,
                              x: 0,
                              rotate: -4,
                              opacity: 0,
                            }
                      }
                      animate={
                        prefersReducedMotion
                          ? {
                              opacity: isFront ? 1 : 0,
                              zIndex: pose.zIndex,
                              x: 0,
                              y: 0,
                              rotate: 0,
                              scale: 1,
                            }
                          : {
                              opacity: pose.opacity,
                              zIndex: pose.zIndex,
                              x: pose.x,
                              y: pose.y,
                              rotate: pose.rotate,
                              scale: pose.scale,
                            }
                      }
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : {
                              x: exitDirection * 240,
                              rotate: exitDirection * 12,
                              opacity: 0,
                              scale: 0.92,
                            }
                      }
                      whileDrag={{ scale: 1.02, cursor: "grabbing" }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 26,
                      }}
                      style={{ transformOrigin: "bottom center" }}
                      className={`absolute inset-0 flex select-none flex-col justify-between rounded-3xl border border-border bg-card p-7 shadow-lg shadow-black/[0.04] dark:shadow-black/30 sm:p-9 ${
                        isFront
                          ? "cursor-grab active:cursor-grabbing"
                          : "pointer-events-none"
                      }`}
                    >
                      <div>
                        <img
                          src={card.logo}
                          alt={card.company}
                          className="h-5 w-auto opacity-85 dark:invert"
                        />
                        <blockquote className="mt-7 text-lg font-medium leading-[1.55] tracking-tight text-card-foreground sm:text-[1.1875rem]">
                          &ldquo;{card.quote}&rdquo;
                        </blockquote>
                      </div>

                      <div className="flex items-center gap-3.5 border-t border-border/70 pt-5">
                        <img
                          src={card.avatar}
                          alt={card.author}
                          className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-border"
                          draggable={false}
                        />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-foreground">
                            {card.author}
                          </div>
                          <div className="truncate text-xs text-muted-foreground">
                            {card.role}, {card.company}
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialStoryDeck;
