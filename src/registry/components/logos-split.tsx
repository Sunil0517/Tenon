export interface SplitLogoItem {
  name: string;
  src: string;
  alt?: string;
}

export interface LogosSplitProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  statValue?: string;
  statLabel?: string;
  logos?: SplitLogoItem[];
  className?: string;
}

const DEFAULT_LOGOS: SplitLogoItem[] = [
  { name: "Lumen", src: "/media/logos/lumen.svg", alt: "Lumen" },
  { name: "Sable", src: "/media/logos/sable.svg", alt: "Sable" },
  { name: "Harbor", src: "/media/logos/harbor.svg", alt: "Harbor" },
  { name: "Anvil", src: "/media/logos/anvil.svg", alt: "Anvil" },
  { name: "Bramble", src: "/media/logos/bramble.svg", alt: "Bramble" },
  { name: "cairn", src: "/media/logos/cairn.svg", alt: "cairn" },
];

export function LogosSplit({
  eyebrow = "Customer proof",
  heading = "Chosen by teams that care about every pixel",
  description = "Independent studios and global engineering organizations rely on consistent, accessible primitives to ship faster.",
  statValue = "140+",
  statLabel = "production workspaces running weekly",
  logos = DEFAULT_LOGOS,
  className = "",
}: LogosSplitProps) {
  return (
    <section
      className={`w-full bg-background py-16 text-foreground md:py-24 ${className}`.trim()}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            {eyebrow ? (
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                {eyebrow}
              </p>
            ) : null}
            {heading ? (
              <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                {heading}
              </h2>
            ) : null}
            {description ? (
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
                {description}
              </p>
            ) : null}

            {statValue ? (
              <div className="mt-6 flex items-baseline gap-3 border-t border-border pt-5">
                <span className="text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                  {statValue}
                </span>
                {statLabel ? (
                  <span className="text-xs text-muted-foreground">
                    {statLabel}
                  </span>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-7">
            <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
              {logos.map((logo) => (
                <li
                  key={logo.name}
                  className="flex h-24 items-center justify-center bg-card px-5 transition-colors duration-200 hover:bg-accent/50 sm:h-28"
                >
                  <img
                    src={logo.src}
                    alt={logo.alt ?? logo.name}
                    width={140}
                    height={36}
                    className="h-6 w-auto opacity-75 transition-opacity duration-200 hover:opacity-100 dark:invert sm:h-7"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LogosSplit;
