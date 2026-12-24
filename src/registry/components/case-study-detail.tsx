import { ArrowUpRight, CheckCircle2, Quote } from "lucide-react";

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface CaseStudyDetailProps {
  clientName?: string;
  clientLogo?: string;
  industry?: string;
  headline?: string;
  summary?: string;
  heroImage?: string;
  metrics?: CaseStudyMetric[];
  challenge?: string;
  solution?: string;
  outcomes?: string[];
  quoteText?: string;
  quoteAuthor?: string;
  quoteRole?: string;
  quoteAvatar?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

const DEFAULT_METRICS: CaseStudyMetric[] = [
  { label: "Checkout latency", value: "-46%" },
  { label: "Conversion lift", value: "+18.4%" },
  { label: "Release cadence", value: "3.2×" },
  { label: "UI defects", value: "-61%" },
];

const DEFAULT_OUTCOMES: string[] = [
  "Unified 14 regional storefronts on a single accessible component contract.",
  "Cut CSS bundle overhead from 190 kB down to 28 kB gzipped.",
  "Reduced average PR review time by eliminating ad-hoc spacing overrides.",
];

export function CaseStudyDetail({
  clientName = "Ledgerly",
  clientLogo = "/media/logos/ledgerly.svg",
  industry = "Financial Infrastructure",
  headline = "How Ledgerly consolidated four regional web apps into one fast design system",
  summary = "Facing diverging checkout experiences and mounting QA overhead, Ledgerly migrated its core customer workflows onto shared semantic tokens and standalone React components.",
  heroImage = "/media/portfolios/portfolio-05.webp",
  metrics = DEFAULT_METRICS,
  challenge = "Every regional team maintained separate modal, form, and table implementations. Minor branding changes took weeks of coordinated releases and regularly broke keyboard focus flows.",
  solution = "We audited 140 repeated patterns, extracted 38 high-leverage primitives with strict prop APIs, and paired each component with visual regression checks across light and dark modes.",
  outcomes = DEFAULT_OUTCOMES,
  quoteText = "Our product engineers stopped debating padding and started shipping features users actually noticed. The migration paid for itself in the first quarter.",
  quoteAuthor = "Samira Haddad",
  quoteRole = "VP of Engineering, Ledgerly",
  quoteAvatar = "/media/avatars/avatar-06.webp",
  ctaLabel = "Read technical breakdown",
  ctaHref = "#case-study-breakdown",
}: CaseStudyDetailProps) {
  return (
    <section className="w-full bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <img
                src={clientLogo}
                alt={clientName}
                className="h-6 w-auto opacity-90 dark:invert"
              />
              <span className="h-4 w-px bg-border" aria-hidden="true" />
              <span className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                {industry}
              </span>
            </div>

            <h2 className="text-3xl leading-[1.12] font-semibold tracking-tight md:text-4xl lg:text-[2.75rem]">
              {headline}
            </h2>

            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
              {summary}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2 sm:grid-cols-4">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-border bg-card p-4"
                >
                  <p className="text-2xl font-semibold tracking-tight tabular-nums text-card-foreground">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-muted lg:col-span-5">
            <img
              src={heroImage}
              alt={`${clientName} project showcase`}
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-12 grid gap-8 border-t border-border pt-12 md:grid-cols-2">
          <div className="space-y-3">
            <h3 className="text-sm font-semibold tracking-wider text-brand uppercase">
              The challenge
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {challenge}
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-sm font-semibold tracking-wider text-brand uppercase">
              The approach
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {solution}
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-6">
            <h3 className="text-base font-semibold text-card-foreground">
              Measured outcomes
            </h3>
            <ul className="mt-4 space-y-3">
              {outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
            <a
              href={ctaHref}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-brand"
            >
              {ctaLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <figure className="flex flex-col justify-between rounded-2xl border border-border bg-muted/50 p-6 sm:p-8 lg:col-span-6">
            <div>
              <Quote className="h-6 w-6 text-brand" aria-hidden="true" />
              <blockquote className="mt-4 text-lg leading-relaxed font-medium text-foreground">
                &ldquo;{quoteText}&rdquo;
              </blockquote>
            </div>
            <figcaption className="mt-6 flex items-center gap-3">
              <img
                src={quoteAvatar}
                alt={quoteAuthor}
                className="h-11 w-11 rounded-full border border-border object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {quoteAuthor}
                </p>
                <p className="text-xs text-muted-foreground">{quoteRole}</p>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default CaseStudyDetail;
