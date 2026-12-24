import { Wifi, Coffee, Monitor, Sun, VolumeX, Bike, Clock, KeyRound } from "lucide-react";

export interface AmenityItem {
  id: string;
  icon: "wifi" | "coffee" | "monitor" | "sun" | "quiet" | "bike" | "clock" | "key";
  label: string;
  detail: string;
  included: boolean;
}

export interface ListingAmenityGridProps {
  heading?: string;
  subheading?: string;
  amenities?: AmenityItem[];
}

const DEFAULT_AMENITIES: AmenityItem[] = [
  { id: "a1", icon: "wifi", label: "Fiber Connectivity", detail: "Symmetric 2 Gbps redundant lines", included: true },
  { id: "a2", icon: "monitor", label: "5K Reference Displays", detail: "Calibrated USB-C desks ready to plug in", included: true },
  { id: "a3", icon: "quiet", label: "Acoustic Booths", detail: "Six private soundproof call rooms", included: true },
  { id: "a4", icon: "coffee", label: "Espresso Bar", detail: "Single-origin beans roasted weekly", included: true },
  { id: "a5", icon: "sun", label: "South-Facing Daylight", detail: "Floor-to-ceiling low-glare glazing", included: true },
  { id: "a6", icon: "bike", label: "Indoor Bike Storage", detail: "Secured racks with repair stand", included: true },
  { id: "a7", icon: "clock", label: "24/7 Keycard Access", detail: "Flexible hours for global teams", included: true },
  { id: "a8", icon: "key", label: "Private Team Suites", detail: "Dedicated lockable offices for 4–18", included: false },
];

function renderAmenityIcon(icon: AmenityItem["icon"]) {
  const cls = "h-5 w-5 text-brand";
  switch (icon) {
    case "wifi":
      return <Wifi className={cls} aria-hidden="true" />;
    case "coffee":
      return <Coffee className={cls} aria-hidden="true" />;
    case "monitor":
      return <Monitor className={cls} aria-hidden="true" />;
    case "sun":
      return <Sun className={cls} aria-hidden="true" />;
    case "quiet":
      return <VolumeX className={cls} aria-hidden="true" />;
    case "bike":
      return <Bike className={cls} aria-hidden="true" />;
    case "clock":
      return <Clock className={cls} aria-hidden="true" />;
    case "key":
      return <KeyRound className={cls} aria-hidden="true" />;
  }
}

export function ListingAmenityGrid({
  heading = "Workspace amenities",
  subheading = "Everything required for focused deep work, team offsites, and long studio sessions.",
  amenities = DEFAULT_AMENITIES,
}: ListingAmenityGridProps) {
  return (
    <section className="w-full bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 max-w-2xl space-y-2">
          <p className="text-xs font-medium tracking-wider text-brand uppercase">
            Included Amenities
          </p>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            {heading}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {subheading}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.map((item) => (
            <div
              key={item.id}
              className="flex flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-foreground/30"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-muted/60">
                  {renderAmenityIcon(item.icon)}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                    item.included
                      ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {item.included ? "Included" : "Add-on"}
                </span>
              </div>
              <h3 className="mt-4 text-sm font-semibold text-card-foreground">
                {item.label}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ListingAmenityGrid;
