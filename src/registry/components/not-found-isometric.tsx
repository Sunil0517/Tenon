import { Home, ArrowLeft } from "lucide-react";

export interface NotFoundIsometricProps {
  heading?: string;
  description?: string;
  homeHref?: string;
  backHref?: string;
}

export function NotFoundIsometric({
  heading = "Missing floor on the blueprint",
  description = "We checked every level in this architecture, but the requested page isn't built yet.",
  homeHref = "/",
  backHref = "/components",
}: NotFoundIsometricProps) {
  return (
    <section className="flex min-h-[540px] w-full items-center justify-center bg-background px-6 py-16 text-foreground">
      <div className="mx-auto grid w-full max-w-5xl items-center gap-12 md:grid-cols-12">
        <div className="space-y-5 md:col-span-6">
          <span className="inline-flex rounded-full border border-border bg-muted px-3 py-1 font-mono text-xs font-medium text-brand">
            STATUS 404
          </span>
          <h1 className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            {heading}
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={homeHref}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              Back to ground floor
            </a>
            <a
              href={backHref}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Browse index
            </a>
          </div>
        </div>

        {/* Pure SVG isometric architectural block stack */}
        <div className="flex items-center justify-center md:col-span-6">
          <svg
            viewBox="0 0 360 280"
            className="h-auto w-full max-w-sm"
            role="img"
            aria-label="Isometric illustration of stacked blocks with a missing middle level"
          >
            {/* Bottom solid cube */}
            <polygon points="180,175 270,130 180,85 90,130" className="fill-muted stroke-border" strokeWidth="1.5" />
            <polygon points="90,130 180,175 180,235 90,190" className="fill-card stroke-border" strokeWidth="1.5" />
            <polygon points="270,130 180,175 180,235 270,190" className="fill-secondary stroke-border" strokeWidth="1.5" />

            {/* Missing dashed wireframe floor */}
            <polygon
              points="180,118 250,83 180,48 110,83"
              fill="none"
              className="stroke-brand"
              strokeWidth="2"
              strokeDasharray="6 5"
            />
            <line x1="110" y1="83" x2="110" y2="122" className="stroke-brand/60" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="250" y1="83" x2="250" y2="122" className="stroke-brand/60" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="180" y1="118" x2="180" y2="158" className="stroke-brand/60" strokeWidth="1.5" strokeDasharray="4 4" />

            {/* Floating top slab */}
            <polygon points="180,55 240,25 180,-5 120,25" transform="translate(0 18)" className="fill-primary/90 stroke-border" strokeWidth="1.2" />
            <polygon points="120,43 180,73 180,85 120,55" className="fill-foreground/80" />
            <polygon points="240,43 180,73 180,85 240,55" className="fill-foreground/60" />

            <text
              x="180"
              y="128"
              textAnchor="middle"
              className="fill-brand font-mono text-[16px] font-bold"
            >
              404
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}

export default NotFoundIsometric;
