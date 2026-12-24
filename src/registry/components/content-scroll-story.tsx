"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, BookOpen, Check } from "lucide-react";

export interface StoryChapter {
  id: string;
  number: string;
  label: string;
  title: string;
  readTime: string;
  paragraphs: string[];
  callout: {
    metric: string;
    caption: string;
  };
  image: string;
  imageAlt: string;
}

export interface ContentScrollStoryProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  chapters?: StoryChapter[];
  className?: string;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const DEFAULT_CHAPTERS: StoryChapter[] = [
  {
    id: "chapter-01",
    number: "01",
    label: "Context",
    title: "Why modern product narratives lose clarity over time",
    readTime: "2 min read",
    paragraphs: [
      "As software teams ship across quarters, marketing pages accumulate stitched-together announcements, inconsistent tone, and competing visual patterns.",
      "Rebuilding around an explicit chapter cadence restores focus: readers immediately understand what changed, why it matters, and where to inspect the evidence.",
    ],
    callout: {
      metric: "42%",
      caption: "Higher scroll completion on structured multi-chapter case notes",
    },
    image: "/media/articles/article-01.webp",
    imageAlt: "Open editorial layout notebook beside minimalist desk tools",
  },
  {
    id: "chapter-02",
    number: "02",
    label: "Architecture",
    title: "Pairing generous prose measure with anchored progress",
    readTime: "3 min read",
    paragraphs: [
      "Comfortable reading columns stay near sixty-five characters per line while supporting imagery claims the wider horizontal register.",
      "A slim sticky chapter bar grounds the reader without stealing vertical space, allowing instant jumps between arguments at any moment.",
    ],
    callout: {
      metric: "65ch",
      caption: "Optimal body copy measure maintained across desktop breakpoints",
    },
    image: "/media/articles/article-02.webp",
    imageAlt: "Clean architectural workspace illuminated with angled daylight",
  },
  {
    id: "chapter-03",
    number: "03",
    label: "Evidence",
    title: "Grounding editorial claims in concrete visual artifacts",
    readTime: "2 min read",
    paragraphs: [
      "Every chapter pairs narrative claims with a framed photograph and a single quantitative takeaway so scanners and deep readers share the same story.",
      "Subtle hairline dividers keep consecutive sections distinct without forcing heavy boxed cards around every paragraph.",
    ],
    callout: {
      metric: "1:1",
      caption: "Direct pairing between narrative thesis and visual plate",
    },
    image: "/media/articles/article-03.webp",
    imageAlt: "Close-up of studio prototype swatches arranged by neutral tone",
  },
  {
    id: "chapter-04",
    number: "04",
    label: "Outcome",
    title: "A narrative system teams can republish in minutes",
    readTime: "2 min read",
    paragraphs: [
      "Because chapters are modeled as plain typed arrays, product, research, and editorial leads can update copy and photography independently.",
      "Motion reveals stay calm and respect user accessibility settings out of the box, keeping long-form reading restful on any device.",
    ],
    callout: {
      metric: "100%",
      caption: "Semantic token parity across light and dark reading surfaces",
    },
    image: "/media/articles/article-04.webp",
    imageAlt: "Finished print monograph resting on pale timber surface",
  },
];

export function ContentScrollStory({
  eyebrow = "Long-Form Story",
  heading = "Designing pages people actually finish reading",
  subtitle = "A chaptered narrative layout combining a sticky reading progress rail with calm scroll-triggered reveals.",
  chapters = DEFAULT_CHAPTERS,
  className = "",
}: ContentScrollStoryProps) {
  const storyRef = useRef<HTMLDivElement | null>(null);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion() === true;
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start start", "end end"],
  });

  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (chapters.length <= 1) return;
    const clamped = Math.max(0, Math.min(0.999, latest));
    const idx = Math.floor(clamped * chapters.length);
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  });

  const handleJump = (index: number) => {
    setActiveIndex(index);
    chapterRefs.current[index]?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      className={`relative w-full overflow-x-clip bg-background py-20 text-foreground md:py-28 ${className}`}
      aria-labelledby="scroll-story-heading"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <header className="mb-10 max-w-3xl md:mb-14">
          <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
            <BookOpen className="h-3.5 w-3.5" />
            <span>{eyebrow}</span>
          </div>
          <h2
            id="scroll-story-heading"
            className="text-3xl font-medium tracking-[-0.03em] text-balance sm:text-4xl md:text-5xl lg:text-[3.4rem]"
          >
            {heading}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {subtitle}
          </p>
        </header>

        <div ref={storyRef} className="relative">
          {/* Sticky chapter indicator bar */}
          <div className="sticky top-4 z-20 mb-12 rounded-2xl border border-border bg-background/90 px-4 py-3 shadow-sm backdrop-blur-md md:px-5">
            <div className="flex items-center justify-between gap-4">
              <nav
                className="flex flex-1 items-center gap-1.5 overflow-x-auto sm:gap-2"
                aria-label="Chapter navigation"
              >
                {chapters.map((chapter, index) => {
                  const isActive = index === activeIndex;
                  const isComplete = index < activeIndex;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => handleJump(index)}
                      aria-current={isActive ? "step" : undefined}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        isActive
                          ? "bg-foreground text-background"
                          : isComplete
                            ? "bg-muted text-foreground"
                            : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                      }`}
                    >
                      {isComplete ? (
                        <Check className="h-3 w-3" />
                      ) : (
                        <span className="font-mono text-[10px]">{chapter.number}</span>
                      )}
                      <span>{chapter.label}</span>
                    </button>
                  );
                })}
              </nav>

              <span className="hidden shrink-0 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase sm:inline">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(chapters.length).padStart(2, "0")}
              </span>
            </div>

            <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-border/70">
              <motion.div
                style={{
                  scaleX: prefersReducedMotion
                    ? (activeIndex + 1) / Math.max(chapters.length, 1)
                    : progressScaleX,
                }}
                className="h-full w-full origin-left bg-foreground"
              />
            </div>
          </div>

          {/* Animated chapter panels */}
          <div className="space-y-16 md:space-y-24">
            {chapters.map((chapter, index) => (
              <motion.article
                key={chapter.id}
                ref={(el) => {
                  chapterRefs.current[index] = el;
                }}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: prefersReducedMotion ? 0.1 : 0.65, ease: EASE_OUT }}
                className="scroll-mt-28 grid grid-cols-1 gap-8 border-t border-border pt-10 lg:grid-cols-12 lg:items-start lg:gap-12 lg:pt-14"
              >
                <div className="lg:col-span-6">
                  <div className="mb-4 flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
                    <span className="rounded-md border border-border bg-card px-2 py-0.5 text-foreground">
                      Chapter {chapter.number}
                    </span>
                    <span>{chapter.readTime}</span>
                  </div>

                  <h3 className="text-2xl font-medium tracking-[-0.025em] text-balance sm:text-3xl">
                    {chapter.title}
                  </h3>

                  <div className="mt-5 space-y-4 text-base leading-[1.75] text-muted-foreground">
                    {chapter.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx} className="max-w-[65ch]">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="mt-8 flex items-baseline gap-4 rounded-2xl border border-border bg-card px-5 py-4">
                    <span className="text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
                      {chapter.callout.metric}
                    </span>
                    <span className="text-sm leading-snug text-muted-foreground">
                      {chapter.callout.caption}
                    </span>
                  </div>

                  {index < chapters.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => handleJump(index + 1)}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span>Next: {chapters[index + 1].label}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : null}
                </div>

                <div className="lg:col-span-6">
                  <figure className="overflow-hidden rounded-3xl border border-border bg-muted">
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={chapter.image}
                        alt={chapter.imageAlt}
                        loading={index === 0 ? "eager" : "lazy"}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                      />
                    </div>
                    <figcaption className="flex items-center justify-between border-t border-border/80 bg-card px-5 py-3 text-xs text-muted-foreground">
                      <span className="font-mono tracking-[0.14em] uppercase">
                        Fig. {chapter.number}
                      </span>
                      <span>{chapter.label} study</span>
                    </figcaption>
                  </figure>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContentScrollStory;
