import type { ComponentType } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Compass,
  Layers,
  ShieldCheck,
} from "lucide-react";

export type StickyCardIcon = "layers" | "shield" | "clock" | "compass";

export interface StickyFeatureCard {
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
  highlights: string[];
  icon: StickyCardIcon;
  image?: string;
  imageAlt?: string;
}

export interface ContentStickyDefaultProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  principles?: string[];
  ctaLabel?: string;
  ctaHref?: string;
  cards?: StickyFeatureCard[];
  className?: string;
}

const ICON_MAP: Record<StickyCardIcon, ComponentType<{ className?: string }>> = {
  layers: Layers,
  shield: ShieldCheck,
  clock: Clock,
  compass: Compass,
};

const DEFAULT_PRINCIPLES = [
  "Zero client JavaScript required for instant paint",
  "Balanced 12-column sticky reading cadence",
  "Full light and dark mode token compliance",
];

const DEFAULT_CARDS: StickyFeatureCard[] = [
  {
    id: "card-01",
    number: "01",
    label: "Foundation",
    title: "Modular sections built on predictable spacing scales",
    description:
      "Every editorial card shares identical outer radii, border weights, and typographic baselines so pages stay harmonious as content teams iterate.",
    highlights: ["Consistent 4px rhythm", "Fluid container padding"],
    icon: "layers",
    image: "/media/features/feature-07.webp",
    imageAlt: "Clean structured interface grid preview on neutral backdrop",
  },
  {
    id: "card-02",
    number: "02",
    label: "Reliability",
    title: "Accessible semantics before visual ornamentation",
    description:
      "Clear heading hierarchies, high-contrast metadata labels, and native anchor focus rings guarantee legibility across assistive tools and displays.",
    highlights: ["WCAG AA ink contrast", "Logical DOM reading order"],
    icon: "shield",
  },
  {
    id: "card-03",
    number: "03",
    label: "Presentation",
    title: "Framed photography paired with concise prose",
    description:
      "Supporting imagery lives inside crisp aspect-locked frames that avoid layout shift while keeping narrative statements uncluttered.",
    highlights: ["Intrinsic aspect ratios", "Balanced dark-mode scrims"],
    icon: "compass",
    image: "/media/features/feature-08.webp",
    imageAlt: "Editorial software presentation layered on matte surface",
  },
  {
    id: "card-04",
    number: "04",
    label: "Velocity",
    title: "Copy-paste architecture ready for production shipping",
    description:
      "No hidden context providers or build-time magic. Drop the section straight into a server-rendered route and adapt typed props in minutes.",
    highlights: ["Server Component safe", "Zero runtime bundle cost"],
    icon: "clock",
    image: "/media/portfolios/portfolio-06.webp",
    imageAlt: "Minimal studio workspace composition captured in daylight",
  },
];

export function ContentStickyDefault({
  eyebrow = "Editorial Architecture",
  heading = "Anchor your core argument while evidence unfolds beside it",
  description = "A calm two-column Server Component layout pairing a sticky narrative introduction with cleanly stacked feature plates—engineered for zero client overhead.",
  principles = DEFAULT_PRINCIPLES,
  ctaLabel = "Explore specifications",
  ctaHref = "#specifications",
  cards = DEFAULT_CARDS,
  className = "",
}: ContentStickyDefaultProps) {
  return (
    <section
      className={`relative w-full overflow-x-clip bg-background py-20 text-foreground md:py-28 ${className}`}
      aria-labelledby="sticky-default-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky left narrative column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
            <p className="mb-4 font-mono text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
              {eyebrow}
            </p>
            <h2
              id="sticky-default-heading"
              className="text-3xl font-medium tracking-[-0.03em] text-balance sm:text-4xl md:text-[2.75rem] md:leading-[1.12]"
            >
              {heading}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
              {description}
            </p>

            <ul className="mt-8 space-y-3 border-t border-border pt-7">
              {principles.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-foreground/90">
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {ctaLabel && ctaHref ? (
              <div className="mt-9">
                <a
                  href={ctaHref}
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            ) : null}
          </div>

          {/* Right stacked editorial cards */}
          <div className="space-y-6 lg:col-span-7 md:space-y-8">
            {cards.map((card) => {
              const Icon = ICON_MAP[card.icon];
              return (
                <article
                  key={card.id}
                  className="overflow-hidden rounded-3xl border border-border bg-card transition-colors hover:border-foreground/20"
                >
                  {card.image ? (
                    <div className="aspect-[16/9] w-full overflow-hidden border-b border-border bg-muted">
                      <img
                        src={card.image}
                        alt={card.imageAlt ?? card.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : null}

                  <div className="p-7 md:p-9">
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-background text-foreground">
                          <Icon className="h-4 w-4 stroke-[1.75]" />
                        </span>
                        <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
                          {card.label}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">
                        {card.number}
                      </span>
                    </div>

                    <h3 className="text-xl font-medium tracking-[-0.02em] text-balance sm:text-2xl">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {card.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2 border-t border-border/80 pt-5">
                      {card.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-foreground/85"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContentStickyDefault;
