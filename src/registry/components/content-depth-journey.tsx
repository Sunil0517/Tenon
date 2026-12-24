"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";

export interface JourneyChapter {
  id: string;
  step: string;
  phase: string;
  title: string;
  description: string;
  highlight: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ContentDepthJourneyProps {
  eyebrow?: string;
  heading?: string;
  intro?: string;
  chapters?: JourneyChapter[];
  className?: string;
}

const DEFAULT_CHAPTERS: JourneyChapter[] = [
  {
    id: "chapter-1",
    step: "01",
    phase: "Discovery",
    title: "Map the real constraint before sketching screens",
    description:
      "We interview operators, audit live analytics, and strip the brief down to the single workflow that unlocks adoption. Clear framing prevents months of cosmetic rework.",
    highlight: "Week 01 · Research synthesis & alignment",
    imageSrc: "/media/heroes/hero-01.webp",
    imageAlt: "Architectural workspace illuminated by soft directional light",
  },
  {
    id: "chapter-2",
    step: "02",
    phase: "Architecture",
    title: "Compose a resilient layout and token grammar",
    description:
      "Typography scales, grid cadences, and semantic surface tokens are codified early so every page feels cohesive across mobile, tablet, and widescreen displays.",
    highlight: "Week 02 · Grid rules & light/dark tokens",
    imageSrc: "/media/portfolios/portfolio-01.webp",
    imageAlt: "Minimalist studio composition showcasing material balance",
  },
  {
    id: "chapter-3",
    step: "03",
    phase: "Interaction",
    title: "Tune motion to clarify cause and effect",
    description:
      "Rather than decorative spectacle, transitions guide attention from overview to detail—always paired with instant reduced-motion fallbacks.",
    highlight: "Week 03 · Stateful prototypes & choreography",
    imageSrc: "/media/features/feature-02.webp",
    imageAlt: "Modern geometric detail highlighting clean light transitions",
  },
  {
    id: "chapter-4",
    step: "04",
    phase: "Delivery",
    title: "Ship accessible production code without handoff drift",
    description:
      "Every component lands as strict TypeScript with keyboard navigation, semantic contrast, and responsive QA verified directly in the browser.",
    highlight: "Week 04 · Accessibility & performance sign-off",
    imageSrc: "/media/articles/article-07.webp",
    imageAlt: "Crisp finished editorial studio spread arranged in daylight",
  },
];

function JourneyCard({
  chapter,
  prefersReduced,
}: {
  chapter: JourneyChapter;
  prefersReduced: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [44, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [7, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.35, 0.85, 1]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);

  return (
    <div ref={ref} className="[perspective:1200px]">
      <motion.article
        style={
          prefersReduced
            ? undefined
            : {
                scale,
                y,
                rotateX,
                opacity,
                transformOrigin: "center top",
              }
        }
        className="grid overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:grid-cols-12"
      >
        <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-7 items-center rounded-md border border-border bg-secondary px-2 font-mono text-xs font-semibold tabular-nums text-secondary-foreground">
                {chapter.step}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-brand">
                {chapter.phase}
              </span>
            </div>

            <h3 className="mt-6 text-2xl font-semibold tracking-tight text-card-foreground sm:text-[1.75rem] sm:leading-[1.2]">
              {chapter.title}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {chapter.description}
            </p>
          </div>

          <div className="mt-8 border-t border-border/80 pt-4">
            <p className="font-mono text-xs text-muted-foreground">
              {chapter.highlight}
            </p>
          </div>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden bg-muted lg:col-span-6 lg:aspect-auto lg:min-h-[340px]">
          <motion.img
            src={chapter.imageSrc}
            alt={chapter.imageAlt}
            style={prefersReduced ? undefined : { scale: imageScale }}
            className="h-full w-full object-cover"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/25 via-transparent to-transparent"
            aria-hidden="true"
          />
        </div>
      </motion.article>
    </div>
  );
}

export function ContentDepthJourney({
  eyebrow = "Depth Journey",
  heading = "Four deliberate chapters from insight to launch",
  intro = "Scroll through each stage to see how research, structure, motion, and engineering layer together into a finished product.",
  chapters = DEFAULT_CHAPTERS,
  className = "",
}: ContentDepthJourneyProps) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <section
      className={`w-full overflow-x-clip bg-background py-20 text-foreground sm:py-28 ${className}`}
      aria-labelledby="depth-journey-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">
                {eyebrow}
              </p>
              <h2
                id="depth-journey-heading"
                className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:leading-[1.12]"
              >
                {heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {intro}
              </p>

              <ol className="mt-8 space-y-3 border-t border-border pt-6">
                {chapters.map((chapter) => (
                  <li
                    key={chapter.id}
                    className="flex items-center gap-3 text-xs sm:text-sm"
                  >
                    <span className="font-mono tabular-nums text-brand">
                      {chapter.step}
                    </span>
                    <span className="text-muted-foreground">
                      {chapter.phase}
                    </span>
                  </li>
                ))}
              </ol>

              <p className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                Scroll to advance
              </p>
            </div>
          </div>

          <div className="space-y-8 sm:space-y-12 lg:col-span-8">
            {chapters.map((chapter) => (
              <JourneyCard
                key={chapter.id}
                chapter={chapter}
                prefersReduced={prefersReduced}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContentDepthJourney;
