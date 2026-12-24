export interface BistroDish {
  name: string;
  description: string;
  price: string;
}

export interface BistroSection {
  title: string;
  note?: string;
  items: BistroDish[];
}

export interface MenuTwoColumnBistroProps {
  brandName?: string;
  subtitle?: string;
  leftColumn?: BistroSection[];
  rightColumn?: BistroSection[];
  footerNote?: string;
}

const DEFAULT_LEFT: BistroSection[] = [
  {
    title: "Bakery & Morning",
    note: "Served 07:30 – 12:00",
    items: [
      { name: "Cardamom Morning Bun", description: "Laminated rye dough, pearl sugar, orange zest.", price: "$5.50" },
      { name: "Country Sourdough Tartine", description: "Cultured butter, flaky salt, seasonal jam.", price: "$9.00" },
      { name: "Baked Eggs in Herb Cream", description: "Chives, aged gruyère, toasted country loaf.", price: "$15.00" },
    ],
  },
  {
    title: "Starters & Small Plates",
    items: [
      { name: "Heirloom Tomato Salad", description: "Marinated basil, green olive oil, whipped feta.", price: "$14.00" },
      { name: "Crispy Artichoke Hearts", description: "Preserved lemon aioli, toasted sesame.", price: "$13.50" },
    ],
  },
];

const DEFAULT_RIGHT: BistroSection[] = [
  {
    title: "Mains & Plates",
    note: "Served from 12:00",
    items: [
      { name: "Herb-Roasted Half Chicken", description: "Charred shallot jus, crispy fingerling potatoes.", price: "$28.00" },
      { name: "Handmade Lemon Tagliolini", description: "Sweet peas, pecorino romano, cracked black pepper.", price: "$23.00" },
      { name: "Seared Sea Bass", description: "Braised white beans, saffron broth, grilled leek.", price: "$31.00" },
    ],
  },
  {
    title: "Coffee & Tea",
    items: [
      { name: "Single-Origin Pour Over", description: "Rotating washed Ethiopian or Colombian lots.", price: "$6.00" },
      { name: "Cortado", description: "Double espresso cut with velvety oat or whole milk.", price: "$4.75" },
      { name: "Smoked Earl Grey", description: "Loose-leaf bergamot steeped to order.", price: "$5.00" },
    ],
  },
];

function MenuColumnBlock({ sections }: { sections: BistroSection[] }) {
  return (
    <div className="space-y-10">
      {sections.map((section) => (
        <div key={section.title}>
          <div className="mb-4 flex items-baseline justify-between gap-2 border-b-2 border-foreground/15 pb-2">
            <h3 className="text-lg font-semibold tracking-tight text-card-foreground">
              {section.title}
            </h3>
            {section.note ? (
              <span className="text-xs text-muted-foreground">{section.note}</span>
            ) : null}
          </div>
          <ul className="space-y-4">
            {section.items.map((item) => (
              <li key={item.name} className="space-y-0.5">
                <div className="flex items-baseline gap-2">
                  <span className="text-sm font-semibold text-card-foreground">
                    {item.name}
                  </span>
                  <span
                    className="flex-1 border-b border-dotted border-border"
                    aria-hidden="true"
                  />
                  <span className="shrink-0 font-mono text-sm font-medium tabular-nums text-foreground">
                    {item.price}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function MenuTwoColumnBistro({
  brandName = "Bramble Kitchen",
  subtitle = "All-Day Bistro & Roastery · Autumn Menu",
  leftColumn = DEFAULT_LEFT,
  rightColumn = DEFAULT_RIGHT,
  footerNote = "Please inform your server of any dietary allergies. A 15% service charge applies to parties of six or more.",
}: MenuTwoColumnBistroProps) {
  return (
    <section className="w-full bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="rounded-3xl border border-border bg-card p-8 shadow-sm sm:p-12">
          <header className="mb-12 border-b border-border pb-8 text-center">
            <p className="text-xs font-medium tracking-[0.22em] text-brand uppercase">
              {subtitle}
            </p>
            <h2 className="mt-2 text-4xl font-semibold tracking-tight text-card-foreground sm:text-5xl">
              {brandName}
            </h2>
          </header>

          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <MenuColumnBlock sections={leftColumn} />
            <MenuColumnBlock sections={rightColumn} />
          </div>

          <footer className="mt-12 border-t border-border pt-6 text-center text-xs text-muted-foreground">
            {footerNote}
          </footer>
        </div>
      </div>
    </section>
  );
}

export default MenuTwoColumnBistro;
