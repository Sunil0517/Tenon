import Link from "next/link";
import { Logo } from "./Logo";
import { CATEGORIES } from "@/registry/categories";
import { Badge } from "@/components/ui/badge";
import { GITHUB_URL } from "@/lib/seo";

const TOP_CATEGORY_SLUGS = [
  "hero-sections",
  "navigation-headers",
  "bento-grids",
  "feature-sections",
  "pricing-sections",
  "cta-sections",
  "testimonials",
  "footers",
];

export function Footer() {
  const featuredCategories = TOP_CATEGORY_SLUGS.map((slug) =>
    CATEGORIES.find((c) => c.slug === slug)
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <footer className="border-t border-border bg-card/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center">
              <Logo size={22} />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Modular, open-source UI components built with Next.js, React, and Tailwind CSS v4.
              Copy standalone TSX or generate structured AI prompts for any stack.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <Badge variant="mono">MIT License</Badge>
              <Badge variant="mono">Tailwind v4</Badge>
              <a
                href="https://www.npmjs.com/package/tenon-ui"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Badge variant="brand" className="font-mono hover:opacity-90">
                  npm: tenon-ui
                </Badge>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            <div>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Library
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/components" className="text-foreground/80 transition-colors hover:text-foreground">
                    All Components
                  </Link>
                </li>
                <li>
                  <Link href="/categories" className="text-foreground/80 transition-colors hover:text-foreground">
                    All Categories
                  </Link>
                </li>
                <li>
                  <Link href="/prompts" className="text-foreground/80 transition-colors hover:text-foreground">
                    Prompt Studio
                  </Link>
                </li>
                <li>
                  <Link href="/saved" className="text-foreground/80 transition-colors hover:text-foreground">
                    Saved Collection
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Categories
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {featuredCategories.slice(0, 4).map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/categories/${cat.slug}`}
                      className="text-foreground/80 transition-colors hover:text-foreground"
                    >
                      {cat.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                More Sections
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {featuredCategories.slice(4, 8).map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/categories/${cat.slug}`}
                      className="text-foreground/80 transition-colors hover:text-foreground"
                    >
                      {cat.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Tenon UI by{" "}
            <a
              href="https://github.com/Sunil0517"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground hover:underline"
            >
              Sunil0517
            </a>
            . Open source under the MIT License.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="https://www.npmjs.com/package/tenon-ui"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              npm
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              GitHub
            </a>
            <Link href="/llms.txt" className="hover:text-foreground">
              llms.txt
            </Link>
            <Link href="/sitemap.xml" className="hover:text-foreground">
              Sitemap
            </Link>
            <Link href="/robots.txt" className="hover:text-foreground">
              Robots
            </Link>
            <span className="font-mono text-[11px]">Next.js · React 19 · TypeScript</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
