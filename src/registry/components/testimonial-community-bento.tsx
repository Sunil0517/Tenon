import { BadgeCheck, Star } from "lucide-react";

export interface CommunityPost {
  id: string;
  author: string;
  handle: string;
  avatar: string;
  content: string;
  date: string;
  verified?: boolean;
}

export interface TestimonialCommunityBentoProps {
  eyebrow?: string;
  heading?: string;
  featuredQuote?: string;
  featuredAuthor?: string;
  featuredRole?: string;
  featuredCompany?: string;
  featuredAvatar?: string;
  featuredLogo?: string;
  metricValue?: string;
  metricLabel?: string;
  metricFootnote?: string;
  posts?: CommunityPost[];
  className?: string;
}

const DEFAULT_POSTS: CommunityPost[] = [
  {
    id: "p1",
    author: "Samira Patel",
    handle: "@samirapatel_ui",
    avatar: "/media/avatars/avatar-02.webp",
    content:
      "Replaced three brittle accordion and quote packages in one PR. Bundle size dropped and dark mode contrast actually matches our design system.",
    date: "Dec 18",
    verified: true,
  },
  {
    id: "p2",
    author: "Daniel Osei",
    handle: "@dosei_builds",
    avatar: "/media/avatars/avatar-05.webp",
    content:
      "Honest take: most component libraries look great in screenshots and fall apart with real copy. These layouts handle long German and French strings cleanly.",
    date: "Dec 14",
    verified: true,
  },
  {
    id: "p3",
    author: "Claire Beaumont",
    handle: "@clairebeaumont",
    avatar: "/media/avatars/avatar-08.webp",
    content:
      "Our PM asked why the new changelog and proof wall felt so calm. Semantic Tailwind tokens with zero loud gradients—turns out restraint converts better.",
    date: "Dec 09",
  },
  {
    id: "p4",
    author: "Riku Takahashi",
    handle: "@riku_t",
    avatar: "/media/avatars/avatar-14.webp",
    content:
      "Zero lock-in, readable TypeScript props, and every animated block respects prefers-reduced-motion. Bookmarked immediately.",
    date: "Dec 03",
    verified: true,
  },
];

export function TestimonialCommunityBento({
  eyebrow = "From the community",
  heading = "Stories shared by designers and engineers",
  featuredQuote = "Our entire product marketing refresh shipped in two sprints instead of two quarters. We kept full control over our codebase, dropped legacy CSS overrides, and saw a 24% lift in enterprise demo requests.",
  featuredAuthor = "Owen Gallagher",
  featuredRole = "Head of Brand Systems",
  featuredCompany = "fieldnote",
  featuredAvatar = "/media/avatars/avatar-11.webp",
  featuredLogo = "/media/logos/fieldnote.svg",
  metricValue = "4.9",
  metricLabel = "Average team rating",
  metricFootnote = "Across 1,840+ product and engineering teams",
  posts = DEFAULT_POSTS,
  className = "",
}: TestimonialCommunityBentoProps) {
  return (
    <section
      className={`bg-background py-20 sm:py-24 ${className}`}
      aria-labelledby="community-bento-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand">
            {eyebrow}
          </p>
          <h2
            id="community-bento-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {heading}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Featured hero quote spanning 2 columns on desktop */}
          <figure className="flex flex-col justify-between rounded-2xl border border-border bg-card p-7 sm:p-9 md:col-span-2">
            <div>
              <img
                src={featuredLogo}
                alt={featuredCompany}
                className="mb-8 h-6 w-auto opacity-85 dark:invert"
              />
              <blockquote className="text-xl font-medium leading-[1.5] tracking-tight text-card-foreground sm:text-2xl">
                &ldquo;{featuredQuote}&rdquo;
              </blockquote>
            </div>
            <figcaption className="mt-8 flex items-center gap-3.5 border-t border-border/70 pt-6">
              <img
                src={featuredAvatar}
                alt={featuredAuthor}
                className="h-11 w-11 rounded-full object-cover ring-1 ring-border"
              />
              <div>
                <div className="text-sm font-semibold text-foreground">
                  {featuredAuthor}
                </div>
                <div className="text-xs text-muted-foreground">
                  {featuredRole}, {featuredCompany}
                </div>
              </div>
            </figcaption>
          </figure>

          {/* Compact metric tile */}
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-primary p-7 text-primary-foreground sm:p-8">
            <div className="flex items-center gap-1" aria-label="Rated 4.9 out of 5 stars">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="h-4 w-4 fill-current text-primary-foreground"
                  aria-hidden="true"
                />
              ))}
            </div>
            <div className="my-8">
              <div className="flex items-baseline gap-1.5 tabular-nums">
                <span className="text-5xl font-semibold tracking-tight sm:text-6xl">
                  {metricValue}
                </span>
                <span className="text-lg opacity-65">/ 5</span>
              </div>
              <p className="mt-2 text-sm font-medium">{metricLabel}</p>
            </div>
            <p className="text-xs leading-relaxed opacity-75">
              {metricFootnote}
            </p>
          </div>

          {/* Crisp tweet-style cards */}
          {posts.slice(0, 3).map((post) => (
            <article
              key={post.id}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/20"
            >
              <div>
                <div className="flex items-center gap-3">
                  <img
                    src={post.avatar}
                    alt={post.author}
                    className="h-10 w-10 rounded-full object-cover ring-1 ring-border"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="truncate text-sm font-semibold text-foreground">
                        {post.author}
                      </span>
                      {post.verified && (
                        <BadgeCheck
                          className="h-3.5 w-3.5 shrink-0 text-brand"
                          aria-label="Verified customer"
                        />
                      )}
                    </div>
                    <div className="truncate text-xs text-muted-foreground">
                      {post.handle}
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-card-foreground">
                  {post.content}
                </p>
              </div>
              <div className="mt-5 text-xs text-muted-foreground">
                {post.date}
              </div>
            </article>
          ))}

          {/* Optional 4th post rendered full-width sleek strip if provided */}
          {posts[3] && (
            <article className="flex flex-col gap-4 rounded-2xl border border-border bg-muted/40 p-6 sm:flex-row sm:items-center sm:justify-between md:col-span-2 lg:col-span-3">
              <div className="flex items-center gap-3.5 sm:max-w-xs sm:shrink-0">
                <img
                  src={posts[3].avatar}
                  alt={posts[3].author}
                  className="h-10 w-10 rounded-full object-cover ring-1 ring-border"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="truncate text-sm font-semibold text-foreground">
                      {posts[3].author}
                    </span>
                    {posts[3].verified && (
                      <BadgeCheck
                        className="h-3.5 w-3.5 shrink-0 text-brand"
                        aria-label="Verified customer"
                      />
                    )}
                  </div>
                  <div className="truncate text-xs text-muted-foreground">
                    {posts[3].handle} &middot; {posts[3].date}
                  </div>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-foreground sm:flex-1 sm:text-right">
                &ldquo;{posts[3].content}&rdquo;
              </p>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}

export default TestimonialCommunityBento;
