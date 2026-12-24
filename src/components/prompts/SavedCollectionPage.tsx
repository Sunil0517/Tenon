"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Bookmark,
  Layers,
  Sparkles,
  Trash2,
} from "lucide-react";
import type { RegistryIndexEntry } from "@/registry/types";
import { getCategoryBySlug } from "@/registry/categories";
import {
  clearSavedSlugs,
  getSavedSlugs,
  reorderSavedSlugs,
  subscribeSaved,
  toggleSavedSlug,
} from "@/lib/bookmarks";
import {
  buildPagePrompt,
  DEFAULT_PROMPT_OPTIONS,
  type MotionIntensity,
  type PaletteMood,
  type PromptOptions,
  type TargetStack,
} from "@/lib/prompt-builder";
import { CopyButton } from "@/components/detail/CopyButton";
import { buttonClassName } from "@/components/ui/button";

interface SavedCollectionPageProps {
  allItems: RegistryIndexEntry[];
}

const EMPTY_SLUGS: string[] = [];

export function SavedCollectionPage({ allItems }: SavedCollectionPageProps) {
  const slugsSnapshot = React.useSyncExternalStore(
    subscribeSaved,
    () => getSavedSlugs().join(","),
    () => ""
  );
  const slugs = React.useMemo(
    () => (slugsSnapshot ? slugsSnapshot.split(",") : EMPTY_SLUGS),
    [slugsSnapshot]
  );
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [options, setOptions] = React.useState<PromptOptions>(DEFAULT_PROMPT_OPTIONS);

  const bySlug = React.useMemo(() => {
    const map = new Map<string, RegistryIndexEntry>();
    for (const item of allItems) map.set(item.slug, item);
    return map;
  }, [allItems]);

  const savedEntries = React.useMemo(
    () =>
      slugs
        .map((slug) => bySlug.get(slug))
        .filter((entry): entry is RegistryIndexEntry => Boolean(entry)),
    [slugs, bySlug]
  );

  const move = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= savedEntries.length) return;
    const nextSlugs = savedEntries.map((e) => e.slug);
    const [removed] = nextSlugs.splice(index, 1);
    nextSlugs.splice(target, 0, removed);
    reorderSavedSlugs(nextSlugs);
  };

  const combinedPrompt = React.useMemo(
    () => buildPagePrompt(savedEntries, options),
    [savedEntries, options]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-5 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
            <Bookmark className="h-3 w-3" aria-hidden="true" />
            Local Collection
          </span>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Saved Components
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Reorder your saved sections into a page flow and generate one cohesive
            full-page AI prompt with shared tokens and responsive rules. Stored privately
            in your browser.
          </p>
        </div>

        {savedEntries.length > 0 ? (
          <button
            type="button"
            onClick={() => clearSavedSlugs()}
            className={buttonClassName({ variant: "outline", size: "sm" })}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Clear all
          </button>
        ) : null}
      </div>

      {!mounted ? (
        <div className="mt-8 h-64 rounded-xl border border-border tenon-skeleton" />
      ) : savedEntries.length === 0 ? (
        <div className="my-14 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 py-20 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-muted text-muted-foreground">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-foreground">
            Your collection is empty
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-muted-foreground">
            Click the bookmark icon on any component card or detail page to build a
            custom multi-section layout prompt.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/components"
              className={buttonClassName({ variant: "default", size: "md" })}
            >
              Explore Components
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/prompts"
              className={buttonClassName({ variant: "outline", size: "md" })}
            >
              Open Prompt Studio
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <div className="flex items-center justify-between px-1">
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Page Order ({savedEntries.length})
              </h2>
              <span className="text-xs text-muted-foreground">Top → Bottom</span>
            </div>

            <ol className="space-y-2.5">
              {savedEntries.map((entry, idx) => {
                const cat = getCategoryBySlug(entry.category);
                return (
                  <li
                    key={entry.slug}
                    className="flex items-center gap-3 rounded-xl border border-border bg-card p-3.5"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-muted font-mono text-xs font-semibold text-foreground tabular-nums">
                      {idx + 1}
                    </span>

                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/components/${entry.slug}`}
                        className="block truncate text-sm font-semibold text-foreground hover:text-brand"
                      >
                        {entry.title}
                      </Link>
                      <p className="truncate font-mono text-[11px] text-muted-foreground">
                        {cat?.shortName ?? entry.category} · {entry.motionLevel}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => move(idx, -1)}
                        disabled={idx === 0}
                        aria-label={`Move ${entry.title} up`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border text-muted-foreground hover:bg-accent hover:text-foreground disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => move(idx, 1)}
                        disabled={idx === savedEntries.length - 1}
                        aria-label={`Move ${entry.title} down`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border text-muted-foreground hover:bg-accent hover:text-foreground disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSavedSlug(entry.slug)}
                        aria-label={`Remove ${entry.title}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border text-muted-foreground hover:border-destructive/40 hover:bg-destructive/10 hover:text-destructive cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="mt-4 space-y-3 rounded-xl border border-border bg-card p-4">
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label
                    htmlFor="saved-stack"
                    className="mb-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground"
                  >
                    Stack
                  </label>
                  <select
                    id="saved-stack"
                    value={options.targetStack}
                    onChange={(e) =>
                      setOptions((prev) => ({
                        ...prev,
                        targetStack: e.target.value as TargetStack,
                      }))
                    }
                    className="h-8 w-full rounded-md border border-border bg-background px-2 text-xs text-foreground"
                  >
                    <option value="nextjs-tailwind">Next.js + Tailwind</option>
                    <option value="react-vite">React + Vite</option>
                    <option value="html-tailwind">Plain HTML</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="saved-palette"
                    className="mb-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground"
                  >
                    Palette
                  </label>
                  <select
                    id="saved-palette"
                    value={options.paletteMood}
                    onChange={(e) =>
                      setOptions((prev) => ({
                        ...prev,
                        paletteMood: e.target.value as PaletteMood,
                      }))
                    }
                    className="h-8 w-full rounded-md border border-border bg-background px-2 text-xs text-foreground"
                  >
                    <option value="neutral">Neutral</option>
                    <option value="indigo">Indigo</option>
                    <option value="emerald">Emerald</option>
                    <option value="amber">Amber</option>
                    <option value="mono">Monochrome</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="saved-motion"
                  className="mb-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground"
                >
                  Motion Intensity
                </label>
                <select
                  id="saved-motion"
                  value={options.motionIntensity}
                  onChange={(e) =>
                    setOptions((prev) => ({
                      ...prev,
                      motionIntensity: e.target.value as MotionIntensity,
                    }))
                  }
                  className="h-8 w-full rounded-md border border-border bg-background px-2 text-xs text-foreground"
                >
                  <option value="full">Full choreography</option>
                  <option value="subtle">Subtle transitions</option>
                  <option value="static">Static only</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="saved-brand"
                  className="mb-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground"
                >
                  Brand Context
                </label>
                <textarea
                  id="saved-brand"
                  rows={2}
                  value={options.brandContext}
                  onChange={(e) =>
                    setOptions((prev) => ({ ...prev, brandContext: e.target.value }))
                  }
                  placeholder="Describe your product, audience, and tone…"
                  className="w-full resize-none rounded-md border border-border bg-background px-2.5 py-2 text-xs text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-card lg:col-span-7">
            <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/40 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-brand" aria-hidden="true" />
                <span className="font-mono text-xs font-medium text-foreground">
                  combined-page-prompt.md
                </span>
              </div>
              <CopyButton text={combinedPrompt} label="Copy Full Prompt" variant="brand" />
            </div>
            <pre className="max-h-[680px] flex-1 overflow-auto p-5 font-mono text-[12px] leading-[1.65] whitespace-pre-wrap text-foreground">
              {combinedPrompt}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
