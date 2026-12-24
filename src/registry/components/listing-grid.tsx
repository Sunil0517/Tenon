import { MapPin, Star, ArrowUpRight } from "lucide-react";

export interface DirectoryListingItem {
  id: string;
  title: string;
  category: string;
  location: string;
  price: string;
  rating: string;
  image: string;
  href: string;
}

export interface ListingGridProps {
  heading?: string;
  subheading?: string;
  items?: DirectoryListingItem[];
}

const DEFAULT_ITEMS: DirectoryListingItem[] = [
  { id: "l1", title: "Atelier Courtyard Loft", category: "Studio", location: "Berlin", price: "$520 / day", rating: "4.9", image: "/media/heroes/hero-04.webp", href: "#loft" },
  { id: "l2", title: "Timber & Stone Library", category: "Meeting", location: "Stockholm", price: "$380 / day", rating: "4.8", image: "/media/heroes/hero-05.webp", href: "#library" },
  { id: "l3", title: "Harbor Terrace Pavilion", category: "Offsite", location: "Oslo", price: "$890 / day", rating: "5.0", image: "/media/heroes/hero-06.webp", href: "#pavilion" },
  { id: "l4", title: "Canal Quiet Room", category: "Focus", location: "Amsterdam", price: "$240 / day", rating: "4.9", image: "/media/heroes/hero-07.webp", href: "#quiet" },
  { id: "l5", title: "Daylight Gallery Hall", category: "Events", location: "Zurich", price: "$1,150 / day", rating: "4.9", image: "/media/heroes/hero-08.webp", href: "#gallery" },
  { id: "l6", title: "Monolith Boardroom", category: "Executive", location: "London", price: "$460 / day", rating: "4.8", image: "/media/heroes/hero-01.webp", href: "#boardroom" },
];

export function ListingGrid({
  heading = "Featured spaces",
  subheading = "Hand-picked architectural rooms available for day bookings, team sprints, and workshops.",
  items = DEFAULT_ITEMS,
}: ListingGridProps) {
  return (
    <section className="w-full bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-medium tracking-wider text-brand uppercase">
              Directory
            </p>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              {heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {subheading}
            </p>
          </div>
          <a
            href="#all-spaces"
            className="inline-flex w-fit items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Explore all cities
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-foreground/30"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full border border-white/25 bg-black/50 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
                  {item.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-semibold tracking-tight text-card-foreground transition-colors group-hover:text-brand">
                    {item.title}
                  </h3>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-foreground">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                    {item.rating}
                  </span>
                </div>

                <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.location}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-border pt-4 text-sm">
                  <span className="font-semibold tabular-nums text-foreground">
                    {item.price}
                  </span>
                  <span className="text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                    View details →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ListingGrid;
