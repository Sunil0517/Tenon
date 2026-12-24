import { ArrowRight } from "lucide-react";

export interface EditorialProcessStage {
  step: string;
  phase: string;
  title: string;
  description: string;
  duration: string;
  image: string;
}

export interface ServicesProcessEditorialProps {
  eyebrow?: string;
  heading?: string;
  stages?: EditorialProcessStage[];
  ctaLabel?: string;
  ctaHref?: string;
}

const DEFAULT_STAGES: EditorialProcessStage[] = [
  {
    step: "01",
    phase: "Audit & Alignment",
    title: "Map every pattern before writing code",
    description: "We inventory existing screens, identify duplicated UI logic, and agree on a crisp set of semantic tokens and priorities.",
    duration: "Week 1",
    image: "/media/features/feature-04.webp",
  },
  {
    step: "02",
    phase: "Architecture & Craft",
    title: "Build resilient components in isolated waves",
    description: "Each batch ships with strict TypeScript props, dark-mode verification, keyboard coverage, and realistic domain content.",
    duration: "Weeks 2–4",
    image: "/media/features/feature-05.webp",
  },
  {
    step: "03",
    phase: "Launch & Handoff",
    title: "Leave documentation your team actually reads",
    description: "We deliver copy-ready usage snippets, automated checks, and a clear roadmap so your engineers move fast long after handoff.",
    duration: "Week 5",
    image: "/media/features/feature-06.webp",
  },
];

export function ServicesProcessEditorial({
  eyebrow = "How we work",
  heading = "A calm, predictable cadence from discovery to production",
  stages = DEFAULT_STAGES,
  ctaLabel = "Start a conversation",
  ctaHref = "#contact",
}: ServicesProcessEditorialProps) {
  return (
    <section className="w-full bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-wider text-brand uppercase">
              {eyebrow}
            </p>
            <h2 className="text-3xl leading-tight font-semibold tracking-tight md:text-4xl">
              {heading}
            </h2>
          </div>
          <a
            href={ctaHref}
            className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            {ctaLabel}
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="space-y-12">
          {stages.map((stage, idx) => {
            const flip = idx % 2 === 1;
            return (
              <div
                key={stage.step}
                className="grid items-center gap-8 md:grid-cols-12 md:gap-12"
              >
                <div
                  className={`overflow-hidden rounded-2xl border border-border bg-muted md:col-span-6 ${
                    flip ? "md:order-2" : ""
                  }`}
                >
                  <img
                    src={stage.image}
                    alt={stage.title}
                    className="aspect-[16/10] h-full w-full object-cover"
                  />
                </div>

                <div
                  className={`space-y-4 md:col-span-6 ${
                    flip ? "md:order-1" : ""
                  }`}
                >
                  <div className="flex items-center gap-3 text-xs font-medium">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-card font-mono text-foreground">
                      {stage.step}
                    </span>
                    <span className="tracking-wider text-brand uppercase">
                      {stage.phase}
                    </span>
                    <span aria-hidden="true" className="text-muted-foreground">
                      ·
                    </span>
                    <span className="text-muted-foreground">{stage.duration}</span>
                  </div>
                  <h3 className="text-2xl leading-snug font-semibold tracking-tight md:text-3xl">
                    {stage.title}
                  </h3>
                  <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {stage.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServicesProcessEditorial;
