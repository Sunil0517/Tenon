"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";

export interface ScrollShowcaseCard {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
}

export interface HeroScrollShowcaseProps {
  badge?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  cards?: ScrollShowcaseCard[];
}

const DEFAULT_CARDS: ScrollShowcaseCard[] = [
  {
    id: "briefs",
    eyebrow: "01 · Decision Briefs",
    title: "Capture context before the meeting starts.",
    summary: "Structured memos keep product bets, trade-offs, and open questions linked inside a calm reading column.",
    imageSrc: "/media/heroes/hero-02.webp",
    imageAlt: "Canopy workspace decision brief layout preview",
  },
  {
    id: "reviews",
    eyebrow: "02 · Async Reviews",
    title: "Comment on exact paragraphs, not status threads.",
    summary: "Turn noisy chat debates into resolved inline annotations with automatic owner sign-off.",
    imageSrc: "/media/heroes/hero-04.webp",
    imageAlt: "Canopy asynchronous document review interface preview",
  },
  {
    id: "archive",
    eyebrow: "03 · Living Archive",
    title: "Search every shipped rationale in milliseconds.",
    summary: "New teammates onboard straight from indexed architectural notes and verified release retrospectives.",
    imageSrc: "/media/heroes/hero-06.webp",
    imageAlt: "Canopy searchable workspace archive interface preview",
  },
];

function RisingShowcaseCard({
  card,
  index,
  scrollYProgress,
  reducedMotion,
}: {
  card: ScrollShowcaseCard;
  index: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  reducedMotion: boolean | null;
}) {
  const y = useTransform(scrollYProgress, [0, 1], [36 + index * 24, -18 - index * 12]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 0.99]);

  return (
    <motion.article
      style={reducedMotion ? undefined : { y, scale }}
      className="overflow-hidden rounded-3xl border border-border bg-card shadow-[0_24px_70px_-32px_rgba(15,17,21,0.22)] dark:shadow-[0_24px_70px_-32px_rgba(0,0,0,0.82)]"
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
        <img
          src={card.imageSrc}
          alt={card.imageAlt}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="p-6">
        <p className="font-mono text-[11px] font-medium tracking-wider text-brand">
          {card.eyebrow}
        </p>
        <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
          {card.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {card.summary}
        </p>
      </div>
    </motion.article>
  );
}

export function HeroScrollShowcase({
  badge = "Canopy Workspace",
  headline = "Write calmly. Review together. Ship without thrash.",
  description = "A quiet document operating system designed for product teams that value clear written thinking over endless calendar holds.",
  primaryCtaLabel = "Create workspace",
  primaryCtaHref = "#create",
  secondaryCtaLabel = "See templates",
  secondaryCtaHref = "#templates",
  cards = DEFAULT_CARDS,
}: HeroScrollShowcaseProps) {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const progressScale = useTransform(scrollYProgress, [0, 1], [0.12, 1]);

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-x-clip bg-background text-foreground"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-16 sm:px-10 sm:py-24 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* Sticky Left Intro Column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
              <BookOpen className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              <span>{badge}</span>
            </div>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-5xl">
              {headline}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={primaryCtaHref}
                className="group inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                {primaryCtaLabel}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={secondaryCtaHref}
                className="inline-flex items-center rounded-lg border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                {secondaryCtaLabel}
              </a>
            </div>

            {/* Scroll Progress Indicator */}
            <div className="mt-10 hidden max-w-xs lg:block">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                <span>Scroll tour</span>
                <span>01 — 0{cards.length}</span>
              </div>
              <div className="mt-2 h-px w-full overflow-hidden bg-border">
                <motion.div
                  style={
                    prefersReducedMotion
                      ? { scaleX: 1, transformOrigin: "left center" }
                      : { scaleX: progressScale, transformOrigin: "left center" }
                  }
                  className="h-full w-full bg-brand"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Rising Stacked Preview Cards */}
        <div className="space-y-8 lg:col-span-7 lg:py-6">
          {cards.map((card, index) => (
            <RisingShowcaseCard
              key={card.id}
              card={card}
              index={index}
              scrollYProgress={scrollYProgress}
              reducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroScrollShowcase;
