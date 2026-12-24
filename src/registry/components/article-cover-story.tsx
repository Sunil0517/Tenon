import { ArrowRight, Clock } from "lucide-react";

export interface ArticleCoverStoryProps {
  eyebrow?: string;
  title?: string;
  excerpt?: string;
  image?: string;
  imageAlt?: string;
  authorName?: string;
  authorAvatar?: string;
  authorRole?: string;
  publishedAt?: string;
  readTime?: string;
  ctaLabel?: string;
  href?: string;
}

export function ArticleCoverStory({
  eyebrow = "Issue 42 · Cover Story",
  title = "Building calm interfaces for high-frequency engineering tools",
  excerpt = "When teams monitor dozens of production streams at once, visual restraint becomes a reliability feature. Here is how we stripped away alert fatigue without hiding critical telemetry.",
  image = "/media/articles/article-01.webp",
  imageAlt = "Minimal desk with pen, notebook, and espresso cup in daylight",
  authorName = "Hannah Reyes",
  authorAvatar = "/media/avatars/avatar-02.webp",
  authorRole = "Staff Product Designer",
  publishedAt = "December 18, 2026",
  readTime = "11 min read",
  ctaLabel = "Read cover story",
  href = "#cover-story",
}: ArticleCoverStoryProps) {
  return (
    <section className="w-full bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <article className="grid overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-12">
          <div className="relative min-h-[280px] overflow-hidden bg-muted lg:col-span-7 lg:min-h-[460px]">
            <img
              src={image}
              alt={imageAlt}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
            <span className="absolute top-5 left-5 rounded-full border border-white/25 bg-black/45 px-3 py-1 text-xs font-medium tracking-wide text-white backdrop-blur-sm">
              {eyebrow}
            </span>
          </div>

          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
            <div className="space-y-5">
              <div className="flex items-center gap-3 text-xs font-medium text-muted-foreground">
                <time>{publishedAt}</time>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {readTime}
                </span>
              </div>

              <h2 className="text-2xl leading-[1.15] font-semibold tracking-tight text-card-foreground sm:text-3xl lg:text-4xl">
                {title}
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {excerpt}
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-6 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={authorAvatar}
                  alt={authorName}
                  className="h-10 w-10 rounded-full border border-border object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-card-foreground">
                    {authorName}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {authorRole}
                  </p>
                </div>
              </div>

              <a
                href={href}
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                {ctaLabel}
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default ArticleCoverStory;
