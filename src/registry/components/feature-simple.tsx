import { Check, Layers, Shield, Zap } from "lucide-react";

export interface SimpleFeatureItem {
  title: string;
  description: string;
  icon: "zap" | "layers" | "shield" | "check";
}

export interface FeatureSimpleProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  features?: SimpleFeatureItem[];
  className?: string;
}

const DEFAULT_FEATURES: SimpleFeatureItem[] = [
  {
    title: "Fast by default",
    description: "Static markup renders immediately on the server with zero unnecessary hydration weight.",
    icon: "zap",
  },
  {
    title: "Modular structure",
    description: "Every section stands alone in one clean file so you only copy the code you actually ship.",
    icon: "layers",
  },
  {
    title: "Accessible contrast",
    description: "Tested semantic color roles hold crisp readability across light, dark, and high-contrast displays.",
    icon: "shield",
  },
  {
    title: "TypeScript ready",
    description: "Strict prop interfaces and realistic defaults give immediate autocomplete inside any editor.",
    icon: "check",
  },
];

function renderFeatureIcon(icon: SimpleFeatureItem["icon"]) {
  const cls = "h-5 w-5 text-brand";
  switch (icon) {
    case "zap":
      return <Zap className={cls} aria-hidden="true" />;
    case "layers":
      return <Layers className={cls} aria-hidden="true" />;
    case "shield":
      return <Shield className={cls} aria-hidden="true" />;
    case "check":
      return <Check className={cls} aria-hidden="true" />;
  }
}

export function FeatureSimple({
  eyebrow = "Essentials",
  heading = "Everything needed, nothing extra",
  description = "A calm four-column feature row built as a zero-JavaScript Server Component for maximum speed and clarity.",
  features = DEFAULT_FEATURES,
  className = "",
}: FeatureSimpleProps) {
  return (
    <section className={`w-full bg-background py-20 text-foreground sm:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>

        <div className="mt-12 grid gap-8 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => (
            <div key={item.title} className="flex flex-col">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card">
                {renderFeatureIcon(item.icon)}
              </span>
              <h3 className="mt-5 text-base font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureSimple;
