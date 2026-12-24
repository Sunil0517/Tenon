import { ArrowUpRight, Clock, Calendar } from "lucide-react";

export interface ArticleAuthor {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  socialHandle?: string;
}

export interface RelatedArticleItem {
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  href: string;
}

export interface ArticleAuthorRelatedProps {
  heading?: string;
  author?: ArticleAuthor;
  related?: RelatedArticleItem[];
}

const DEFAULT_AUTHOR: ArticleAuthor = {
  name: "Nadia Okafor",
  role: "Principal Design Engineer",
  bio: "Leads design systems architecture and token tooling for distributed product teams. Writes weekly field notes on CSS cascade layers, motion ergonomics, and resilient React APIs.",
  avatar: "/media/avatars/avatar-04.webp",
  socialHandle: "@nadiaokafor",
};

const DEFAULT_RELATED: RelatedArticleItem[] = [
  {
    title: "Designing Accessible Focus Rings Across Layered Surfaces",
    category: "Accessibility",
    date: "Dec 12, 2026",
    readTime: "6 min read",
    image: "/media/articles/article-02.webp",
    href: "#focus-rings",
  },
  {
    title: "Why Semantic Spacing Scales Outlive Component Rewrites",
    category: "Systems",
    date: "Nov 28, 2026",
    readTime: "8 min read",
    image: "/media/articles/article-03.webp",
    href: "#semantic-spacing",
  },
  {
    title: "Zero-Runtime Theme Switching With Modern CSS Custom Properties",
    category: "Engineering",
    date: "Nov 10, 2026",
    readTime: "5 min read",
    image: "/media/articles/article-04.webp",
    href: "#theme-switching",
  },
];

export function ArticleAuthorRelated({
  heading = "Continue reading",
  author = DEFAULT_AUTHOR,
  related = DEFAULT_RELATED,
}: ArticleAuthorRelatedProps) {
  return (
    <section className="w-full bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Author bio card */}
        <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:p-8">
          <img
            src={author.avatar}
            alt={author.name}
            className="h-20 w-20 shrink-0 rounded-full border border-border object-cover sm:h-24 sm:w-24"
          />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                  Written by
                </p>
                <h3 className="text-xl font-semibold tracking-tight text-card-foreground">
                  {author.name}
                </h3>
              </div>
              {author.socialHandle ? (
                <span className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                  {author.socialHandle}
                </span>
              ) : null}
            </div>
            <p className="text-sm font-medium text-brand">{author.role}</p>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {author.bio}
            </p>
          </div>
        </div>

        {/* Related articles */}
        <div className="mt-14">
          <div className="mb-8 flex items-end justify-between gap-4 border-b border-border pb-4">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              {heading}
            </h2>
            <a
              href="#all-articles"
              className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              All essays
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-foreground/30"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="mb-2 inline-flex w-fit rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                    {item.category}
                  </span>
                  <h3 className="text-base leading-snug font-semibold text-card-foreground transition-colors group-hover:text-brand">
                    {item.title}
                  </h3>
                  <div className="mt-auto flex items-center gap-4 pt-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.readTime}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ArticleAuthorRelated;
