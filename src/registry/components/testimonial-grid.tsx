import { Star } from "lucide-react";

export interface GridTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
}

export interface TestimonialGridProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  items?: GridTestimonial[];
  className?: string;
}

const DEFAULT_ITEMS: GridTestimonial[] = [
  {
    id: "g1",
    quote:
      "Every card aligns to the pixel even when product teams paste longer quotes. Our marketing layout finally stays disciplined across releases.",
    author: "Rachel Okonkwo",
    role: "Director of Design",
    company: "Northwind",
    avatar: "/media/avatars/avatar-04.webp",
    rating: 5,
  },
  {
    id: "g2",
    quote:
      "We replaced six ad-hoc review blocks with this single Server Component grid and immediately eliminated unnecessary client hydration.",
    author: "Henrik Dahl",
    role: "Principal Engineer",
    company: "Cairn",
    avatar: "/media/avatars/avatar-07.webp",
    rating: 5,
  },
  {
    id: "g3",
    quote:
      "Hairline borders and calm typography let our customer logos and actual results breathe instead of shouting for attention.",
    author: "Yuki Tanabe",
    role: "VP of Marketing",
    company: "Kestrel",
    avatar: "/media/avatars/avatar-10.webp",
    rating: 5,
  },
  {
    id: "g4",
    quote:
      "Semantic tokens mean switching between our crisp light docs theme and dark launch theme requires literally zero conditional styling.",
    author: "Gabriel Santos",
    role: "Staff Frontend Dev",
    company: "Pebble",
    avatar: "/media/avatars/avatar-12.webp",
    rating: 5,
  },
  {
    id: "g5",
    quote:
      "Enterprise buyers read reviews closely during evaluation. Presenting verified roles alongside crisp star ratings increased demo conversion.",
    author: "Farah Haddad",
    role: "Head of Revenue Ops",
    company: "Quarry",
    avatar: "/media/avatars/avatar-14.webp",
    rating: 5,
  },
  {
    id: "g6",
    quote:
      "Zero external dependencies beyond icons, clean TypeScript interfaces, and instant readability for anyone reviewing a pull request.",
    author: "Owen McAllister",
    role: "Platform Architect",
    company: "Meridian",
    avatar: "/media/avatars/avatar-16.webp",
    rating: 5,
  },
];

export function TestimonialGrid({
  eyebrow = "Customer reviews",
  heading = "Consistently rated five stars by shipping teams",
  subheading = "Real feedback from engineering leaders, designers, and operators using our platform in production every day.",
  items = DEFAULT_ITEMS,
  className = "",
}: TestimonialGridProps) {
  return (
    <section
      className={`bg-background py-20 sm:py-24 ${className}`}
      aria-labelledby="testimonial-grid-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand">
            {eyebrow}
          </p>
          <h2
            id="testimonial-grid-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {subheading}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between bg-card p-7 transition-colors hover:bg-muted/30"
            >
              <div>
                <div
                  className="mb-4 flex items-center gap-0.5 text-brand"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-3.5 w-3.5 ${
                        idx < item.rating
                          ? "fill-current"
                          : "text-muted-foreground/30"
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="text-sm leading-relaxed text-card-foreground">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-7 flex items-center gap-3">
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-border"
                />
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-foreground">
                    {item.author}
                  </div>
                  <div className="truncate text-xs text-muted-foreground">
                    {item.role}, {item.company}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialGrid;
