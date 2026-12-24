"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Compass } from "lucide-react";

export interface ScrollSceneItem {
  id: string;
  code: string;
  label: string;
  title: string;
  description: string;
  detail: string;
  src: string;
  alt: string;
}

export interface ContentScrollScenesProps {
  eyebrow?: string;
  heading?: string;
  scenes?: ScrollSceneItem[];
  className?: string;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const DEFAULT_SCENES: ScrollSceneItem[] = [
  {
    id: "scene-origin",
    code: "01",
    label: "Origin",
    title: "Quiet environments sharpen creative decisions",
    description:
      "We start every engagement by stripping away decorative noise so product teams can see the underlying architecture clearly.",
    detail: "Field audit · Week 01",
    src: "/media/heroes/hero-05.webp",
    alt: "Expansive atmospheric architectural horizon at soft dawn",
  },
  {
    id: "scene-craft",
    code: "02",
    label: "Craft",
    title: "Tactile contrast turns complex workflows into intuition",
    description:
      "Balanced surface density, crisp optical spacing, and disciplined type scales make demanding software feel effortless.",
    detail: "System design · Week 03",
    src: "/media/heroes/hero-07.webp",
    alt: "Refined sunlit architectural interior framing clean sightlines",
  },
  {
    id: "scene-momentum",
    code: "03",
    label: "Momentum",
    title: "Consistent primitives accelerate every subsequent launch",
    description:
      "Reusable sections ship faster with predictable behavior across desktop, tablet, and compact handheld viewports.",
    detail: "Component rollout · Week 06",
    src: "/media/heroes/hero-08.webp",
    alt: "Contemporary geometric facade reflecting calm daylight",
  },
  {
    id: "scene-horizon",
    code: "04",
    label: "Horizon",
    title: "Engineered to remain legible long after the launch cycle",
    description:
      "Semantic tokens and reduced-motion accessibility ensure visual identity matures gracefully alongside product growth.",
    detail: "Long-term stewardship · Ongoing",
    src: "/media/heroes/hero-dark-03.webp",
    alt: "Moody twilight architectural scene illuminated with subtle highlights",
  },
];

export function ContentScrollScenes({
  eyebrow = "Editorial Narrative",
  heading = "Four scenes across a single visual rhythm",
  scenes = DEFAULT_SCENES,
  className = "",
}: ContentScrollScenesProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sceneRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion() === true;
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (scenes.length <= 1) return;
    const clamped = Math.max(0, Math.min(0.999, latest));
    const nextIdx = Math.floor(clamped * scenes.length);
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const jumpToScene = (index: number) => {
    setActiveIndex(index);
    sceneRefs.current[index]?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center",
    });
  };

  const activeScene = scenes[activeIndex] ?? scenes[0];

  return (
    <section
      className={`relative w-full overflow-x-clip bg-background py-20 text-foreground md:py-28 ${className}`}
      aria-labelledby="scroll-scenes-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <header className="mb-12 flex flex-col gap-6 border-b border-border pb-10 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
              <Compass className="h-3.5 w-3.5" />
              <span>{eyebrow}</span>
            </div>
            <h2
              id="scroll-scenes-heading"
              className="text-3xl font-medium tracking-[-0.03em] text-balance sm:text-4xl md:text-5xl"
            >
              {heading}
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Story scenes"
          >
            {scenes.map((scene, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => jumpToScene(index)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isActive
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span>{scene.code}</span>
                  <span className="hidden sm:inline">{scene.label}</span>
                </button>
              );
            })}
          </div>
        </header>

        <div
          ref={containerRef}
          className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Sticky full-bleed rounded media stage */}
          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-24">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[2rem] border border-border bg-muted shadow-[0_28px_70px_-32px_rgba(0,0,0,0.3)] dark:shadow-[0_28px_70px_-32px_rgba(0,0,0,0.75)]">
                <AnimatePresence mode="sync">
                  <motion.div
                    key={activeScene.id}
                    initial={
                      prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.04 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }
                    }
                    transition={{ duration: prefersReducedMotion ? 0.15 : 0.65, ease: EASE_OUT }}
                    className="absolute inset-0"
                  >
                    <img
                      src={activeScene.src}
                      alt={activeScene.alt}
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-6 p-7 text-white">
                  <div className="max-w-md">
                    <p className="font-mono text-[11px] tracking-[0.18em] text-white/75 uppercase">
                      Scene {activeScene.code} — {activeScene.label}
                    </p>
                    <p className="mt-1.5 text-lg font-medium tracking-[-0.015em]">
                      {activeScene.detail}
                    </p>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>

              {/* Scroll progress rule */}
              <div className="mt-5 flex items-center gap-4">
                <span className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground">
                  {activeScene.code}
                </span>
                <div className="relative h-px flex-1 overflow-hidden bg-border">
                  <motion.div
                    style={{ width: prefersReducedMotion ? `${((activeIndex + 1) / scenes.length) * 100}%` : progressWidth }}
                    className="absolute inset-y-0 left-0 bg-foreground"
                  />
                </div>
                <span className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground">
                  {String(scenes.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>

          {/* Accompanying scrolling editorial copy */}
          <div className="space-y-10 lg:col-span-5 lg:space-y-0">
            {scenes.map((scene, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={scene.id}
                  ref={(el) => {
                    sceneRefs.current[index] = el;
                  }}
                  onClick={() => setActiveIndex(index)}
                  className={`cursor-pointer rounded-3xl border p-6 transition-colors duration-300 lg:flex lg:min-h-[58vh] lg:cursor-default lg:flex-col lg:justify-center lg:rounded-none lg:border-0 lg:border-l lg:bg-transparent lg:px-10 lg:py-16 ${
                    isActive
                      ? "border-foreground/30 bg-card lg:border-foreground"
                      : "border-border/70 bg-card/50 lg:border-border/60"
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-medium tracking-[0.16em] uppercase transition-colors ${
                        isActive ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {scene.code} · {scene.label}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isActive ? "bg-foreground" : "bg-border"
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <h3
                    className={`text-2xl font-medium tracking-[-0.025em] text-balance transition-opacity duration-300 md:text-3xl ${
                      isActive ? "opacity-100" : "lg:opacity-45"
                    }`}
                  >
                    {scene.title}
                  </h3>

                  <p
                    className={`mt-4 text-base leading-relaxed text-muted-foreground transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "lg:opacity-45"
                    }`}
                  >
                    {scene.description}
                  </p>

                  <p className="mt-5 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                    {scene.detail}
                  </p>

                  {/* Mobile rounded media frame */}
                  <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-muted lg:hidden">
                    <img
                      src={scene.src}
                      alt={scene.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContentScrollScenes;
