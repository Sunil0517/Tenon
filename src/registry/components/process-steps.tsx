import {
  ClipboardList,
  Compass,
  Rocket,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export type ProcessStepIconKey = "clipboard" | "compass" | "shield" | "rocket";

const ICON_MAP: Record<ProcessStepIconKey, LucideIcon> = {
  clipboard: ClipboardList,
  compass: Compass,
  shield: ShieldCheck,
  rocket: Rocket,
};

export interface StaticProcessStep {
  number: string;
  title: string;
  description: string;
  timeframe: string;
  icon: ProcessStepIconKey;
}

export interface ProcessStepsProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  steps?: StaticProcessStep[];
  className?: string;
}

const DEFAULT_STEPS: StaticProcessStep[] = [
  {
    number: "01",
    title: "Define the brief",
    description:
      "Capture goals, target users, and hard constraints in a single one-page memo everyone signs off on.",
    timeframe: "Day 1–2",
    icon: "clipboard",
  },
  {
    number: "02",
    title: "Chart the architecture",
    description:
      "Select routes, data models, and reusable interface patterns before committing to visual polish.",
    timeframe: "Day 3–7",
    icon: "compass",
  },
  {
    number: "03",
    title: "Build & verify",
    description:
      "Implement features alongside accessibility audits, automated checks, and realistic edge-case tests.",
    timeframe: "Week 2–3",
    icon: "shield",
  },
  {
    number: "04",
    title: "Launch & hand off",
    description:
      "Deploy gradually, confirm live telemetry, and leave behind concise documentation for your team.",
    timeframe: "Week 4",
    icon: "rocket",
  },
];

export function ProcessSteps({
  eyebrow = "Simple process",
  heading = "Four crisp steps from idea to shipped product",
  description = "A predictable cadence built for cross-functional teams that prefer clear milestones over endless status meetings.",
  steps = DEFAULT_STEPS,
  className = "",
}: ProcessStepsProps) {
  return (
    <section
      className={`w-full bg-background py-16 sm:py-24 text-foreground ${className}`}
      aria-labelledby="process-steps-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            {eyebrow}
          </p>
          <h2
            id="process-steps-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        <ol className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, index) => {
            const Icon = ICON_MAP[step.icon];
            const isLast = index === steps.length - 1;

            return (
              <li key={step.number} className="relative flex flex-col">
                <div className="flex items-center">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-card font-mono text-sm font-semibold tabular-nums text-brand shadow-sm">
                    {step.number}
                  </span>
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="ml-3 hidden h-px flex-1 border-t border-dashed border-border lg:block"
                    />
                  )}
                </div>

                <div className="mt-5 flex flex-1 flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand/35">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-foreground">
                      <Icon aria-hidden="true" className="h-4.5 w-4.5" />
                    </span>
                    <span className="rounded-full bg-secondary px-2.5 py-0.5 font-mono text-[11px] font-medium text-secondary-foreground tabular-nums">
                      {step.timeframe}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-card-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default ProcessSteps;
