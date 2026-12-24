import { ArrowUpRight, Clock } from "lucide-react";

export interface FeaturedArticleItem {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author: string;
  href: string;
}

export interface ArticleFeaturedGridProps {
  heading?: string;
  lead?: FeaturedArticleItem;
  secondary?: FeaturedArticleItem[];
}

const DEFAULT_LEAD: FeaturedArticleItem = {
  title: "How we cut layout shift to zero across 200+ interactive components",
  excerpt: "A practical look at intrinsic aspect ratios, server-computed skeleton dimensions, and font-metric overrides that keep pages anchored on slow connections.",
  category: "Performance",
  date: "Dec 19, 2026",
  readTime: "9 min read",
  image: "/media/articles/article-08.webp",
  author: "Devon Patel",
  href: "#zero-cls",
};

const DEFAULT_SECONDARY: FeaturedArticleItem[] = [
  {
    title: "Motion Choreography Without CPU Jank",
    excerpt: "Why sticking to transform and opacity unlocks consistent 120Hz scrolling across desktop and mobile.",
    category: "Animation",
    date: "Dec 09, 2026",
    readTime: "7 min read",
    image: "/media/articles/article-02.webp",
    author: "Claire Novak",
    href: "#motion-choreography",
  },
  {
    title: "Token Naming Patterns That Survive Rebrands",
    excerpt: "Move away from raw color names toward intent-driven surfaces, borders, and focus rings.",
    category: "Design Systems",
    date: "Nov 30, 2026",
    readTime: "6 min read",
    image: "/media/articles/article-03.webp",
    author: "Mateo Alvarez",
    href: "#token-naming",
  },
  {
    title: "Server-First Documentation Sites at Scale",
    excerpt: "Lessons from statically compiling hundreds of MDX guides and interactive demos in under three seconds.",
    category: "Architecture",
    date: "Nov 18, 2026",
    readTime: "8 min read",
    image: "/media/articles/article-04.webp",
    author: "Amina Yusuf",
    href: "#server-docs",
  },
];

export function ArticleFeaturedGrid({
  heading = "Latest from the journal",
  lead = DEFAULT_LEAD,
  secondary = DEFAULT_SECONDARY,
}: ArticleFeaturedGridProps) {
  return (
    <section className="w-full bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex items-end justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className="text-xs font-medium tracking-wider text-brand uppercase">
              Journal
            </p>
            <h2 className="mt-1 text-3xl font-semibold tracking-tight md:text-4xl">
              {heading}
            </h2>
          </div>
          <a
            href="#archive"
            className="hidden items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
          >
            Browse archive
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Primary lead article */}
          <a
            href={lead.href}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-foreground/30 lg:col-span-7"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
              <img
                src={lead.image}
                alt={lead.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="rounded-md bg-brand/10 px-2 py-0.5 font-medium text-brand">
                  {lead.category}
                </span>
                <span>{lead.date}</span>
              </div>
              <h3 className="mt-4 text-2xl leading-tight font-semibold tracking-tight text-card-foreground transition-colors group-hover:text-brand sm:text-3xl">
                {lead.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {lead.excerpt}
              </p>
              <div className="mt-auto flex items-center justify-between pt-6 text-xs font-medium text-muted-foreground">
                <span className="text-foreground">{lead.author}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {lead.readTime}
                </span>
              </div>
            </div>
          </a>

          {/* Stacked secondary articles */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {secondary.map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="group flex gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-foreground/30"
              >
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-muted sm:h-28 sm:w-28">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                    <span className="font-medium text-brand">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.readTime}</span>
                  </div>
                  <h3 className="mt-1.5 line-clamp-2 text-base leading-snug font-semibold text-card-foreground transition-colors group-hover:text-brand">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {item.excerpt}
                  </p>
                  <p className="mt-auto pt-2 text-[11px] font-medium text-muted-foreground">
                    {item.author} · {item.date}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ArticleFeaturedGrid;
