import { Home, ArrowLeft } from "lucide-react";

export interface NotFoundSimpleProps {
  code?: string;
  heading?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function NotFoundSimple({
  code = "404",
  heading = "Page not found",
  description = "Sorry, we couldn't find the page you're looking for. Double-check the URL or head back to the homepage.",
  primaryLabel = "Go back home",
  primaryHref = "/",
  secondaryLabel = "Browse components",
  secondaryHref = "/components",
}: NotFoundSimpleProps) {
  return (
    <section className="flex min-h-[480px] w-full items-center justify-center bg-background px-6 py-20 text-foreground">
      <div className="mx-auto max-w-lg text-center">
        <p className="font-mono text-sm font-semibold tracking-[0.2em] text-brand">
          {code}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          {heading}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={primaryHref}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            {primaryLabel}
          </a>
          <a
            href={secondaryHref}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {secondaryLabel}
          </a>
        </div>
      </div>
    </section>
  );
}

export default NotFoundSimple;
