"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, RotateCcw, Search, X } from "lucide-react";

export interface FilterableArticleItem {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
}

export interface ContentCategoryFilterProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  items?: FilterableArticleItem[];
  searchPlaceholder?: string;
  className?: string;
}

const DEFAULT_ITEMS: FilterableArticleItem[] = [
  {
    id: "art-1",
    title: "Designing multi-theme tokens that scale past one product",
    excerpt:
      "How semantic color roles eliminate drift across marketing pages, web apps, and embedded widgets.",
    category: "Design Systems",
    date: "Dec 12, 2026",
    readTime: "6 min",
    imageSrc: "/media/articles/article-01.webp",
    imageAlt: "Clean studio desk displaying modular grid sketches",
    href: "#article-1",
  },
  {
    id: "art-2",
    title: "Predicting Core Web Vitals regressions before merge",
    excerpt:
      "Automated checks that isolate layout shifts and oversized media bundles inside every pull request.",
    category: "Engineering",
    date: "Dec 04, 2026",
    readTime: "8 min",
    imageSrc: "/media/articles/article-02.webp",
    imageAlt: "Architectural glass facade reflecting daylight geometry",
    href: "#article-2",
  },
  {
    id: "art-3",
    title: "Structuring information architecture for growing docs sites",
    excerpt:
      "When flat navigation breaks down and how progressive grouping keeps search and browsing fast.",
    category: "Architecture",
    date: "Nov 22, 2026",
    readTime: "5 min",
    imageSrc: "/media/articles/article-03.webp",
    imageAlt: "Minimalist wooden workspace with organized notebooks",
    href: "#article-3",
  },
  {
    id: "art-4",
    title: "Writing interface microcopy people actually trust",
    excerpt:
      "Practical patterns for empty states, billing notices, and error recovery that calm frustrated readers.",
    category: "Strategy",
    date: "Nov 15, 2026",
    readTime: "4 min",
    imageSrc: "/media/articles/article-04.webp",
    imageAlt: "Editorial print layout resting on a textured stone table",
    href: "#article-4",
  },
  {
    id: "art-5",
    title: "Accessible motion recipes with Framer Motion",
    excerpt:
      "Balancing tactile feedback and crisp transitions while honoring reduced-motion preferences everywhere.",
    category: "Engineering",
    date: "Nov 03, 2026",
    readTime: "7 min",
    imageSrc: "/media/articles/article-05.webp",
    imageAlt: "Soft studio lighting across sculpted concrete curves",
    href: "#article-5",
  },
  {
    id: "art-6",
    title: "Auditing contrast across nested card surfaces",
    excerpt:
      "A field checklist for checking borders, secondary labels, and interactive states in dark mode.",
    category: "Design Systems",
    date: "Oct 21, 2026",
    readTime: "5 min",
    imageSrc: "/media/articles/article-06.webp",
    imageAlt: "Balanced monochrome interior shadow study",
    href: "#article-6",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function ContentCategoryFilter({
  eyebrow = "Library & Notes",
  heading = "Browse essays by discipline",
  subtitle = "Filter our field notes across systems, architecture, engineering, and product strategy.",
  items = DEFAULT_ITEMS,
  searchPlaceholder = "Search titles or topics...",
  className = "",
}: ContentCategoryFilterProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState<string>("");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category)));
    return ["All", ...unique];
  }, [items]);

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCat =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesQuery =
        normalized.length === 0 ||
        item.title.toLowerCase().includes(normalized) ||
        item.excerpt.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized);
      return matchesCat && matchesQuery;
    });
  }, [items, query, selectedCategory]);

  const resetFilters = () => {
    setSelectedCategory("All");
    setQuery("");
  };

  return (
    <section
      className={`w-full bg-background py-20 text-foreground sm:py-24 ${className}`}
      aria-labelledby="category-filter-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">
            {eyebrow}
          </p>
          <h2
            id="category-filter-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {subtitle}
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter by category"
          >
            {categories.map((category) => {
              const active = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label="Search articles"
              className="w-full rounded-lg border border-input bg-card py-2 pl-9 pr-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/25"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-mono tabular-nums">
            Showing {filteredItems.length} of {items.length} entries
          </span>
          {(selectedCategory !== "All" || query.length > 0) && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 font-medium text-foreground underline-offset-4 hover:underline"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset filters
            </button>
          )}
        </div>

        {filteredItems.length > 0 ? (
          <motion.div
            layout={!prefersReduced}
            className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.article
                  key={item.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: prefersReduced ? 0 : 0.25, ease: EASE_OUT }}
                  className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-foreground/25"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                      <span className="rounded-md bg-secondary px-2 py-0.5 font-mono text-[11px] font-medium text-secondary-foreground">
                        {item.category}
                      </span>
                      <span className="font-mono tabular-nums">{item.readTime}</span>
                    </div>
                    <h3 className="mt-3.5 text-lg font-semibold leading-snug tracking-tight text-card-foreground">
                      <a
                        href={item.href}
                        className="inline-flex items-start justify-between gap-2 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span>{item.title}</span>
                        <ArrowUpRight
                          className="mt-1 h-4 w-4 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </a>
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {item.excerpt}
                    </p>
                    <p className="mt-5 border-t border-border/70 pt-3 font-mono text-[11px] text-muted-foreground">
                      {item.date}
                    </p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/60 px-6 py-16 text-center"
          >
            <Search
              className="h-8 w-8 text-muted-foreground/70"
              aria-hidden="true"
            />
            <h3 className="mt-4 text-base font-semibold text-foreground">
              No matching articles found
            </h3>
            <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
              Try a broader search term or switch back to all categories to explore the full archive.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Show all articles
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default ContentCategoryFilter;
