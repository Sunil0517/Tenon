import { ArrowRight, Sparkles } from "lucide-react";

export interface HeroGradientDefaultProps {
  badgeText?: string;
  badgeLabel?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  previewImageSrc?: string;
  previewImageAlt?: string;
  frameTitle?: string;
}

export function HeroGradientDefault({
  badgeText = "New",
  badgeLabel = "Fieldnote 2.4 introduces cited synthesis boards",
  headline = "Turn scattered research into decisions your team trusts.",
  description = "Aggregate customer interviews, support threads, and product telemetry in one structured workspace where every takeaway links back to its source.",
  primaryCtaLabel = "Start free trial",
  primaryCtaHref = "#signup",
  secondaryCtaLabel = "Watch 2-min demo",
  secondaryCtaHref = "#demo",
  previewImageSrc = "/media/features/analytics-dashboard.svg",
  previewImageAlt = "Fieldnote analytics dashboard displaying KPIs, expansion trends, and segment breakdown",
  frameTitle = "app.fieldnote.studio / overview",
}: HeroGradientDefaultProps) {
  return (
    <section className="relative w-full overflow-hidden bg-background text-foreground">
      {/* Subtle Brand Radial Backdrop */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-5%,color-mix(in_srgb,var(--brand)_18%,transparent),transparent_72%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] [background-image:linear-gradient(to_right,color-mix(in_srgb,var(--border)_45%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--border)_45%,transparent)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_65%_65%_at_50%_20%,black,transparent)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-20 text-center sm:px-10 sm:pb-24 sm:pt-28 lg:px-12">
        {/* Announcement Badge */}
        <a
          href={secondaryCtaHref}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card/85 px-1.5 py-1 pr-3.5 text-xs font-medium text-muted-foreground shadow-xs backdrop-blur-sm transition-colors hover:border-brand/40 hover:text-foreground"
        >
          <span className="inline-flex items-center gap-1 rounded-full bg-brand px-2 py-0.5 text-[11px] font-semibold text-brand-foreground">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            {badgeText}
          </span>
          <span>{badgeLabel}</span>
        </a>

        {/* Display Headline */}
        <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-6xl">
          {headline}
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>

        {/* Action Row */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href={primaryCtaHref}
            className="group inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
          >
            {primaryCtaLabel}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
          <a
            href={secondaryCtaHref}
            className="inline-flex items-center rounded-lg border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            {secondaryCtaLabel}
          </a>
        </div>

        {/* Product Showcase Plate */}
        <div className="relative mx-auto mt-14 max-w-5xl sm:mt-16">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_24px_80px_-24px_rgba(15,17,21,0.18)] dark:shadow-[0_24px_80px_-24px_rgba(0,0,0,0.65)]">
            {/* Minimal Browser Top Bar */}
            <div className="flex items-center justify-between border-b border-border bg-muted/60 px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
              </div>
              <span className="rounded-md bg-background/80 px-3 py-0.5 font-mono text-[11px] text-muted-foreground">
                {frameTitle}
              </span>
              <span className="w-10" aria-hidden="true" />
            </div>
            <div className="bg-muted/30">
              <img
                src={previewImageSrc}
                alt={previewImageAlt}
                className="block h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroGradientDefault;
