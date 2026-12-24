export interface LogoItem {
  name: string;
  src: string;
  alt?: string;
}

export interface LogosCloudDefaultProps {
  heading?: string;
  sublabel?: string;
  logos?: LogoItem[];
  bordered?: boolean;
  className?: string;
}

const DEFAULT_LOGOS: LogoItem[] = [
  { name: "Kestrel", src: "/media/logos/kestrel.svg", alt: "Kestrel" },
  { name: "Gridline", src: "/media/logos/gridline.svg", alt: "Gridline" },
  { name: "Northwind", src: "/media/logos/northwind.svg", alt: "Northwind" },
  { name: "Ledgerly", src: "/media/logos/ledgerly.svg", alt: "Ledgerly" },
  { name: "Trellis", src: "/media/logos/trellis.svg", alt: "Trellis" },
  { name: "Harbor", src: "/media/logos/harbor.svg", alt: "Harbor" },
];

export function LogosCloudDefault({
  heading = "Trusted by engineering teams shipping reliable software",
  sublabel = "Powering internal tools, design systems, and customer portals worldwide",
  logos = DEFAULT_LOGOS,
  bordered = true,
  className = "",
}: LogosCloudDefaultProps) {
  return (
    <section
      className={`w-full bg-background py-14 text-foreground md:py-20 ${
        bordered ? "border-y border-border" : ""
      } ${className}`.trim()}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-xl text-center">
          {heading ? (
            <p className="text-sm font-medium tracking-tight text-foreground">
              {heading}
            </p>
          ) : null}
          {sublabel ? (
            <p className="mt-1.5 text-xs text-muted-foreground">{sublabel}</p>
          ) : null}
        </div>

        <ul className="mt-10 grid grid-cols-2 items-center justify-items-center gap-x-8 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {logos.map((logo) => (
            <li
              key={logo.name}
              className="flex w-full items-center justify-center"
            >
              <img
                src={logo.src}
                alt={logo.alt ?? logo.name}
                width={140}
                height={36}
                className="h-7 w-auto opacity-65 transition-opacity duration-200 hover:opacity-100 dark:invert"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default LogosCloudDefault;
