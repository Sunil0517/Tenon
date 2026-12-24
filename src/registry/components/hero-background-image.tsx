import { ArrowUpRight } from "lucide-react";

export interface HeroBackgroundImageProps {
  eyebrow?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  backgroundSrc?: string;
  backgroundAlt?: string;
  metaLeft?: string;
  metaCenter?: string;
  metaRight?: string;
}

export function HeroBackgroundImage({
  eyebrow = "Northwind Acoustic Optics",
  headline = "Clarity engineered across light, glass, and silence.",
  description = "We fabricate laminated optical baffles and architectural glass systems calibrated for concert halls, research labs, and quiet civic interiors.",
  primaryCtaLabel = "Request specification",
  primaryCtaHref = "#spec",
  secondaryCtaLabel = "Explore installations",
  secondaryCtaHref = "#installations",
  backgroundSrc = "/media/heroes/hero-glass-prism.jpg",
  backgroundAlt = "Dark translucent smoked glass wave sculpture illuminated by subtle indigo rim light",
  metaLeft = "ISO 3382 Certified",
  metaCenter = "Zurich · Montreal",
  metaRight = "Lead Time: 8 Weeks",
}: HeroBackgroundImageProps) {
  return (
    <section className="relative flex min-h-[640px] w-full flex-col justify-between overflow-hidden bg-zinc-950 text-white sm:min-h-[700px]">
      {/* Full-bleed Backdrop Photograph */}
      <img
        src={backgroundSrc}
        alt={backgroundAlt}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Multi-stop Contrast Scrim */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/80"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent_0%,rgba(0,0,0,0.45)_85%)]"
        aria-hidden="true"
      />

      {/* Spacer for Balanced Vertical Centering */}
      <div className="relative z-10 h-12" aria-hidden="true" />

      {/* Centered Hero Copy */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 py-16 text-center sm:px-10">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-widest text-white/90 uppercase backdrop-blur-md">
          {eyebrow}
        </p>

        <h1 className="mt-7 text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.25rem]">
          {headline}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-200 sm:text-lg">
          {description}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href={primaryCtaHref}
            className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
          >
            {primaryCtaLabel}
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
          <a
            href={secondaryCtaHref}
            className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20"
          >
            {secondaryCtaLabel}
          </a>
        </div>
      </div>

      {/* Bottom Hairline Metadata Strip */}
      <div className="relative z-10 border-t border-white/15 bg-black/25 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 text-xs tracking-wide text-zinc-300 uppercase sm:px-10 lg:px-12">
          <span>{metaLeft}</span>
          <span className="hidden sm:inline">{metaCenter}</span>
          <span className="font-mono">{metaRight}</span>
        </div>
      </div>
    </section>
  );
}

export default HeroBackgroundImage;
