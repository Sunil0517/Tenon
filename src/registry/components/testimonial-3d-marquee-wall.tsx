"use client";

import { useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";
import type { CSSProperties } from "react";

export interface MarqueeWallItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
}

export interface Testimonial3dMarqueeWallProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  items?: MarqueeWallItem[];
  className?: string;
}

const DEFAULT_ITEMS: MarqueeWallItem[] = [
  {
    id: "m1",
    quote:
      "We rebuilt our release review workflow over a long weekend. Every state, loading skeleton, and mobile edge case simply worked out of the box.",
    author: "Priya Natarajan",
    role: "VP of Engineering",
    company: "Kestrel Systems",
    avatar: "/media/avatars/avatar-01.webp",
    rating: 5,
  },
  {
    id: "m2",
    quote:
      "Design handoffs used to stall on micro-spacing debates. Having disciplined token defaults cut our QA loop in half.",
    author: "Tomasz Zielinski",
    role: "Principal Product Designer",
    company: "Fieldnote Labs",
    avatar: "/media/avatars/avatar-02.webp",
    rating: 5,
  },
  {
    id: "m3",
    quote:
      "Dark mode stopped feeling like a bolted-on afterthought. Contrast stays legible across dense tables and subtle marketing surfaces alike.",
    author: "Hannah Lindholm",
    role: "Staff Frontend Engineer",
    company: "Gridline Analytics",
    avatar: "/media/avatars/avatar-03.webp",
    rating: 5,
  },
  {
    id: "m4",
    quote:
      "Our marketing team launched four campaign pages in six days without pulling a single backend engineer off roadmap work.",
    author: "Devon Brooks",
    role: "Head of Growth Engineering",
    company: "Northwind Freight",
    avatar: "/media/avatars/avatar-04.webp",
    rating: 5,
  },
  {
    id: "m5",
    quote:
      "Motion feels calm and architectural rather than distracting. Reduced-motion preferences are honored cleanly without any extra plumbing.",
    author: "Mei-Ling Zhou",
    role: "Design Technologist",
    company: "Pebble Commerce",
    avatar: "/media/avatars/avatar-05.webp",
    rating: 5,
  },
  {
    id: "m6",
    quote:
      "Zero mystery wrappers or locked-in theme configs. Dropping standalone TSX directly into our repo keeps ownership completely with our team.",
    author: "Mateo Herrera",
    role: "Lead Architect",
    company: "Halcyon Cloud",
    avatar: "/media/avatars/avatar-06.webp",
    rating: 5,
  },
  {
    id: "m7",
    quote:
      "Accessibility reviews went from ten pages of blockers to zero critical findings on our customer onboarding flow.",
    author: "Amara Okafor",
    role: "Director of Product",
    company: "Cairn Health",
    avatar: "/media/avatars/avatar-07.webp",
    rating: 5,
  },
  {
    id: "m8",
    quote:
      "We swapped out a bloated UI kit and immediately shaved 94 KB off our initial JavaScript bundle while looking sharper.",
    author: "Jonas Bergstrom",
    role: "Frontend Platform Lead",
    company: "Meridian Pay",
    avatar: "/media/avatars/avatar-08.webp",
    rating: 5,
  },
  {
    id: "m9",
    quote:
      "Every section ships with realistic copy and sensible spacing. It is the closest thing to pairing with a senior design engineer.",
    author: "Nadia Al-Mansoor",
    role: "Founder",
    company: "Trellis Studio",
    avatar: "/media/avatars/avatar-09.webp",
    rating: 5,
  },
];

function ReviewCard({ item }: { item: MarqueeWallItem }) {
  return (
    <figure className="rounded-xl border border-border bg-card p-5 shadow-xs transition-colors hover:border-foreground/20">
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
      <figcaption className="mt-4 flex items-center gap-3 pt-3 border-t border-border/60">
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
            {item.role}, {item.company}
          </div>
        </div>
      </figcaption>
    </figure>
  );
}

export function Testimonial3dMarqueeWall({
  eyebrow = "Customer proof",
  heading = "Trusted by product teams that sweat the craft",
  subheading = "From seed-stage engineering leads to global platform orgs, teams rely on clean foundations that scale effortlessly.",
  items = DEFAULT_ITEMS,
  className = "",
}: Testimonial3dMarqueeWallProps) {
  const prefersReducedMotion = useReducedMotion();

  const col1 = items.filter((_, i) => i % 3 === 0);
  const col2 = items.filter((_, i) => i % 3 === 1);
  const col3 = items.filter((_, i) => i % 3 === 2);

  const columns = [
    { data: col1, duration: "34s", direction: "normal" },
    { data: col2, duration: "40s", direction: "reverse" },
    { data: col3, duration: "36s", direction: "normal" },
  ];

  return (
    <section
      className={`relative overflow-hidden bg-background py-20 sm:py-24 ${className}`}
      aria-labelledby="marquee-wall-heading"
    >
      <style>{`
        @keyframes tenon-wall-scroll {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(0, -50%, 0); }
        }
        .tenon-wall-track {
          animation: tenon-wall-scroll var(--wall-duration, 36s) linear infinite;
          animation-direction: var(--wall-direction, normal);
          will-change: transform;
        }
        .tenon-wall-column:hover .tenon-wall-track {
          animation-play-state: paused;
        }
        .tenon-wall-mask {
          -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%);
          mask-image: linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%);
        }
        @media (prefers-reduced-motion: reduce) {
          .tenon-wall-track {
            animation: none;
          }
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand">
            {eyebrow}
          </p>
          <h2
            id="marquee-wall-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {subheading}
          </p>
        </div>

        <div
          className="tenon-wall-mask relative mt-14 h-[520px] overflow-hidden rounded-2xl border border-border/70 bg-muted/30"
          style={{ perspective: "1200px" }}
        >
          <div
            className="grid h-full grid-cols-1 gap-5 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3"
            style={{
              transform: prefersReducedMotion
                ? "none"
                : "rotateX(10deg) rotateY(-4deg) rotateZ(1deg) scale(1.04)",
              transformOrigin: "center center",
            }}
          >
            {columns.map((col, colIndex) => {
              const hiddenClass =
                colIndex === 2
                  ? "hidden lg:block"
                  : colIndex === 1
                    ? "hidden md:block"
                    : "block";

              return (
                <div
                  key={colIndex}
                  className={`tenon-wall-column relative h-full overflow-hidden ${hiddenClass}`}
                >
                  <div
                    className={`flex flex-col gap-5 pb-5 ${
                      prefersReducedMotion ? "" : "tenon-wall-track"
                    }`}
                    style={
                      {
                        "--wall-duration": col.duration,
                        "--wall-direction": col.direction,
                      } as CSSProperties
                    }
                  >
                    {col.data.map((item) => (
                      <ReviewCard key={item.id} item={item} />
                    ))}
                    {!prefersReducedMotion &&
                      col.data.map((item) => (
                        <div key={`${item.id}-dup`} aria-hidden="true">
                          <ReviewCard item={item} />
                        </div>
                      ))}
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

export default Testimonial3dMarqueeWall;
