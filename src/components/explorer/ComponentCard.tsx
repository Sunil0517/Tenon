"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Layers, Sparkles } from "lucide-react";
import type { RegistryIndexEntry } from "@/registry/types";
import { getCategoryBySlug } from "@/registry/categories";
import { COMPONENT_LOADERS } from "@/registry/loaders";
import { BookmarkButton } from "@/components/detail/BookmarkButton";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

class PreviewErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function LiveThumbnail({
  slug,
  title,
  categoryName,
}: {
  slug: string;
  title: string;
  categoryName: string;
}) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [inView, setInView] = React.useState(false);
  const [LoadedComp, setLoadedComp] = React.useState<React.ComponentType<
    Record<string, unknown>
  > | null>(null);
  const [loadFailed, setLoadFailed] = React.useState(false);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "180px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const loader = COMPONENT_LOADERS[slug];
  const failed = !loader || loadFailed;

  React.useEffect(() => {
    if (!inView || !loader) return;
    let cancelled = false;
    loader()
      .then((mod) => {
        if (!cancelled && mod?.default) {
          setLoadedComp(() => mod.default);
        }
      })
      .catch(() => {
        if (!cancelled) setLoadFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [inView, loader]);

  const fallback = (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-muted/40 p-4 text-center tenon-dot-grid">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card shadow-xs">
        <Layers className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
      </div>
      <div>
        <p className="text-xs font-medium text-foreground">{title}</p>
        <p className="text-[11px] text-muted-foreground">{categoryName}</p>
      </div>
    </div>
  );

  return (
    <div
      ref={containerRef}
      className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-background"
    >
      {LoadedComp && !failed ? (
        <PreviewErrorBoundary fallback={fallback}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-[760px] w-[1216px] origin-top-left scale-[0.31] overflow-hidden bg-background sm:scale-[0.30] lg:scale-[0.31]"
          >
            <LoadedComp />
          </div>
        </PreviewErrorBoundary>
      ) : inView && !failed ? (
        <div className="h-full w-full tenon-skeleton" />
      ) : (
        fallback
      )}
    </div>
  );
}

interface ComponentCardProps {
  entry: RegistryIndexEntry;
  className?: string;
}

export function ComponentCard({ entry, className }: ComponentCardProps) {
  const category = getCategoryBySlug(entry.category);
  const categoryName = category?.shortName ?? entry.category;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-200 hover:border-foreground/25 hover:shadow-md",
        className
      )}
    >
      <Link
        href={`/components/${entry.slug}`}
        className="relative block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <LiveThumbnail
          slug={entry.slug}
          title={entry.title}
          categoryName={categoryName}
        />
        <span className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-1.5">
          {entry.featured ? (
            <Badge variant="brand" className="bg-background/90 backdrop-blur-xs">
              Featured
            </Badge>
          ) : null}
          {entry.motionLevel !== "static" ? (
            <Badge variant="mono" className="bg-background/90 backdrop-blur-xs">
              <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
              {entry.motionLevel}
            </Badge>
          ) : null}
        </span>
      </Link>

      <div className="absolute top-2.5 right-2.5 z-10">
        <BookmarkButton
          slug={entry.slug}
          showLabel={false}
          size="sm"
          className="bg-background/90 backdrop-blur-xs"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/components/${entry.slug}`}
            className="min-w-0 flex-1 focus-visible:outline-none"
          >
            <h3 className="truncate text-[15px] font-semibold tracking-tight text-foreground transition-colors group-hover:text-brand">
              {entry.title}
            </h3>
          </Link>
          <ArrowUpRight
            className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
            aria-hidden="true"
          />
        </div>

        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
          {entry.description}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
          <Link
            href={`/categories/${entry.category}`}
            className="font-mono text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            {categoryName}
          </Link>
          <div className="flex items-center gap-1.5">
            {entry.dependencies.length > 0 ? (
              <span className="rounded border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                {entry.dependencies.length} dep{entry.dependencies.length > 1 ? "s" : ""}
              </span>
            ) : (
              <span className="rounded border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                zero-dep
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
