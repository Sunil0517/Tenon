"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Bookmark, Sparkles } from "lucide-react";
import type { RegistryIndexEntry } from "@/registry/types";
import { PromptStudio } from "@/components/detail/PromptStudio";
import { buttonClassName } from "@/components/ui/button";
import { getSavedSlugs, subscribeSaved } from "@/lib/bookmarks";

interface PromptStudioPageProps {
  items: RegistryIndexEntry[];
}

export function PromptStudioPage({ items }: PromptStudioPageProps) {
  const [selectedSlug, setSelectedSlug] = React.useState<string>(items[0]?.slug ?? "");
  const savedCount = React.useSyncExternalStore(
    subscribeSaved,
    () => getSavedSlugs().length,
    () => 0
  );

  const selectedEntry = React.useMemo(
    () => items.find((item) => item.slug === selectedSlug) ?? items[0],
    [items, selectedSlug]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/25 bg-brand/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-brand">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Prompt Studio
          </span>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Structured AI Prompts
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Pick any component from the registry and tune target stack, color mood, motion
            intensity, and brand context. Copy clean Markdown specifications directly into
            Cursor, Claude Code, v0, or Windsurf.
          </p>
        </div>

        <Link
          href="/saved"
          className={buttonClassName({ variant: "outline", size: "md" })}
        >
          <Bookmark className="h-4 w-4" aria-hidden="true" />
          <span>Compose Saved Page</span>
          {savedCount > 0 ? (
            <span className="rounded-full bg-brand px-1.5 py-0.5 font-mono text-[10px] font-semibold text-brand-foreground">
              {savedCount}
            </span>
          ) : null}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {items.length === 0 || !selectedEntry ? (
        <div className="my-14 rounded-2xl border border-dashed border-border bg-card p-14 text-center">
          <p className="text-base font-medium text-foreground">
            No compiled components available yet
          </p>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Once the component registry is compiled, every module appears here automatically
            for prompt customization.
          </p>
          <Link
            href="/components"
            className={buttonClassName({ variant: "outline", size: "md", className: "mt-6" })}
          >
            Browse Components
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 flex-1 flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
              <label
                htmlFor="studio-component-select"
                className="shrink-0 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground"
              >
                Component
              </label>
              <select
                id="studio-component-select"
                value={selectedEntry.slug}
                onChange={(e) => setSelectedSlug(e.target.value)}
                className="h-9 w-full max-w-md rounded-md border border-border bg-background px-3 text-sm font-medium text-foreground focus:border-ring focus:outline-none"
              >
                {items.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.title} — {item.category}
                  </option>
                ))}
              </select>
            </div>
            <Link
              href={`/components/${selectedEntry.slug}`}
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-brand hover:underline"
            >
              Open preview & TSX
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <PromptStudio entry={selectedEntry} />
        </div>
      )}
    </div>
  );
}
