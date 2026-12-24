"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Folder, Layers, Search, X } from "lucide-react";
import { CATEGORIES } from "@/registry/categories";
import { REGISTRY_INDEX } from "@/registry/index.generated";
import { cn } from "@/lib/utils";

interface SearchResultItem {
  id: string;
  kind: "component" | "category";
  title: string;
  subtitle: string;
  href: string;
  meta: string;
}

export function openCommandSearch() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("tenon:open-search"));
  }
}

export function SearchTriggerButton({
  label = "Search components, heroes, pricing, shaders…",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={openCommandSearch}
      className={cn(
        "group inline-flex h-11 w-full max-w-md items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 text-sm text-muted-foreground shadow-xs transition-colors hover:border-foreground/25 hover:text-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      <span className="inline-flex min-w-0 items-center gap-2.5">
        <Search className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-foreground" aria-hidden="true" />
        <span className="truncate">{label}</span>
      </span>
      <kbd className="shrink-0 rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
        ⌘K
      </kbd>
    </button>
  );
}

export function CommandSearch() {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("tenon:open-search", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("tenon:open-search", onOpenEvent);
    };
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 20);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const results = React.useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();

    const matchedComponents = REGISTRY_INDEX.filter((item) => {
      if (!q) return item.featured;
      return (
        item.title.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.family.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    })
      .slice(0, q ? 12 : 6)
      .map<SearchResultItem>((item) => ({
        id: `comp-${item.slug}`,
        kind: "component",
        title: item.title,
        subtitle: item.description,
        href: `/components/${item.slug}`,
        meta: item.motionLevel,
      }));

    const matchedCategories = CATEGORIES.filter((cat) => {
      if (!q) return true;
      return (
        cat.name.toLowerCase().includes(q) ||
        cat.shortName.toLowerCase().includes(q) ||
        cat.family.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q)
      );
    })
      .slice(0, q ? 6 : 6)
      .map<SearchResultItem>((cat) => ({
        id: `cat-${cat.slug}`,
        kind: "category",
        title: cat.name,
        subtitle: cat.description,
        href: `/categories/${cat.slug}`,
        meta: cat.family,
      }));

    return [...matchedComponents, ...matchedCategories];
  }, [query]);

  const safeActiveIndex = results.length ? activeIndex % results.length : 0;

  const navigateTo = React.useCallback(
    (href: string) => {
      setOpen(false);
      router.push(href);
    },
    [router]
  );

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        results.length ? (prev - 1 + results.length) % results.length : 0
      );
    } else if (e.key === "Enter" && results[safeActiveIndex]) {
      e.preventDefault();
      navigateTo(results[safeActiveIndex].href);
    }
  };

  if (!open) return null;

  const componentResults = results.filter((r) => r.kind === "component");
  const categoryResults = results.filter((r) => r.kind === "category");

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-background/70 px-4 pt-[12vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search components and categories"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActiveIndex(0); }}
            onKeyDown={onInputKeyDown}
            placeholder="Search components, patterns, or categories…"
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close search"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium text-foreground">No matches found</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Try searching for hero, bento, pricing, footer, or shader.
              </p>
            </div>
          ) : (
            <>
              {componentResults.length > 0 ? (
                <div className="mb-2">
                  <div className="px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    {query.trim() ? "Components" : "Featured Components"}
                  </div>
                  <div className="space-y-0.5">
                    {componentResults.map((item) => {
                      const idx = results.indexOf(item);
                      const isActive = idx === safeActiveIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => navigateTo(item.href)}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer",
                            isActive ? "bg-accent text-accent-foreground" : "text-foreground"
                          )}
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-card text-muted-foreground">
                            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium">
                              {item.title}
                            </span>
                            <span className="block truncate text-xs text-muted-foreground">
                              {item.subtitle}
                            </span>
                          </span>
                          <span className="hidden shrink-0 rounded-full border border-border bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline-flex">
                            {item.meta}
                          </span>
                          <ArrowRight
                            className={cn(
                              "h-3.5 w-3.5 shrink-0 text-muted-foreground transition-opacity",
                              isActive ? "opacity-100" : "opacity-0"
                            )}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {categoryResults.length > 0 ? (
                <div>
                  <div className="px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    Categories
                  </div>
                  <div className="space-y-0.5">
                    {categoryResults.map((item) => {
                      const idx = results.indexOf(item);
                      const isActive = idx === safeActiveIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => navigateTo(item.href)}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer",
                            isActive ? "bg-accent text-accent-foreground" : "text-foreground"
                          )}
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-card text-muted-foreground">
                            <Folder className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium">
                              {item.title}
                            </span>
                            <span className="block truncate text-xs text-muted-foreground">
                              {item.subtitle}
                            </span>
                          </span>
                          <span className="hidden shrink-0 text-[11px] text-muted-foreground sm:inline">
                            {item.meta}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border bg-muted/40 px-4 py-2 font-mono text-[11px] text-muted-foreground">
          <div className="flex items-center gap-3">
            <span>↑↓ navigate</span>
            <span>↵ open</span>
            <span>esc close</span>
          </div>
          <span>{REGISTRY_INDEX.length} components</span>
        </div>
      </div>
    </div>
  );
}
