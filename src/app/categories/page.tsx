import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { CATEGORIES, FAMILIES } from "@/registry/categories";
import { REGISTRY_INDEX } from "@/registry/index.generated";
import { buildCollectionJsonLd, SITE_NAME, SITE_URL } from "@/lib/seo";
import { Badge } from "@/components/ui/badge";

const TITLE = "UI Component Categories";
const DESCRIPTION =
  "Browse all 20 UI component categories organized across navigation, marketing, social proof, media, and ambient effects.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/categories` },
  openGraph: {
    siteName: SITE_NAME,
    title: `${TITLE} | ${SITE_NAME}`,
    description:
      "All 20 React & Tailwind CSS v4 component categories with live counts, intro guides, and AI prompts.",
    url: `${SITE_URL}/categories`,
  },
};

export default function CategoriesIndexPage() {
  const jsonLd = buildCollectionJsonLd(TITLE, DESCRIPTION, "/categories");
  const counts = new Map<string, number>();
  for (const item of REGISTRY_INDEX) {
    counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="border-b border-border pb-8">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand">
          Taxonomy
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Component Categories
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {CATEGORIES.length} curated categories spanning {FAMILIES.length} architectural
          families, totaling {REGISTRY_INDEX.length} standalone components.
        </p>
      </div>

      <div className="mt-12 space-y-14">
        {FAMILIES.map((family) => {
          const familyCategories = CATEGORIES.filter((c) => c.family === family);
          return (
            <section key={family} aria-labelledby={`family-${family}`}>
              <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-border/70 pb-3">
                <h2
                  id={`family-${family}`}
                  className="text-lg font-semibold tracking-tight text-foreground"
                >
                  {family}
                </h2>
                <span className="font-mono text-xs text-muted-foreground">
                  {familyCategories.length} categories
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {familyCategories.map((cat) => {
                  const count = counts.get(cat.slug) ?? 0;
                  return (
                    <Link
                      key={cat.slug}
                      href={`/categories/${cat.slug}`}
                      className="group flex flex-col rounded-xl border border-border bg-card p-5 transition-all hover:border-foreground/25 hover:shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-[15px] font-semibold tracking-tight text-foreground group-hover:text-brand">
                          {cat.name}
                        </h3>
                        <Badge variant="mono" className="tabular-nums">
                          {count}
                        </Badge>
                      </div>
                      <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-foreground">
                        {cat.description}
                      </p>
                      <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-brand">
                        <span>Explore</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
