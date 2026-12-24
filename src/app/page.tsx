import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Code2,
  FolderOpen,
  Image as ImageIcon,
  Layers,
  Sparkles,
  Zap,
} from "lucide-react";
import { CATEGORIES } from "@/registry/categories";
import { REGISTRY_INDEX } from "@/registry/index.generated";
import { ComponentCard } from "@/components/explorer/ComponentCard";
import { SearchTriggerButton } from "@/components/site/CommandSearch";
import { CopyButton } from "@/components/detail/CopyButton";
import { Badge } from "@/components/ui/badge";
import { buttonClassName } from "@/components/ui/button";

const SAMPLE_TSX = `import { ArrowRight } from "lucide-react";

export function SectionCta({
  headline = "Ship interfaces with precision.",
  primaryLabel = "Explore Library",
}) {
  return (
    <section className="border-t border-border bg-card py-20">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-foreground">
          {headline}
        </h2>
        <button className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-brand-foreground">
          {primaryLabel}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}`;

const SAMPLE_PROMPT = `# Implement "Section CTA" (\`section-cta\`)

- **Target Stack:** Next.js (App Router) + Tailwind CSS v4
- **Palette Mood:** Neutral Graphite (\`--brand: #3b5bdb\`)
- **Motion Profile:** Subtle (150ms–250ms ease-out)

## Layout & Structure
Centered single-column band inside \`max-w-4xl\`, hairline top border,
generous vertical rhythm (\`py-20\`), and single decisive CTA button.

## Tokens & Accessibility
- Use semantic tokens: \`bg-card\`, \`border-border\`, \`text-foreground\`, \`bg-brand\`.
- Support light/dark themes automatically via CSS variables.
- Ensure keyboard focus rings and WCAG AA contrast.`;

export default function HomePage() {
  const totalCount = REGISTRY_INDEX.length;
  const categoryCounts = new Map<string, number>();
  for (const item of REGISTRY_INDEX) {
    categoryCounts.set(item.category, (categoryCounts.get(item.category) ?? 0) + 1);
  }

  const featuredItems = REGISTRY_INDEX.filter((item) => item.featured).slice(0, 6);
  const flagshipItems = featuredItems.length > 0 ? featuredItems : REGISTRY_INDEX.slice(0, 6);

  const animatedItems = REGISTRY_INDEX.filter(
    (item) => item.isAnimated || item.motionLevel !== "static"
  ).slice(0, 3);

  const newestItems = [...REGISTRY_INDEX]
    .sort((a, b) => (b.addedAt || "").localeCompare(a.addedAt || ""))
    .slice(0, 3);

  const homeFaqs = [
    {
      question: "What is Tenon UI?",
      answer: `Tenon UI (also known as TenonUI) is a free, open-source library of ${totalCount} standalone React, Next.js, and Tailwind CSS v4 UI components across ${CATEGORIES.length} categories. Every component includes live responsive previews, light/dark theme presets, copy-paste TSX source code, and a structured AI prompt.`,
    },
    {
      question: "Are Tenon UI components free for commercial projects?",
      answer:
        "Yes. Every component in Tenon UI is released under the MIT license, making it free for personal projects, startups, agencies, and commercial SaaS products with no attribution required.",
    },
    {
      question: "How do I use Tenon UI with Cursor, Claude, ChatGPT, or Gemini?",
      answer:
        "Open any component detail page or the AI Prompt Studio to generate a component-specific Markdown prompt. Tune your target stack (Next.js, React + Vite, or plain HTML), palette mood, motion intensity, and brand context, then paste it straight into your AI editor.",
    },
    {
      question: "Do components support dark mode and custom Tailwind v4 themes?",
      answer:
        "Yes. Components use Shadcn-compatible Tailwind CSS v4 semantic tokens supporting light mode, dark mode, 40+ built-in tweakcn color presets, and live community theme imports from tweakcn.com/community.",
    },
    {
      question: "Do I need to install a Tenon npm package?",
      answer:
        "No runtime npm library is required — every component is editable standalone TSX with zero lock-in. For faster setup, you can optionally run our zero-dependency CLI (`npx tenon-ui init`, `npx tenon-ui add <slug>`, or `npx tenon-ui prompt <slug>`) or install via `npx shadcn@latest add`, copying clean source files and local assets straight into your project.",
    },
  ];

  const homeFaqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }}
      />
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-background">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tenon-dot-grid opacity-70 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_40%,transparent_100%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              <span className="font-mono font-medium text-foreground tabular-nums">
                {totalCount} components
              </span>
              <span className="text-border">·</span>
              <span className="text-muted-foreground">
                {CATEGORIES.length} categories
              </span>
              <span className="hidden text-border sm:inline">·</span>
              <span className="hidden text-muted-foreground sm:inline">MIT Open Source</span>
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
              Modular UI components.{" "}
              <span className="text-muted-foreground">Ready for code and AI.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Tenon UI gives you architectural React, Next.js, and Tailwind CSS v4 sections
              with light/dark tokens, standalone TSX source, and structured AI prompts you
              can paste into any editor or stack.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/components"
                className={buttonClassName({ variant: "brand", size: "lg" })}
              >
                Explore Components
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/prompts"
                className={buttonClassName({ variant: "outline", size: "lg" })}
              >
                <Sparkles className="h-4 w-4 text-brand" aria-hidden="true" />
                Open Prompt Studio
              </Link>
            </div>

            <div className="mt-7 flex flex-col items-center justify-center gap-3">
              <div className="inline-flex max-w-full items-center gap-3 rounded-lg border border-border bg-card px-3.5 py-2 shadow-xs">
                <span className="font-mono text-[11px] font-medium text-brand select-none">
                  $
                </span>
                <code className="overflow-x-auto font-mono text-xs text-foreground whitespace-nowrap">
                  npx tenon-ui init
                </code>
                <CopyButton text="npx tenon-ui init" label="Copy" />
                <span className="hidden text-border sm:inline" aria-hidden="true">
                  |
                </span>
                <a
                  href="https://www.npmjs.com/package/tenon-ui"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden shrink-0 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground sm:inline"
                >
                  npm: tenon-ui
                </a>
              </div>
              <SearchTriggerButton />
            </div>
          </div>
        </div>
      </section>

      {/* Category strip */}
      <section aria-labelledby="categories-strip-heading" className="border-b border-border bg-card/50">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2
              id="categories-strip-heading"
              className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground"
            >
              Browse by Category
            </h2>
            <Link
              href="/categories"
              className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline"
            >
              All {CATEGORIES.length} categories
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const count = categoryCounts.get(cat.slug) ?? 0;
              return (
                <Link
                  key={cat.slug}
                  href={`/categories/${cat.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-foreground/25 hover:bg-accent"
                >
                  <span>{cat.shortName}</span>
                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                    {count}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Flagship Featured Grid */}
      <section aria-labelledby="featured-heading" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand">
              Flagship Selection
            </p>
            <h2
              id="featured-heading"
              className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              Built for production landing pages
            </h2>
          </div>
          <Link
            href="/components"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            View full library
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {flagshipItems.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {flagshipItems.map((entry) => (
              <ComponentCard key={entry.slug} entry={entry} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 py-20 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-muted text-muted-foreground">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-foreground">
              Registry is ready for components
            </h3>
            <p className="mt-1.5 max-w-md text-sm text-muted-foreground">
              No compiled components are indexed yet. Browse the {CATEGORIES.length}{" "}
              categories or open the Prompt Studio while modules are being compiled.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/categories"
                className={buttonClassName({ variant: "default", size: "md" })}
              >
                <FolderOpen className="h-4 w-4" aria-hidden="true" />
                Explore Categories
              </Link>
              <Link
                href="/prompts"
                className={buttonClassName({ variant: "outline", size: "md" })}
              >
                Open Prompt Studio
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Dual Workflow: Copy TSX vs AI Prompt */}
      <section aria-labelledby="workflow-heading" className="border-y border-border bg-muted/35">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="brand">Dual Workflow</Badge>
            <h2
              id="workflow-heading"
              className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              One component. Two ways to ship.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Drop clean TypeScript directly into your Next.js codebase, or copy a
              structured Markdown specification tailored for Cursor, Claude, or plain HTML.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-xs">
              <div className="flex items-center justify-between border-b border-border bg-muted/50 px-4 py-2.5">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-foreground">
                  <Code2 className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                  section-cta.tsx
                </span>
                <Badge variant="mono">Copy TSX</Badge>
              </div>
              <pre className="flex-1 overflow-x-auto p-5 font-mono text-[12px] leading-[1.65] text-foreground">
                <code>{SAMPLE_TSX}</code>
              </pre>
            </div>

            <div className="flex flex-col overflow-hidden rounded-xl border border-brand/30 bg-card shadow-xs">
              <div className="flex items-center justify-between border-b border-brand/20 bg-brand/5 px-4 py-2.5">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-foreground">
                  <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  section-cta.prompt.md
                </span>
                <Badge variant="brand">AI Prompt</Badge>
              </div>
              <pre className="flex-1 overflow-x-auto p-5 font-mono text-[12px] leading-[1.65] whitespace-pre-wrap text-foreground">
                <code>{SAMPLE_PROMPT}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Animated & Recently Added Highlights (only when populated) */}
      {animatedItems.length > 0 || newestItems.length > 0 ? (
        <section className="mx-auto max-w-7xl space-y-16 px-4 py-20 sm:px-6 lg:px-8">
          {animatedItems.length > 0 ? (
            <div>
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    Motion & WebGL
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                    Animated highlights
                  </h2>
                </div>
                <Link
                  href="/components?sort=animated"
                  className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline"
                >
                  See all animated
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {animatedItems.map((entry) => (
                  <ComponentCard key={entry.slug} entry={entry} />
                ))}
              </div>
            </div>
          ) : null}

          {newestItems.length > 0 ? (
            <div>
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    Latest Additions
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                    Recently added
                  </h2>
                </div>
                <Link
                  href="/components?sort=newest"
                  className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline"
                >
                  Browse newest
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {newestItems.map((entry) => (
                  <ComponentCard key={entry.slug} entry={entry} />
                ))}
              </div>
            </div>
          ) : null}
        </section>
      ) : null}

      {/* Developer Benefits */}
      <section aria-labelledby="benefits-heading" className="border-t border-border bg-card/40">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <h2 id="benefits-heading" className="sr-only">
            Why developers choose Tenon UI
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-muted text-foreground">
                <Code2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">
                Standalone TSX & CLI
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Zero lock-in or bloated runtime wrapper packages. Copy files directly, or run{" "}
                <code className="rounded bg-muted px-1 py-0.5 font-mono text-[11px] text-foreground">
                  npx tenon-ui add
                </code>{" "}
                to install TSX, local assets, and peer deps in one step.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-brand/25 bg-brand/10 text-brand">
                <Zap className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">
                Structured AI Prompts
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Switch between Next.js, React + Vite, or plain HTML, tune color mood and
                motion intensity, and compose multiple saved sections into one page prompt.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-muted text-foreground">
                <ImageIcon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">
                Local Open-License Assets
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Self-hosted imagery under <code className="font-mono text-xs">/media/</code>{" "}
                with zero flaky third-party URLs. Preview reliably offline and swap assets
                in seconds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (AEO / SXO) */}
      <section
        aria-labelledby="home-faq-heading"
        className="border-t border-border bg-background"
      >
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand">
              FAQ
            </p>
            <h2
              id="home-faq-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              Frequently asked questions
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Quick answers about copying components, AI prompts, licensing, and themes.
            </p>
          </div>

          <div className="mt-10 divide-y divide-border rounded-xl border border-border bg-card">
            {homeFaqs.map((faq) => (
              <details key={faq.question} className="group p-5 sm:p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-foreground sm:text-base">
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
        </div>
      </section>
    </div>
  );
}
