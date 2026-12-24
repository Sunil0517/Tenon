"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

export interface FeatureCarouselCard {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href?: string;
  ctaLabel?: string;
}

export interface FeatureCardCarouselProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  cards?: FeatureCarouselCard[];
  className?: string;
}

const DEFAULT_CARDS: FeatureCarouselCard[] = [
  {
    id: "workspace",
    tag: "Collaboration",
    title: "Shared workspaces with live cursors",
    description:
      "Draft specs, comment on layout revisions, and resolve product decisions directly inside the same view.",
    image: "/media/features/feature-01.webp",
    imageAlt: "Team collaborating inside a shared digital workspace",
    href: "#workspace",
    ctaLabel: "Explore workspaces",
  },
  {
    id: "automation",
    tag: "Automation",
    title: "Visual rules without brittle glue code",
    description:
      "Route approvals, enrich records, and send notifications with versioned workflows your whole team can read.",
    image: "/media/features/feature-02.webp",
    imageAlt: "Automated workflow board organizing project tasks",
    href: "#automation",
    ctaLabel: "See workflow rules",
  },
  {
    id: "insights",
    tag: "Analytics",
    title: "Real-time cohort and funnel signals",
    description:
      "Spot activation drop-offs and measure feature adoption minutes after shipping a release.",
    image: "/media/features/feature-03.webp",
    imageAlt: "Clean analytics workstation displaying product trends",
    href: "#insights",
    ctaLabel: "Inspect metrics",
  },
  {
    id: "governance",
    tag: "Security",
    title: "Policy-driven access across teams",
    description:
      "Assign scoped roles, enforce SSO, and export immutable audit histories whenever compliance asks.",
    image: "/media/features/feature-04.webp",
    imageAlt: "Minimal studio environment representing secure systems",
    href: "#governance",
    ctaLabel: "Review controls",
  },
  {
    id: "delivery",
    tag: "Performance",
    title: "Instant previews for every pull request",
    description:
      "Share live staging builds automatically so stakeholders validate responsive polish before merge.",
    image: "/media/features/feature-05.webp",
    imageAlt: "Developer reviewing responsive web previews on a display",
    href: "#delivery",
    ctaLabel: "Learn about previews",
  },
];

export function FeatureCardCarousel({
  eyebrow = "Product Tour",
  heading = "Built for every stage of shipping",
  subheading = "Swipe or step through the capabilities teams rely on from first prototype to global rollout.",
  cards = DEFAULT_CARDS,
  className = "",
}: FeatureCardCarouselProps) {
  const scrollerRef = React.useRef<HTMLDivElement>(null);
  const [progress, setProgress] = React.useState(0);
  const [canPrev, setCanPrev] = React.useState(false);
  const [canNext, setCanNext] = React.useState(true);

  const safeCards = cards.length > 0 ? cards : DEFAULT_CARDS;

  const updateScrollState = React.useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    if (maxScroll <= 1) {
      setProgress(100);
      setCanPrev(false);
      setCanNext(false);
      return;
    }
    const ratio = Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
    setProgress(Math.round(ratio * 100));
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);
  }, []);

  React.useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const raf = requestAnimationFrame(updateScrollState);
    const onResize = () => updateScrollState();
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [updateScrollState, safeCards.length]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>("[data-carousel-card]");
    const step = firstCard ? firstCard.offsetWidth + 24 : el.clientWidth * 0.8;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: direction * step,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <section
      className={`w-full overflow-hidden bg-background py-20 text-foreground md:py-28 ${className}`.trim()}
      aria-label={heading}
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header + Controls */}
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="mb-3 font-mono text-xs font-medium tracking-wider text-brand uppercase">
              {eyebrow}
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {subheading}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label="Scroll to previous card"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label="Scroll to next card"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Snap-scrolling Track */}
        <div
          ref={scrollerRef}
          onScroll={updateScrollState}
          role="region"
          aria-roledescription="carousel"
          aria-label={heading}
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              scrollByCard(-1);
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              scrollByCard(1);
            }
          }}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          {safeCards.map((card, index) => (
            <article
              key={card.id}
              data-carousel-card
              className="group flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-colors hover:border-foreground/25 sm:w-[62%] lg:w-[36%]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-muted">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 rounded-full border border-border/80 bg-background/90 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-foreground uppercase backdrop-blur-sm">
                  {String(index + 1).padStart(2, "0")} · {card.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {card.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {card.description}
                </p>

                {card.href && card.ctaLabel && (
                  <a
                    href={card.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="mt-6 flex items-center gap-4">
          <div
            className="relative h-1 flex-1 overflow-hidden rounded-full bg-secondary"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            aria-label="Carousel scroll progress"
          >
            <div
              className="h-full rounded-full bg-brand transition-[width] duration-150 ease-out motion-reduce:transition-none"
              style={{ width: `${Math.max(12, progress)}%` }}
            />
          </div>
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            {String(progress).padStart(3, "0")}%
          </span>
        </div>
      </div>
    </section>
  );
}

export default FeatureCardCarousel;
