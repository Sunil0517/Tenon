import type { RegistryIndexEntry } from "@/registry/types";
import { ComponentCard } from "@/components/explorer/ComponentCard";

interface RelatedGridProps {
  items: RegistryIndexEntry[];
  title?: string;
}

export function RelatedGrid({ items, title = "Related components" }: RelatedGridProps) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="related-heading" className="mt-16 border-t border-border pt-12">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2
          id="related-heading"
          className="text-xl font-semibold tracking-tight text-foreground"
        >
          {title}
        </h2>
        <span className="font-mono text-xs text-muted-foreground">
          {items.length} suggestions
        </span>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <ComponentCard key={item.slug} entry={item} />
        ))}
      </div>
    </section>
  );
}
