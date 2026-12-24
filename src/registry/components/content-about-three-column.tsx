"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Compass, Layers, Sparkles } from "lucide-react";

export interface AboutColumnItem {
  id: string;
  index: string;
  label: string;
  title: string;
  description: string;
  metric: string;
  icon: "principles" | "craft" | "impact";
}

export interface ContentAboutThreeColumnProps {
  eyebrow?: string;
  heading?: string;
  intro?: string;
  columns?: AboutColumnItem[];
  footnoteLabel?: string;
  footnoteValue?: string;
  className?: string;
}

const DEFAULT_COLUMNS: AboutColumnItem[] = [
  {
    id: "principles",
    index: "01",
    label: "Principles",
    title: "Clarity before decoration",
    description:
      "Every interface begins with plain language and unmistakable hierarchy. We remove ornament that slows comprehension so the work itself carries the screen.",
    metric: "Zero clutter policy",
    icon: "principles",
  },
  {
    id: "craft",
    index: "02",
    label: "Craft",
    title: "Built to hold up under scrutiny",
    description:
      "Spacing ratios, keyboard focus rings, motion curves, and dark-mode contrast are tuned together in code—never left behind as handoff notes.",
    metric: "Sub-pixel type rhythm",
    icon: "craft",
  },
  {
    id: "impact",
    index: "03",
    label: "Impact",
    title: "Measured in real adoption",
    description:
      "Design succeeds when teams ship faster and customers trust what they see. We track task completion, retention, and accessibility audits equally.",
    metric: "WCAG AA baseline",
    icon: "impact",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function ColumnIcon({ kind }: { kind: AboutColumnItem["icon"] }) {
  const iconClass = "h-4 w-4 text-brand";
  if (kind === "craft") {
    return <Layers className={iconClass} aria-hidden="true" />;
  }
  if (kind === "impact") {
    return <Sparkles className={iconClass} aria-hidden="true" />;
  }
  return <Compass className={iconClass} aria-hidden="true" />;
}

export function ContentAboutThreeColumn({
  eyebrow = "Our Mission",
  heading = "We build calm, durable software for teams that care how things feel.",
  intro = "Founded in 2019, Meridian Studio partners with product leaders to turn complex workflows into interfaces that read effortlessly on the very first visit.",
  columns = DEFAULT_COLUMNS,
  footnoteLabel = "Operating cadence",
  footnoteValue = "Independent studio · 18 designers & engineers across four time zones",
  className = "",
}: ContentAboutThreeColumnProps) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <section
      className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}
      aria-labelledby="about-three-col-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReduced ? 0 : 0.6, ease: EASE_OUT }}
          className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12"
        >
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">
              {eyebrow}
            </p>
            <h2
              id="about-three-col-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
            >
              {heading}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
              {intro}
            </p>
          </div>
        </motion.div>

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8 lg:mt-20 lg:gap-10">
          {columns.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: prefersReduced ? 0 : 0.55,
                delay: prefersReduced ? 0 : idx * 0.09,
                ease: EASE_OUT,
              }}
              className="flex flex-col border-t border-border pt-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-card">
                    <ColumnIcon kind={item.icon} />
                  </span>
                  <span className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-foreground">
                    {item.label}
                  </span>
                </div>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {item.index}
                </span>
              </div>

              <h3 className="mt-7 text-xl font-semibold tracking-tight text-foreground">
                {item.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-[0.9375rem]">
                {item.description}
              </p>

              <div className="mt-8 border-t border-border/70 pt-4">
                <span className="font-mono text-xs text-muted-foreground">
                  {item.metric}
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {(footnoteLabel || footnoteValue) && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: prefersReduced ? 0 : 0.5,
              delay: prefersReduced ? 0 : 0.2,
            }}
            className="mt-14 flex flex-col gap-2 border-t border-border pt-6 text-xs sm:flex-row sm:items-center sm:justify-between"
          >
            <span className="font-mono uppercase tracking-[0.14em] text-muted-foreground">
              {footnoteLabel}
            </span>
            <span className="text-foreground/85">{footnoteValue}</span>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default ContentAboutThreeColumn;
