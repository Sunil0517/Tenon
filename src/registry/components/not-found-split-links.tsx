import { ArrowUpRight, BookOpen, Layers, LifeBuoy, Compass } from "lucide-react";

export interface QuickRecoveryLink {
  title: string;
  description: string;
  href: string;
  icon: "layers" | "book" | "compass" | "support";
}

export interface NotFoundSplitLinksProps {
  heading?: string;
  description?: string;
  homeHref?: string;
  links?: QuickRecoveryLink[];
}

const DEFAULT_LINKS: QuickRecoveryLink[] = [
  { title: "Component Catalog", description: "Browse all UI sections, templates, and primitives.", href: "/components", icon: "layers" },
  { title: "Categories", description: "Jump straight to heroes, features, pricing, or footers.", href: "/categories", icon: "compass" },
  { title: "AI Prompt Studio", description: "Generate tailored implementation prompts for any component.", href: "/prompts", icon: "book" },
  { title: "Saved Collection", description: "Return to your bookmarked favorites.", href: "/saved", icon: "support" },
];

function renderLinkIcon(icon: QuickRecoveryLink["icon"]) {
  const cls = "h-4 w-4 text-brand";
  switch (icon) {
    case "layers":
      return <Layers className={cls} aria-hidden="true" />;
    case "book":
      return <BookOpen className={cls} aria-hidden="true" />;
    case "compass":
      return <Compass className={cls} aria-hidden="true" />;
    case "support":
      return <LifeBuoy className={cls} aria-hidden="true" />;
  }
}

export function NotFoundSplitLinks({
  heading = "We couldn't find that route",
  description = "Here are four popular starting points so you can pick up right where you left off.",
  homeHref = "/",
  links = DEFAULT_LINKS,
}: NotFoundSplitLinksProps) {
  return (
    <section className="flex min-h-[520px] w-full items-center bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto grid w-full max-w-5xl items-start gap-12 px-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <span className="inline-flex rounded-full border border-border bg-muted px-3 py-1 font-mono text-xs font-medium text-brand">
            Error 404
          </span>
          <h1 className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
            {heading}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
          <div className="pt-2">
            <a
              href={homeHref}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-brand"
            >
              Or return to the homepage →
            </a>
          </div>
        </div>

        <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card lg:col-span-7">
          {links.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="group flex items-start gap-4 p-5 transition-colors hover:bg-muted/50 sm:p-6"
            >
              <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background">
                {renderLinkIcon(item.icon)}
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="text-base font-semibold text-card-foreground transition-colors group-hover:text-brand">
                  {item.title}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
              <ArrowUpRight
                className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default NotFoundSplitLinks;
