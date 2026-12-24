import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { codeToHtml } from "shiki";
import { ChevronRight, ExternalLink, Moon, Sparkles, Sun } from "lucide-react";
import { getAllSlugs, getRegistryEntry, REGISTRY_INDEX } from "@/registry/index.generated";
import { getCategoryBySlug } from "@/registry/categories";
import { buildComponentJsonLd, buildComponentMetadata } from "@/lib/seo";
import { BookmarkButton } from "@/components/detail/BookmarkButton";
import { DetailTabs } from "@/components/detail/DetailTabs";
import { PreviewStage } from "@/components/detail/PreviewStage";
import { CodeViewer } from "@/components/detail/CodeViewer";
import { PromptStudio } from "@/components/detail/PromptStudio";
import { InstallGuide } from "@/components/detail/InstallGuide";
import { RelatedGrid } from "@/components/detail/RelatedGrid";
import { Badge } from "@/components/ui/badge";
import { buttonClassName } from "@/components/ui/button";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getRegistryEntry(slug);
  if (!entry) return { title: "Component Not Found" };
  return buildComponentMetadata(entry);
}

export default async function ComponentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getRegistryEntry(slug);
  if (!entry) notFound();

  const category = getCategoryBySlug(entry.category);
  const fullSourcePath = path.join(process.cwd(), "src", "registry", "components", `${entry.slug}.tsx`);

  let sourceCode = "";
  try {
    sourceCode = fs.readFileSync(fullSourcePath, "utf8");
  } catch {
    sourceCode = entry.usageSnippet;
  }

  let highlightedHtml = "";
  try {
    highlightedHtml = await codeToHtml(sourceCode, {
      lang: "tsx",
      themes: {
        light: "github-light",
        dark: "github-dark-default",
      },
      defaultColor: "light",
    });
  } catch {
    highlightedHtml = "";
  }

  const relatedEntries = [
    ...entry.relatedSlugs
      .map((s) => getRegistryEntry(s))
      .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    ...REGISTRY_INDEX.filter(
      (item) =>
        item.slug !== entry.slug &&
        item.category === entry.category &&
        !entry.relatedSlugs.includes(item.slug)
    ),
  ].slice(0, 6);

  const jsonLd = buildComponentJsonLd(entry);
  const filename = path.basename(entry.sourcePath) || `${entry.slug}.tsx`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link href="/components" className="hover:text-foreground">
          Components
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link href={`/categories/${entry.category}`} className="hover:text-foreground">
          {category?.name ?? entry.category}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-foreground">{entry.title}</span>
      </nav>

      {/* Header */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <Link href={`/categories/${entry.category}`}>
              <Badge variant="brand">{category?.shortName ?? entry.category}</Badge>
            </Link>
            <Badge variant="mono">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {entry.motionLevel}
            </Badge>
            {entry.supportsDarkMode ? (
              <Badge variant="outline">
                <Sun className="h-3 w-3" aria-hidden="true" />
                <Moon className="h-3 w-3" aria-hidden="true" />
                Light & Dark
              </Badge>
            ) : null}
            {entry.isClientComponent ? (
              <Badge variant="mono">&quot;use client&quot;</Badge>
            ) : (
              <Badge variant="mono">RSC ready</Badge>
            )}
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {entry.title}
          </h1>
          <p className="mt-2.5 text-base leading-relaxed text-muted-foreground">
            {entry.description}
          </p>

          {entry.tags.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {entry.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/components?q=${encodeURIComponent(tag)}`}
                  className="rounded-md border border-border bg-muted/50 px-2 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <BookmarkButton slug={entry.slug} size="md" />
          <Link
            href={`/preview/${entry.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClassName({ variant: "outline", size: "md" })}
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            Fullscreen
          </Link>
        </div>
      </div>

      {/* Main Inspector Tabs */}
      <DetailTabs
        preview={<PreviewStage entry={entry} />}
        code={
          <CodeViewer
            filename={filename}
            code={sourceCode}
            highlightedHtml={highlightedHtml}
            lineCount={entry.lineCount}
            sizeBytes={entry.codeSizeBytes}
          />
        }
        prompt={<PromptStudio entry={entry} sourceCode={sourceCode} />}
        install={<InstallGuide entry={entry} />}
      />

      {/* Props Reference Table */}
      {entry.props.length > 0 ? (
        <section aria-labelledby="props-heading" className="mt-14">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2
              id="props-heading"
              className="text-xl font-semibold tracking-tight text-foreground"
            >
              Props Reference
            </h2>
            <code className="font-mono text-xs text-muted-foreground">
              {entry.exportName}
            </code>
          </div>
          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-muted/40 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">Prop</th>
                  <th className="px-4 py-3 font-medium">Type</th>
                  <th className="px-4 py-3 font-medium">Default</th>
                  <th className="px-4 py-3 font-medium">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {entry.props.map((prop) => (
                  <tr key={prop.name} className="align-top">
                    <td className="px-4 py-3 font-mono text-xs font-medium text-brand whitespace-nowrap">
                      {prop.name}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-foreground/85 whitespace-nowrap">
                      {prop.type}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {prop.defaultValue}
                    </td>
                    <td className="px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                      {prop.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      <RelatedGrid items={relatedEntries} />
    </div>
  );
}
