import { ArrowUpRight } from "lucide-react";

export interface EditorialServiceItem {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  image: string;
  href: string;
}

export interface ServicesEditorialTrioProps {
  eyebrow?: string;
  heading?: string;
  services?: EditorialServiceItem[];
}

const DEFAULT_SERVICES: EditorialServiceItem[] = [
  {
    index: "01",
    title: "Design Systems",
    summary: "Semantic token architecture, accessible component contracts, and multi-brand theming built to endure.",
    deliverables: ["Token taxonomy", "Figma-to-code parity", "Usage docs"],
    image: "/media/features/feature-01.webp",
    href: "#design-systems",
  },
  {
    index: "02",
    title: "Product Engineering",
    summary: "Fast, resilient React and Next.js interfaces crafted with strict TypeScript and zero layout shift.",
    deliverables: ["App architecture", "Performance audits", "Interactive flows"],
    image: "/media/features/feature-02.webp",
    href: "#product-engineering",
  },
  {
    index: "03",
    title: "Brand & Editorial Web",
    summary: "Distinctive marketing flagships that pair art-directed layouts with crisp technical SEO foundations.",
    deliverables: ["Launch pages", "Motion language", "CMS modeling"],
    image: "/media/features/feature-03.webp",
    href: "#editorial-web",
  },
];

export function ServicesEditorialTrio({
  eyebrow = "Capabilities",
  heading = "Focused disciplines built for shipping teams",
  services = DEFAULT_SERVICES,
}: ServicesEditorialTrioProps) {
  return (
    <section className="w-full bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-2xl space-y-3">
          <p className="text-xs font-medium tracking-wider text-brand uppercase">
            {eyebrow}
          </p>
          <h2 className="text-3xl leading-tight font-semibold tracking-tight md:text-4xl lg:text-5xl">
            {heading}
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {services.map((service) => (
            <article key={service.index} className="group flex flex-col">
              <div className="mb-5 flex items-center justify-between border-b border-border pb-3 text-xs font-medium text-muted-foreground">
                <span className="tabular-nums text-foreground">{service.index}</span>
                <span>Discipline</span>
              </div>

              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-muted">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="mt-5 flex flex-1 flex-col">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {service.summary}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border bg-muted/60 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href={service.href}
                  className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-medium text-foreground transition-colors group-hover:text-brand"
                >
                  Explore practice
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesEditorialTrio;
