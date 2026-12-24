export interface SubtleQuote {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

export interface TestimonialSubtleGridProps {
  eyebrow?: string;
  heading?: string;
  quotes?: SubtleQuote[];
  className?: string;
}

const DEFAULT_QUOTES: SubtleQuote[] = [
  {
    id: "sg1",
    quote:
      "The quietest, best-proportioned component foundations we have ever brought into production. Nothing asks for attention until the content deserves it.",
    author: "Miriam Okafor",
    role: "Head of Design",
    company: "Fieldnote",
    avatar: "/media/avatars/avatar-02.webp",
  },
  {
    id: "sg2",
    quote:
      "Our landing page copy finally reads cleanly across phones, tablets, and ultra-wide monitors without a single media-query hack. Even our legal and documentation pages picked up the same visual calm overnight, turning a patchwork site into one coherent product story.",
    author: "Henrik Lind",
    role: "Principal Engineer",
    company: "Gridline",
    avatar: "/media/avatars/avatar-05.webp",
  },
  {
    id: "sg3",
    quote:
      "Zero wrapper fatigue. Paste the file, change two props, ship.",
    author: "Sonia Patel",
    role: "Frontend Lead",
    company: "Kestrel",
    avatar: "/media/avatars/avatar-07.webp",
  },
  {
    id: "sg4",
    quote:
      "We used to maintain a massive internal Figma-to-React checklist for dark mode, focus rings, and font tracking. Having every default aligned to semantic Tailwind tokens cut onboarding time for new hires dramatically.",
    author: "Pauline Mercier",
    role: "Design Systems Architect",
    company: "Cairn",
    avatar: "/media/avatars/avatar-10.webp",
  },
  {
    id: "sg5",
    quote:
      "Clean typography beats loud gradients every single time. Our enterprise prospects noticed the difference on the first call.",
    author: "Tariq Al-Sayed",
    role: "Co-founder",
    company: "Meridian",
    avatar: "/media/avatars/avatar-13.webp",
  },
  {
    id: "sg6",
    quote:
      "Replaced four outdated marketing libraries in an afternoon and dropped 70 KB of client script from our home route.",
    author: "Grace Kim",
    role: "Staff Software Engineer",
    company: "Northwind",
    avatar: "/media/avatars/avatar-14.webp",
  },
];

export function TestimonialSubtleGrid({
  eyebrow = "Kind words",
  heading = "Quietly trusted by thoughtful teams",
  quotes = DEFAULT_QUOTES,
  className = "",
}: TestimonialSubtleGridProps) {
  return (
    <section
      className={`bg-background py-24 sm:py-28 ${className}`}
      aria-labelledby="subtle-grid-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-lg">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            {eyebrow}
          </p>
          <h2
            id="subtle-grid-heading"
            className="mt-3 text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
          >
            {heading}
          </h2>
        </div>

        <div className="mt-16 columns-1 gap-x-12 md:columns-2 lg:columns-3">
          {quotes.map((item) => (
            <figure
              key={item.id}
              className="mb-14 break-inside-avoid border-t border-border pt-7"
            >
              <blockquote className="text-[0.975rem] leading-[1.7] text-foreground/90">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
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
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialSubtleGrid;
