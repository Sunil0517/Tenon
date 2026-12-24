"use client";

import { useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";

export interface DualMarqueeQuote {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
}

export interface TestimonialDualMarqueeProps {
  eyebrow?: string;
  heading?: string;
  topRow?: DualMarqueeQuote[];
  bottomRow?: DualMarqueeQuote[];
  className?: string;
}

const DEFAULT_TOP_ROW: DualMarqueeQuote[] = [
  {
    id: "t1",
    quote:
      "Shipping dark mode across twenty marketing pages used to take weeks. Everything mapped straight onto our CSS variables on day one.",
    author: "Anika Verma",
    role: "Engineering Manager",
    company: "Kestrel",
    avatar: "/media/avatars/avatar-01.webp",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "The typographic rhythm feels calm and intentional. Our landing pages finally communicate clarity before cleverness.",
    author: "Lucas Meyer",
    role: "Creative Director",
    company: "Fieldnote",
    avatar: "/media/avatars/avatar-03.webp",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "Clean TypeScript props with zero internal imports made onboarding every junior dev onto our site repo effortless.",
    author: "Sofia Alvarez",
    role: "Staff Engineer",
    company: "Gridline",
    avatar: "/media/avatars/avatar-06.webp",
    rating: 5,
  },
  {
    id: "t4",
    quote:
      "Our conversion audit highlighted the proof sections immediately—scannable quotes, honest metadata, zero fluff.",
    author: "Benji Park",
    role: "Product Lead",
    company: "Northwind",
    avatar: "/media/avatars/avatar-09.webp",
    rating: 5,
  },
];

const DEFAULT_BOTTOM_ROW: DualMarqueeQuote[] = [
  {
    id: "b1",
    quote:
      "Hover-to-pause feels natural and butter-smooth. Even on lower-power laptops the animations stay locked at sixty frames.",
    author: "Ingrid Solberg",
    role: "UI Architect",
    company: "Pebble",
    avatar: "/media/avatars/avatar-12.webp",
    rating: 5,
  },
  {
    id: "b2",
    quote:
      "We moved off a heavy visual builder to pure Next.js App Router and cut our Lighthouse LCP in half.",
    author: "Tariq Hassan",
    role: "CTO",
    company: "Halcyon",
    avatar: "/media/avatars/avatar-13.webp",
    rating: 5,
  },
  {
    id: "b3",
    quote:
      "Finally a component collection that treats spacing and border hairlines as first-class design decisions.",
    author: "Camille Laurent",
    role: "Lead Designer",
    company: "Cairn",
    avatar: "/media/avatars/avatar-15.webp",
    rating: 5,
  },
  {
    id: "b4",
    quote:
      "Copied the testimonial row, swapped in our customer quotes, and merged the PR before lunch. Zero friction.",
    author: "David Chen",
    role: "Frontend Lead",
    company: "Meridian",
    avatar: "/media/avatars/avatar-16.webp",
    rating: 5,
  },
];

function MarqueeCard({ item }: { item: DualMarqueeQuote }) {
  return (
    <figure className="w-[320px] shrink-0 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/20 sm:w-[370px]">
      <div className="mb-3 flex items-center gap-0.5 text-brand" aria-label={`${item.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, idx) => (
          <Star
            key={idx}
            className={`h-3.5 w-3.5 ${
              idx < item.rating ? "fill-current" : "text-muted-foreground/30"
            }`}
            aria-hidden="true"
          />
        ))}
      </div>
      <blockquote className="text-sm leading-relaxed text-card-foreground">
        &ldquo;{item.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <img
          src={item.avatar}
          alt={item.author}
          className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-border"
        />
        <div className="min-w-0">
          <div className="truncate text-sm font-medium text-foreground">
            {item.author}
          </div>
          <div className="truncate text-xs text-muted-foreground">
            {item.role} &middot; {item.company}
          </div>
        </div>
      </figcaption>
    </figure>
  );
}

export function TestimonialDualMarquee({
  eyebrow = "Wall of proof",
  heading = "Hear from teams shipping faster every week",
  topRow = DEFAULT_TOP_ROW,
  bottomRow = DEFAULT_BOTTOM_ROW,
  className = "",
}: TestimonialDualMarqueeProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className={`overflow-hidden bg-background py-20 sm:py-24 ${className}`}
      aria-labelledby="dual-marquee-heading"
    >
      <style>{`
        @keyframes tenon-dual-left {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes tenon-dual-right {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .tenon-dual-track-left {
          animation: tenon-dual-left 42s linear infinite;
          will-change: transform;
        }
        .tenon-dual-track-right {
          animation: tenon-dual-right 46s linear infinite;
          will-change: transform;
        }
        .tenon-dual-row:hover .tenon-dual-track-left,
        .tenon-dual-row:hover .tenon-dual-track-right {
          animation-play-state: paused;
        }
        .tenon-dual-mask {
          -webkit-mask-image: linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%);
          mask-image: linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%);
        }
        @media (prefers-reduced-motion: reduce) {
          .tenon-dual-track-left,
          .tenon-dual-track-right {
            animation: none;
          }
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-6 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand">
          {eyebrow}
        </p>
        <h2
          id="dual-marquee-heading"
          className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
        >
          {heading}
        </h2>
      </div>

      <div className="tenon-dual-mask mt-12 space-y-5">
        {/* Row 1: Leftward */}
        <div className="tenon-dual-row flex overflow-hidden">
          <div
            className={`flex gap-5 pr-5 ${
              prefersReducedMotion
                ? "mx-auto flex-wrap justify-center"
                : "tenon-dual-track-left w-max"
            }`}
          >
            {topRow.map((item) => (
              <MarqueeCard key={item.id} item={item} />
            ))}
            {!prefersReducedMotion &&
              topRow.map((item) => (
                <div key={`${item.id}-dup`} aria-hidden="true">
                  <MarqueeCard item={item} />
                </div>
              ))}
          </div>
        </div>

        {/* Row 2: Rightward */}
        <div className="tenon-dual-row flex overflow-hidden">
          <div
            className={`flex gap-5 pr-5 ${
              prefersReducedMotion
                ? "mx-auto flex-wrap justify-center"
                : "tenon-dual-track-right w-max"
            }`}
          >
            {bottomRow.map((item) => (
              <MarqueeCard key={item.id} item={item} />
            ))}
            {!prefersReducedMotion &&
              bottomRow.map((item) => (
                <div key={`${item.id}-dup`} aria-hidden="true">
                  <MarqueeCard item={item} />
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialDualMarquee;
