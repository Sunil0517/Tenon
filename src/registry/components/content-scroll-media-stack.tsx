"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowDown, Layers } from "lucide-react";

export interface MediaStackPlate {
  id: string;
  step: string;
  eyebrow: string;
  title: string;
  description: string;
  caption: string;
  src: string;
  alt: string;
}

export interface ContentScrollMediaStackProps {
  eyebrow?: string;
  heading?: string;
  intro?: string;
  plates?: MediaStackPlate[];
  className?: string;
}

const DEFAULT_PLATES: MediaStackPlate[] = [
  {
    id: "plate-01",
    step: "01",
    eyebrow: "Structure",
    title: "Establish a calm spatial grammar before adding detail",
    description:
      "Every plate begins with disciplined margin ratios and hairline framing so dense editorial stories remain legible across every screen width.",
    caption: "Grid calibration · Optical baseline",
    src: "/media/features/feature-07.webp",
    alt: "Structured workspace mockup showing clean interface grid lines",
  },
  {
    id: "plate-02",
    step: "02",
    eyebrow: "Materiality",
    title: "Layer depth through restrained tonal surfaces",
    description:
      "Rather than heavy shadows or loud gradients, subtle surface shifts separate primary narrative from supporting evidence in both light and dark modes.",
    caption: "Surface study · Token pairing",
    src: "/media/features/feature-08.webp",
    alt: "Layered tonal interface cards viewed in soft studio lighting",
  },
  {
    id: "plate-03",
    step: "03",
    eyebrow: "Choreography",
    title: "Tie visual progression directly to reading momentum",
    description:
      "As you scroll, each plate peels upward cleanly to expose the next frame underneath—never hijacking native scroll velocity or trapping focus.",
    caption: "Motion pass · Scroll-linked peel",
    src: "/media/features/feature-09.webp",
    alt: "Dynamic visual display illustrating layered software frames",
  },
  {
    id: "plate-04",
    step: "04",
    eyebrow: "Verification",
    title: "Polish edge cases until the sequence feels effortless",
    description:
      "Typography holds crisp line lengths, keyboard navigation stays intact, and reduced-motion preferences fall back to an airy static stack.",
    caption: "Final audit · Cross-viewport QA",
    src: "/media/features/feature-10.webp",
    alt: "Refined finished interface showcase with balanced proportions",
  },
];

interface AnimatedPlateProps {
  plate: MediaStackPlate;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}

function AnimatedPlate({
  plate,
  index,
  total,
  progress,
  reducedMotion,
}: AnimatedPlateProps) {
  const segment = 1 / total;
  const start = index * segment;
  const end = start + segment;
  const isLast = index === total - 1;

  const peelY = useTransform(
    progress,
    [start, Math.min(end + segment * 0.15, 1)],
    isLast ? ["0%", "0%"] : ["0%", "-112%"]
  );
  const peelRotate = useTransform(
    progress,
    [start, end],
    isLast ? [0, 0] : [0, index % 2 === 0 ? -3.5 : 3.5]
  );
  const underScale = useTransform(
    progress,
    [Math.max(0, start - segment), start],
    index === 0 ? [1, 1] : [0.93, 1]
  );
  const underY = useTransform(
    progress,
    [Math.max(0, start - segment), start],
    index === 0 ? [0, 0] : [20, 0]
  );
  const dimOpacity = useTransform(
    progress,
    [start, Math.min(end, 1)],
    isLast ? [1, 1] : [1, 0.25]
  );

  if (reducedMotion) {
    return (
      <figure className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
        <div className="aspect-[4/3] w-full overflow-hidden">
          <img
            src={plate.src}
            alt={plate.alt}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <figcaption className="flex items-center justify-between border-t border-border/80 px-5 py-3.5 text-xs text-muted-foreground">
          <span className="font-mono tracking-[0.14em] uppercase">{plate.step}</span>
          <span>{plate.caption}</span>
        </figcaption>
      </figure>
    );
  }

  return (
    <motion.figure
      style={{
        zIndex: total - index,
        y: index === 0 ? peelY : underY,
        scale: underScale,
        rotate: peelRotate,
        opacity: dimOpacity,
      }}
      className="absolute inset-0 flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-[0_24px_60px_-24px_rgba(0,0,0,0.22)] will-change-transform dark:shadow-[0_28px_70px_-24px_rgba(0,0,0,0.65)]"
    >
      <div className="relative flex-1 overflow-hidden">
        <img
          src={plate.src}
          alt={plate.alt}
          loading={index === 0 ? "eager" : "lazy"}
          className="h-full w-full object-cover"
        />
        <span className="absolute top-4 left-4 rounded-full border border-white/20 bg-black/55 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.14em] text-white backdrop-blur-md">
          {plate.step} / {String(total).padStart(2, "0")}
        </span>
      </div>
      <figcaption className="flex items-center justify-between gap-4 border-t border-border/80 bg-card px-5 py-3.5 text-xs">
        <span className="font-medium text-foreground">{plate.eyebrow}</span>
        <span className="truncate text-muted-foreground">{plate.caption}</span>
      </figcaption>
    </motion.figure>
  );
}

export function ContentScrollMediaStack({
  eyebrow = "Visual Sequence",
  heading = "Layered plates that reveal as you read",
  intro = "Pair structured narrative chapters with scroll-linked imagery that peels away calmly without interrupting browser momentum.",
  plates = DEFAULT_PLATES,
  className = "",
}: ContentScrollMediaStackProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion() === true;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const barScaleX = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  return (
    <section
      className={`relative w-full overflow-x-clip bg-background py-20 text-foreground md:py-28 ${className}`}
      aria-labelledby="scroll-media-stack-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <header className="mb-14 max-w-2xl md:mb-20">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
            <Layers className="h-3.5 w-3.5" />
            <span>{eyebrow}</span>
          </div>
          <h2
            id="scroll-media-stack-heading"
            className="text-3xl font-medium tracking-[-0.03em] text-balance sm:text-4xl md:text-5xl lg:text-[3.25rem]"
          >
            {heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            {intro}
          </p>
        </header>

        <div
          ref={containerRef}
          className="relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left editorial narrative column */}
          <div className="space-y-12 lg:col-span-5 lg:space-y-0">
            {plates.map((plate, index) => (
              <article
                key={plate.id}
                className="flex flex-col justify-center border-t border-border/80 py-8 lg:min-h-[62vh] lg:border-t-0 lg:py-16"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="font-mono text-xs font-medium tracking-[0.16em] text-muted-foreground">
                    {plate.step}
                  </span>
                  <span className="h-px w-8 bg-border" aria-hidden="true" />
                  <span className="font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
                    {plate.eyebrow}
                  </span>
                </div>
                <h3 className="text-2xl font-medium tracking-[-0.025em] text-balance md:text-3xl">
                  {plate.title}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                  {plate.description}
                </p>

                {/* Mobile inline plate preview */}
                <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card lg:hidden">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={plate.src}
                      alt={plate.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="border-t border-border/80 px-4 py-2.5 font-mono text-[11px] text-muted-foreground">
                    {plate.caption}
                  </p>
                </div>

                {index < plates.length - 1 ? (
                  <div className="mt-8 hidden items-center gap-2 text-xs text-muted-foreground lg:inline-flex">
                    <ArrowDown className="h-3.5 w-3.5" />
                    <span>Continue to plate {plates[index + 1].step}</span>
                  </div>
                ) : null}
              </article>
            ))}
          </div>

          {/* Right sticky stacked visual plates */}
          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-24">
              {prefersReducedMotion ? (
                <div className="grid grid-cols-2 gap-4">
                  {plates.map((plate, index) => (
                    <AnimatedPlate
                      key={plate.id}
                      plate={plate}
                      index={index}
                      total={plates.length}
                      progress={scrollYProgress}
                      reducedMotion
                    />
                  ))}
                </div>
              ) : (
                <>
                  <div className="relative aspect-[5/4] w-full">
                    {plates.map((plate, index) => (
                      <AnimatedPlate
                        key={plate.id}
                        plate={plate}
                        index={index}
                        total={plates.length}
                        progress={scrollYProgress}
                        reducedMotion={false}
                      />
                    ))}
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-6">
                    <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
                      <motion.div
                        style={{ scaleX: barScaleX }}
                        className="h-full w-full origin-left rounded-full bg-foreground"
                      />
                    </div>
                    <span className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                      {plates.length} plates
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContentScrollMediaStack;
