"use client";

import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";

export interface ProductCollectionItem {
  id: string;
  name: string;
  finish: string;
  price: number;
  image: string;
  badge?: string;
}

export interface ListingProductCollectionProps {
  eyebrow?: string;
  heading?: string;
  products?: ProductCollectionItem[];
}

const DEFAULT_PRODUCTS: ProductCollectionItem[] = [
  { id: "p1", name: "Opaline Pendant Lamp", finish: "Matte Chalk", price: 290, image: "/media/portfolios/portfolio-07.webp", badge: "New" },
  { id: "p2", name: "Fluted Ceramic Vessel", finish: "Bone White", price: 145, image: "/media/portfolios/portfolio-08.webp" },
  { id: "p3", name: "Monolith Desk Object", finish: "Raw Plaster", price: 110, image: "/media/portfolios/portfolio-09.webp" },
  { id: "p4", name: "Suspended Cone Light", finish: "Brushed Steel", price: 340, image: "/media/portfolios/portfolio-10.webp", badge: "Bestseller" },
];

export function ListingProductCollection({
  eyebrow = "Autumn Edition",
  heading = "Objects for quiet workspaces",
  products = DEFAULT_PRODUCTS,
}: ListingProductCollectionProps) {
  const [addedIds, setAddedIds] = useState<string[]>([]);

  function toggleCart(id: string) {
    setAddedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  return (
    <section className="w-full bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex items-end justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className="text-xs font-medium tracking-wider text-brand uppercase">
              {eyebrow}
            </p>
            <h2 className="mt-1 text-3xl font-semibold tracking-tight md:text-4xl">
              {heading}
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium tabular-nums text-foreground">
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            Bag ({addedIds.length})
          </span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => {
            const added = addedIds.includes(product.id);
            return (
              <article key={product.id} className="group flex flex-col">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-muted">
                  <img
                    src={product.image}
                    alt={`${product.name} in ${product.finish}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {product.badge ? (
                    <span className="absolute top-3 left-3 rounded-full bg-background/90 px-2.5 py-0.5 text-[11px] font-medium text-foreground shadow-sm backdrop-blur-sm">
                      {product.badge}
                    </span>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => toggleCart(product.id)}
                    className={`absolute right-3 bottom-3 left-3 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-medium backdrop-blur-sm transition-all ${
                      added
                        ? "bg-emerald-600 text-white"
                        : "bg-background/90 text-foreground hover:bg-primary hover:text-primary-foreground"
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Added to bag
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                        Add to bag
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-2">
                  <h3 className="truncate text-sm font-semibold text-foreground">
                    {product.name}
                  </h3>
                  <span className="shrink-0 text-sm font-medium tabular-nums text-foreground">
                    ${product.price}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {product.finish}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ListingProductCollection;
