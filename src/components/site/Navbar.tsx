"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, Menu, Search, X } from "lucide-react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { ThemePresetPicker } from "./ThemePresetPicker";
import { CommandSearch, openCommandSearch } from "./CommandSearch";
import { getSavedSlugs, subscribeSaved } from "@/lib/bookmarks";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/components", label: "Components" },
  { href: "/categories", label: "Categories" },
  { href: "/prompts", label: "Prompts" },
];

export function Navbar() {
  const pathname = usePathname();
  const savedCount = React.useSyncExternalStore(
    subscribeSaved,
    () => getSavedSlugs().length,
    () => 0
  );
  const [mobileOpenState, setMobileOpenState] = React.useState<{ path: string; open: boolean }>({
    path: pathname,
    open: false,
  });
  const mobileOpen = mobileOpenState.path === pathname && mobileOpenState.open;
  const setMobileOpen = React.useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setMobileOpenState((prev) => {
        const cur = prev.path === pathname && prev.open;
        const val = typeof next === "function" ? next(cur) : next;
        return { path: pathname, open: val };
      });
    },
    [pathname]
  );

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-7">
            <Link
              href="/"
              className="flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Logo size={22} />
            </Link>

            <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href || pathname.startsWith(`${link.href}/`);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors",
                      isActive
                        ? "bg-accent text-foreground"
                        : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/saved"
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors",
                  pathname === "/saved"
                    ? "bg-accent text-foreground"
                    : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                )}
              >
                <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Saved</span>
                {savedCount > 0 ? (
                  <span className="ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 font-mono text-[10px] font-semibold text-brand-foreground tabular-nums">
                    {savedCount}
                  </span>
                ) : null}
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openCommandSearch}
              aria-label="Open command search"
              className="hidden h-8 min-w-[190px] items-center justify-between gap-3 rounded-md border border-border bg-card px-2.5 text-xs text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground cursor-pointer sm:inline-flex"
            >
              <span className="inline-flex items-center gap-2">
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Search library…</span>
              </span>
              <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={openCommandSearch}
              aria-label="Search library"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-card text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer sm:hidden"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <ThemePresetPicker />
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-card text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <div className="border-t border-border bg-card px-4 py-3 md:hidden">
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href || pathname.startsWith(`${link.href}/`);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-accent text-foreground"
                        : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/saved"
                className={cn(
                  "flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  pathname === "/saved"
                    ? "bg-accent text-foreground"
                    : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                )}
              >
                <span className="inline-flex items-center gap-2">
                  <Bookmark className="h-4 w-4" aria-hidden="true" />
                  <span>Saved</span>
                </span>
                {savedCount > 0 ? (
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1.5 font-mono text-[11px] font-semibold text-brand-foreground tabular-nums">
                    {savedCount}
                  </span>
                ) : null}
              </Link>
            </nav>
          </div>
        ) : null}
      </header>
      <CommandSearch />
    </>
  );
}
