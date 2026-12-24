export interface SideBySideQuote {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatarSrc: string;
  logoSrc: string;
  logoAlt: string;
}

export interface TestimonialSideBySideProps {
  eyebrow?: string;
  quotes?: [SideBySideQuote, SideBySideQuote] | SideBySideQuote[];
  className?: string;
}

const DEFAULT_QUOTES: SideBySideQuote[] = [
  {
    id: "q1",
    quote:
      "Adopting one well-structured component baseline eliminated endless visual debates across our three product squads. What used to take a full sprint of polish now lands cleanly in the first pull request.",
    author: "Nadia Benali",
    role: "Chief Technology Officer",
    company: "Trellis",
    avatarSrc: "/media/avatars/avatar-05.webp",
    logoSrc: "/media/logos/trellis.svg",
    logoAlt: "Trellis",
  },
  {
    id: "q2",
    quote:
      "Our board specifically called out the clarity of our redesigned platform and pricing pages. Quiet typography, sharp contrast, and effortless dark-mode parity make the entire product feel far more mature.",
    author: "Martin Lindner",
    role: "VP of Product",
    company: "Quarry",
    avatarSrc: "/media/avatars/avatar-12.webp",
    logoSrc: "/media/logos/quarry.svg",
    logoAlt: "Quarry",
  },
];

export function TestimonialSideBySide({
  eyebrow,
  quotes = DEFAULT_QUOTES,
  className = "",
}: TestimonialSideBySideProps) {
  const pair = quotes.slice(0, 2);

  return (
    <section
      className={`border-y border-border bg-background py-20 sm:py-24 ${className}`}
      aria-label="Executive customer testimonials"
    >
      <div className="mx-auto max-w-6xl px-6">
        {eyebrow && (
          <p className="mb-10 text-xs font-medium uppercase tracking-[0.18em] text-brand">
            {eyebrow}
          </p>
        )}

        <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
          {pair.map((item, idx) => (
            <figure
              key={item.id}
              className={`flex flex-col justify-between ${
                idx === 0
                  ? "pb-12 md:pb-0 md:pr-12 lg:pr-16"
                  : "pt-12 md:pt-0 md:pl-12 lg:pl-16"
              }`}
            >
              <div>
                <img
                  src={item.logoSrc}
                  alt={item.logoAlt}
                  className="mb-8 h-6 w-auto opacity-85 dark:invert"
                />
                <blockquote className="text-lg leading-[1.6] tracking-tight text-foreground sm:text-xl">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-10 flex items-center gap-3.5">
                <img
                  src={item.avatarSrc}
                  alt={item.author}
                  className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-border"
                />
                <div>
                  <div className="text-sm font-semibold text-foreground">
                    {item.author}
                  </div>
                  <div className="text-sm text-muted-foreground">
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

export default TestimonialSideBySide;
