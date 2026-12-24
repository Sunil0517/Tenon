import { Compass, Layers, Code2, ShieldCheck, Gauge, Sparkles } from "lucide-react";

export interface ServiceModule {
  id: string;
  icon: "compass" | "layers" | "code" | "shield" | "gauge" | "sparkles";
  title: string;
  description: string;
  turnaround: string;
  tag: string;
}

export interface ServicesModuleGridProps {
  heading?: string;
  subheading?: string;
  modules?: ServiceModule[];
}

const DEFAULT_MODULES: ServiceModule[] = [
  {
    id: "mod-1",
    icon: "compass",
    title: "Product Discovery Sprint",
    description: "Align stakeholders around scope, information architecture, and validated wireframes before engineering begins.",
    turnaround: "2 weeks",
    tag: "Strategy",
  },
  {
    id: "mod-2",
    icon: "layers",
    title: "Token & Theme Foundation",
    description: "Establish semantic light/dark CSS variables, typography scales, and Tailwind v4 configuration ready for multiple apps.",
    turnaround: "1–2 weeks",
    tag: "Systems",
  },
  {
    id: "mod-3",
    icon: "code",
    title: "Component Library Build",
    description: "Ship accessible, zero-dependency React primitives with TypeScript props, keyboard coverage, and usage examples.",
    turnaround: "3–6 weeks",
    tag: "Engineering",
  },
  {
    id: "mod-4",
    icon: "gauge",
    title: "Core Web Vitals Rescue",
    description: "Eliminate layout shifts, trim hydration payloads, and bring LCP under 1.8s on real mobile hardware.",
    turnaround: "2 weeks",
    tag: "Performance",
  },
  {
    id: "mod-5",
    icon: "shield",
    title: "Accessibility Audit & Fixes",
    description: "Remediate WCAG 2.2 AA gaps across focus traps, contrast ratios, landmarks, and screen-reader announcements.",
    turnaround: "1–3 weeks",
    tag: "Quality",
  },
  {
    id: "mod-6",
    icon: "sparkles",
    title: "Motion & Micro-Interaction Pass",
    description: "Introduce restrained, GPU-composited transitions that clarify state changes and honor reduced-motion settings.",
    turnaround: "1–2 weeks",
    tag: "Craft",
  },
];

function renderModuleIcon(icon: ServiceModule["icon"]) {
  const cls = "h-5 w-5 text-brand";
  switch (icon) {
    case "compass":
      return <Compass className={cls} aria-hidden="true" />;
    case "layers":
      return <Layers className={cls} aria-hidden="true" />;
    case "code":
      return <Code2 className={cls} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "gauge":
      return <Gauge className={cls} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

export function ServicesModuleGrid({
  heading = "Modular engagements",
  subheading = "Pick the exact building blocks your roadmap needs—each module ships with clear deliverables and documentation.",
  modules = DEFAULT_MODULES,
}: ServicesModuleGridProps) {
  return (
    <section className="w-full bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-medium tracking-wider text-brand uppercase">
              Service Modules
            </p>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              {heading}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            {subheading}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod) => (
            <div
              key={mod.id}
              className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/30"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-muted/60">
                  {renderModuleIcon(mod.icon)}
                </span>
                <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                  {mod.tag}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-tight text-card-foreground">
                {mod.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {mod.description}
              </p>

              <div className="mt-auto flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                <span>Typical duration</span>
                <span className="font-medium tabular-nums text-foreground">
                  {mod.turnaround}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesModuleGrid;
