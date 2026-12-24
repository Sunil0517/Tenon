import { ArrowUpRight } from "lucide-react";

export interface CaseStudyGridItem {
  client: string;
  logo: string;
  sector: string;
  title: string;
  metric: string;
  metricLabel: string;
  image: string;
  href: string;
}

export interface CaseStudyGridProps {
  heading?: string;
  subheading?: string;
  studies?: CaseStudyGridItem[];
}

const DEFAULT_STUDIES: CaseStudyGridItem[] = [
  {
    client: "Northwind",
    logo: "/media/logos/northwind.svg",
    sector: "Logistics",
    title: "Real-time dispatch console rebuilt for 1,200 field coordinators",
    metric: "38%",
    metricLabel: "faster ticket routing",
    image: "/media/portfolios/portfolio-01.webp",
    href: "#northwind",
  },
  {
    client: "Quarry",
    logo: "/media/logos/quarry.svg",
    sector: "Developer Data",
    title: "Self-serve query workspace with keyboard-first navigation",
    metric: "2.4×",
    metricLabel: "weekly active analysts",
    image: "/media/portfolios/portfolio-02.webp",
    href: "#quarry",
  },
  {
    client: "Halcyon",
    logo: "/media/logos/halcyon.svg",
    sector: "Editorial Media",
    title: "Modular publishing system powering six international editions",
    metric: "99",
    metricLabel: "Lighthouse performance",
    image: "/media/portfolios/portfolio-03.webp",
    href: "#halcyon",
  },
  {
    client: "Harbor",
    logo: "/media/logos/harbor.svg",
    sector: "Cloud Security",
    title: "Unified incident timeline and audit export experience",
    metric: "-52%",
    metricLabel: "mean time to triage",
    image: "/media/portfolios/portfolio-04.webp",
    href: "#harbor",
  },
];

export function CaseStudyGrid({
  heading = "Selected customer stories",
  subheading = "Measurable results from product teams scaling design systems and web applications.",
  studies = DEFAULT_STUDIES,
}: CaseStudyGridProps) {
  return (
    <section className="w-full bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-medium tracking-wider text-brand uppercase">
              Case Studies
            </p>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              {heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {subheading}
            </p>
          </div>
          <a
            href="#all-stories"
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            View all stories
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {studies.map((study) => (
            <a
              key={study.client}
              href={study.href}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-foreground/30"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
                <img
                  src={study.image}
                  alt={`${study.client} case study visual`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute right-4 bottom-4 rounded-xl border border-border/80 bg-background/95 px-3.5 py-2 text-right shadow-sm backdrop-blur-sm">
                  <p className="text-xl leading-none font-bold tabular-nums text-foreground">
                    {study.metric}
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    {study.metricLabel}
                  </p>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <img
                    src={study.logo}
                    alt={study.client}
                    className="h-5 w-auto opacity-85 dark:invert"
                  />
                  <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                    {study.sector}
                  </span>
                </div>

                <h3 className="mt-4 text-xl leading-snug font-semibold tracking-tight text-card-foreground transition-colors group-hover:text-brand">
                  {study.title}
                </h3>

                <div className="mt-auto flex items-center gap-1 pt-5 text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                  Read case study
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CaseStudyGrid;
