"use client";

import { useReducedMotion } from "framer-motion";
import { BadgeCheck, Star } from "lucide-react";

export interface TickerReview {
  id: string;
  quote: string;
  author: string;
  source: string;
  rating: number;
  avatar: string;
}

export interface TestimonialReviewMarqueeProps {
  summaryRating?: string;
  summaryText?: string;
  reviews?: TickerReview[];
  className?: string;
}

const DEFAULT_REVIEWS: TickerReview[] = [
  {
    id: "r1",
    quote: "Cut our UI sprint time nearly in half.",
    author: "Leila Farahani",
    source: "Verified Review",
    rating: 5,
    avatar: "/media/avatars/avatar-02.webp",
  },
  {
    id: "r2",
    quote: "Best dark-mode contrast defaults we have used.",
    author: "Soren Lind",
    source: "Design Ops",
    rating: 5,
    avatar: "/media/avatars/avatar-04.webp",
  },
  {
    id: "r3",
    quote: "Zero lock-in, clean standalone TSX files.",
    author: "Carmen Ortiz",
    source: "Platform Team",
    rating: 5,
    avatar: "/media/avatars/avatar-05.webp",
  },
  {
    id: "r4",
    quote: "Accessibility audits passed on the first run.",
    author: "Ethan Gallagher",
    source: "Product Survey",
    rating: 5,
    avatar: "/media/avatars/avatar-07.webp",
  },
  {
    id: "r5",
    quote: "Calm motion that actually respects reduced-motion.",
    author: "Haruka Sato",
    source: "Verified Review",
    rating: 5,
    avatar: "/media/avatars/avatar-08.webp",
  },
  {
    id: "r6",
    quote: "Marketing ships pages without waiting on eng.",
    author: "Kofi Mensah",
    source: "Growth Lead",
    rating: 5,
    avatar: "/media/avatars/avatar-10.webp",
  },
  {
    id: "r7",
    quote: "Tiny bundle footprint, crisp responsive scaling.",
    author: "Freya Nielsen",
    source: "Verified Review",
    rating: 5,
    avatar: "/media/avatars/avatar-11.webp",
  },
  {
    id: "r8",
    quote: "Every spacing decision feels deeply intentional.",
    author: "Rafael Costa",
    source: "Design Systems",
    rating: 5,
    avatar: "/media/avatars/avatar-14.webp",
  },
];

function ReviewPill({ review }: { review: TickerReview }) {
  return (
    <div className="flex shrink-0 items-center gap-3.5 rounded-full border border-border bg-card py-2 pl-2.5 pr-5 shadow-xs transition-colors hover:border-foreground/25">
      <img
        src={review.avatar}
        alt={review.author}
        className="h-8 w-8 shrink-0 rounded-full object-cover ring-1 ring-border"
      />
      <div className="flex items-center gap-2.5">
        <span
          className="inline-flex items-center gap-0.5 text-brand"
          aria-label={`${review.rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star
              key={idx}
              className={`h-3 w-3 ${
                idx < review.rating ? "fill-current" : "text-muted-foreground/30"
              }`}
              aria-hidden="true"
            />
          ))}
        </span>
        <span className="whitespace-nowrap text-sm font-medium text-foreground">
          &ldquo;{review.quote}&rdquo;
        </span>
        <span className="h-3 w-px bg-border" aria-hidden="true" />
        <span className="whitespace-nowrap text-xs text-muted-foreground">
          {review.author}
        </span>
        <span className="hidden items-center gap-1 whitespace-nowrap rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground sm:inline-flex">
          <BadgeCheck className="h-3 w-3 text-brand" aria-hidden="true" />
          {review.source}
        </span>
      </div>
    </div>
  );
}

export function TestimonialReviewMarquee({
  summaryRating = "4.9 / 5",
  summaryText = "from 1,200+ verified customer reviews",
  reviews = DEFAULT_REVIEWS,
  className = "",
}: TestimonialReviewMarqueeProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className={`overflow-hidden border-y border-border bg-background py-10 ${className}`}
      aria-label="Verified customer review ticker"
    >
      <style>{`
        @keyframes tenon-ticker-scroll {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .tenon-ticker-track {
          animation: tenon-ticker-scroll 48s linear infinite;
          will-change: transform;
        }
        .tenon-ticker-shell:hover .tenon-ticker-track {
          animation-play-state: paused;
        }
        .tenon-ticker-mask {
          -webkit-mask-image: linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%);
          mask-image: linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%);
        }
        @media (prefers-reduced-motion: reduce) {
          .tenon-ticker-track {
            animation: none;
          }
        }
      `}</style>

      <div className="mx-auto mb-6 flex max-w-6xl flex-wrap items-center justify-center gap-2.5 px-6 text-center text-sm">
        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/60 px-2.5 py-0.5 text-xs font-semibold text-foreground tabular-nums">
          <Star className="h-3 w-3 fill-brand text-brand" aria-hidden="true" />
          {summaryRating}
        </span>
        <span className="text-muted-foreground">{summaryText}</span>
      </div>

      <div className="tenon-ticker-shell tenon-ticker-mask flex overflow-hidden">
        <div
          className={`flex gap-3.5 pr-3.5 ${
            prefersReducedMotion
              ? "mx-auto flex-wrap justify-center px-6"
              : "tenon-ticker-track w-max"
          }`}
        >
          {reviews.map((review) => (
            <ReviewPill key={review.id} review={review} />
          ))}
          {!prefersReducedMotion &&
            reviews.map((review) => (
              <div key={`${review.id}-dup`} aria-hidden="true">
                <ReviewPill review={review} />
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialReviewMarquee;
