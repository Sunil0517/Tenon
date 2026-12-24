import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, ChevronDown, ChevronRight, Layers } from "lucide-react";
import { CATEGORIES, getCategoryBySlug } from "@/registry/categories";
import { REGISTRY_INDEX } from "@/registry/index.generated";
import { buildCategoryJsonLd, buildCategoryMetadata } from "@/lib/seo";
import { ComponentCard } from "@/components/explorer/ComponentCard";
import { Badge } from "@/components/ui/badge";
import { buttonClassName } from "@/components/ui/button";

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Category Not Found" };
  const count = REGISTRY_INDEX.filter((item) => item.category === category.slug).length;
  return buildCategoryMetadata(category, count);
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const items = REGISTRY_INDEX.filter((item) => item.category === category.slug);
  const relatedCategories = category.relatedCategories
    .map((relSlug) => getCategoryBySlug(relSlug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const jsonLd = buildCategoryJsonLd(category, items);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link href="/categories" className="hover:text-foreground">
          Categories
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-foreground">{category.name}</span>
      </nav>

      <header className="border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="brand">{category.family}</Badge>
          <Badge variant="mono" className="tabular-nums">
            {items.length} component{items.length === 1 ? "" : "s"}
          </Badge>
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {category.name}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
          {category.intro}
        </p>
      </header>

      {items.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((entry) => (
            <ComponentCard key={entry.slug} entry={entry} />
          ))}
        </div>
      ) : (
        <div className="my-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-muted text-muted-foreground">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-foreground">
            No {category.shortName.toLowerCase()} compiled yet
          </h2>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            Check back after the registry compiles, or explore all available categories.
          </p>
          <Link
            href="/components"
            className={buttonClassName({ variant: "outline", size: "md", className: "mt-5" })}
          >
            Browse All Components
          </Link>
        </div>
      )}

      {category.faqs.length > 0 ? (
        <section aria-labelledby="faq-heading" className="mt-16 border-t border-border pt-12">
          <h2
            id="faq-heading"
            className="text-xl font-semibold tracking-tight text-foreground"
          >
            Frequently asked questions
          </h2>
          <div className="mt-6 max-w-3xl divide-y divide-border rounded-xl border border-border bg-card">
            {category.faqs.map((faq) => (
              <details key={faq.question} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-foreground">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      ) : null}

      {relatedCategories.length > 0 ? (
        <section aria-labelledby="related-cats-heading" className="mt-16 border-t border-border pt-12">
          <h2
            id="related-cats-heading"
            className="text-xl font-semibold tracking-tight text-foreground"
          >
            Related categories
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedCategories.map((rel) => {
              const relCount = REGISTRY_INDEX.filter(
                (item) => item.category === rel.slug
              ).length;
              return (
                <Link
                  key={rel.slug}
                  href={`/categories/${rel.slug}`}
                  className="group flex flex-col rounded-xl border border-border bg-card p-4 transition-colors hover:border-foreground/25 hover:bg-accent/40"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-foreground group-hover:text-brand">
                      {rel.shortName}
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                      {relCount}
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">
                    {rel.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-brand">
                    View
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      ) : null}
    </div>
  );
}
