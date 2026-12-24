export interface MenuEntry {
  name: string;
  description: string;
  price: string;
  tag?: string;
}

export interface MenuSplitOverlapProps {
  eyebrow?: string;
  heading?: string;
  intro?: string;
  image?: string;
  imageAlt?: string;
  items?: MenuEntry[];
}

const DEFAULT_ITEMS: MenuEntry[] = [
  { name: "Charred Leek & Hazelnut Tart", description: "Whipped ricotta, brown butter crumbs, lemon thyme.", price: "$16", tag: "V" },
  { name: "Smoked Trout Rillettes", description: "Sourdough crisps, pickled shallots, dill oil.", price: "$19" },
  { name: "Roasted Maitake Mushrooms", description: "Black garlic glaze, crispy sage, soft polenta.", price: "$24", tag: "GF" },
  { name: "Pan-Seared Halibut", description: "Fennel velouté, charred citrus, sea beans.", price: "$36" },
  { name: "Bitter Chocolate Crémeux", description: "Flaky sea salt, roasted espresso tuile.", price: "$14" },
];

export function MenuSplitOverlap({
  eyebrow = "Seasonal Menu",
  heading = "Evening tasting plates",
  intro = "Small plates designed to share, shaped by coastal producers and roasted daily over oak embers.",
  image = "/media/articles/article-03.webp",
  imageAlt = "Ceramic mug resting on a minimal linen notebook",
  items = DEFAULT_ITEMS,
}: MenuSplitOverlapProps) {
  return (
    <section className="w-full bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative grid items-center lg:grid-cols-12">
          <div className="overflow-hidden rounded-3xl border border-border bg-muted lg:col-span-6">
            <img
              src={image}
              alt={imageAlt}
              className="aspect-[4/5] h-full w-full object-cover"
            />
          </div>

          <div className="relative z-10 -mt-10 rounded-3xl border border-border bg-card p-7 shadow-xl sm:p-10 lg:col-span-7 lg:col-start-6 lg:mt-0 lg:-ml-16">
            <div className="border-b border-border pb-6">
              <p className="text-xs font-medium tracking-wider text-brand uppercase">
                {eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-card-foreground md:text-4xl">
                {heading}
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
                {intro}
              </p>
            </div>

            <ul className="divide-y divide-border">
              {items.map((item) => (
                <li key={item.name} className="flex items-start justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-semibold text-card-foreground">
                        {item.name}
                      </h3>
                      {item.tag ? (
                        <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
                          {item.tag}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-foreground">
                    {item.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MenuSplitOverlap;
