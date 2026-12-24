export interface TierPartner {
  name: string;
  src: string;
  role?: string;
}

export interface PartnerTier {
  id: string;
  label: string;
  description: string;
  size: "lg" | "md" | "sm";
  partners: TierPartner[];
}

export interface LogosTieredBoardProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  tiers?: PartnerTier[];
  className?: string;
}

const DEFAULT_TIERS: PartnerTier[] = [
  {
    id: "founding",
    label: "Founding Partners",
    description: "Long-term architectural backers guiding our open specification.",
    size: "lg",
    partners: [
      {
        name: "Meridian",
        src: "/media/logos/meridian.svg",
        role: "Core Infrastructure",
      },
      {
        name: "Northwind",
        src: "/media/logos/northwind.svg",
        role: "Global Compute",
      },
      {
        name: "Halcyon",
        src: "/media/logos/halcyon.svg",
        role: "Design Research",
      },
    ],
  },
  {
    id: "allies",
    label: "Technology Allies",
    description: "Ecosystem maintainers providing verified integrations and SDKs.",
    size: "md",
    partners: [
      { name: "Kestrel", src: "/media/logos/kestrel.svg" },
      { name: "Gridline", src: "/media/logos/gridline.svg" },
      { name: "Ledgerly", src: "/media/logos/ledgerly.svg" },
      { name: "Quarry", src: "/media/logos/quarry.svg" },
    ],
  },
  {
    id: "sponsors",
    label: "Community Sponsors",
    description: "Studios and teams funding documentation, audits, and workshops.",
    size: "sm",
    partners: [
      { name: "fieldnote", src: "/media/logos/fieldnote.svg" },
      { name: "Trellis", src: "/media/logos/trellis.svg" },
      { name: "pebble", src: "/media/logos/pebble.svg" },
      { name: "Bramble", src: "/media/logos/bramble.svg" },
      { name: "cairn", src: "/media/logos/cairn.svg" },
      { name: "Lumen", src: "/media/logos/lumen.svg" },
      { name: "Sable", src: "/media/logos/sable.svg" },
      { name: "Harbor", src: "/media/logos/harbor.svg" },
    ],
  },
];

const TIER_GRID_CLASSES: Record<PartnerTier["size"], string> = {
  lg: "grid-cols-1 sm:grid-cols-3",
  md: "grid-cols-2 md:grid-cols-4",
  sm: "grid-cols-2 sm:grid-cols-4",
};

const TIER_CELL_CLASSES: Record<PartnerTier["size"], string> = {
  lg: "min-h-28 px-6 py-7",
  md: "min-h-22 px-5 py-5",
  sm: "min-h-18 px-4 py-4",
};

const TIER_IMG_CLASSES: Record<PartnerTier["size"], string> = {
  lg: "h-7 w-auto opacity-90",
  md: "h-6 w-auto opacity-80",
  sm: "h-5 w-auto opacity-65",
};

export function LogosTieredBoard({
  eyebrow = "Partner directory",
  heading = "Backed by an independent ecosystem",
  description = "Organized by commitment tier across founding infrastructure partners, technology allies, and community sponsors.",
  tiers = DEFAULT_TIERS,
  className = "",
}: LogosTieredBoardProps) {
  return (
    <section
      className={`w-full bg-background py-16 text-foreground md:py-24 ${className}`.trim()}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          {eyebrow ? (
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
              {eyebrow}
            </p>
          ) : null}
          {heading ? (
            <h2 className="mt-2.5 text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              {heading}
            </h2>
          ) : null}
          {description ? (
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              {description}
            </p>
          ) : null}
        </div>

        <div className="mt-12 border-t border-border">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className="grid grid-cols-1 gap-6 border-b border-border py-8 lg:grid-cols-12 lg:items-start lg:gap-8 lg:py-10"
            >
              <div className="lg:col-span-3">
                <h3 className="text-sm font-semibold tracking-tight text-foreground">
                  {tier.label}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {tier.description}
                </p>
              </div>

              <div className="lg:col-span-9">
                <ul
                  className={`grid gap-px overflow-hidden rounded-xl border border-border bg-border ${TIER_GRID_CLASSES[tier.size]}`}
                >
                  {tier.partners.map((partner) => (
                    <li
                      key={partner.name}
                      className={`flex flex-col items-center justify-center bg-card text-center transition-colors duration-200 hover:bg-accent/50 ${TIER_CELL_CLASSES[tier.size]}`}
                    >
                      <img
                        src={partner.src}
                        alt={partner.name}
                        width={140}
                        height={36}
                        className={`transition-opacity duration-200 hover:opacity-100 dark:invert ${TIER_IMG_CLASSES[tier.size]}`}
                      />
                      {partner.role ? (
                        <span className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                          {partner.role}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LogosTieredBoard;
