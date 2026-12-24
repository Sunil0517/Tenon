import { ArrowRight, CheckCircle2 } from "lucide-react";

export interface CtaSplitImageProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  highlights?: string[];
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageCaption?: string;
  className?: string;
}

const DEFAULT_HIGHLIGHTS = [
  "Guided onboarding completed in a single afternoon",
  "Dedicated solutions engineer for enterprise rollouts",
];

export function CtaSplitImage({
  eyebrow = "Schedule a Walkthrough",
  heading = "Bring your design and engineering teams onto the same grid.",
  description = "See how modern product groups structure shared systems, accelerate release cycles, and eliminate UI drift across every customer surface.",
  highlights = DEFAULT_HIGHLIGHTS,
  primaryCtaLabel = "Book a live session",
  primaryCtaHref = "#book",
  secondaryCtaLabel = "View pricing",
  secondaryCtaHref = "#pricing",
  imageSrc = "/media/features/feature-05.webp",
  imageAlt = "Modern studio office space with warm wood paneling and indoor plants",
  imageCaption = "Studio operations · Direct team onboarding",
  className = "",
}: CtaSplitImageProps) {
  return (
    <section
      aria-labelledby="cta-split-image-heading"
      className={`w-full bg-background py-16 text-foreground md:py-24 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="overflow-hidden rounded-3xl border border-border bg-card">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left Copy Column */}
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-7 lg:p-14">
              <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
                {eyebrow}
              </p>
              <h2
                id="cta-split-image-heading"
                className="text-balance text-3xl font-semibold tracking-tight text-card-foreground sm:text-4xl"
              >
                {heading}
              </h2>
              <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
                {description}
              </p>

              <ul className="mt-6 space-y-2.5">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-card-foreground/90"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={primaryCtaHref}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                >
                  {primaryCtaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={secondaryCtaHref}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-background px-6 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {secondaryCtaLabel}
                </a>
              </div>
            </div>

            {/* Right Image Column */}
            <div className="p-4 pt-0 sm:p-6 sm:pt-0 lg:col-span-5 lg:p-6 lg:pl-0">
              <figure className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-border bg-muted lg:min-h-full">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  className="h-full w-full object-cover"
                />
                {imageCaption && (
                  <figcaption className="absolute inset-x-3 bottom-3 rounded-xl border border-white/15 bg-black/55 px-3.5 py-2 font-mono text-[11px] text-white backdrop-blur-md">
                    {imageCaption}
                  </figcaption>
                )}
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CtaSplitImage;
