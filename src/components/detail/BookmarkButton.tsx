"use client";

import * as React from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { isSavedSlug, subscribeSaved, toggleSavedSlug } from "@/lib/bookmarks";
import { cn } from "@/lib/utils";

interface BookmarkButtonProps {
  slug: string;
  size?: "sm" | "md";
  showLabel?: boolean;
  className?: string;
}

export function BookmarkButton({
  slug,
  size = "sm",
  showLabel = true,
  className,
}: BookmarkButtonProps) {
  const saved = React.useSyncExternalStore(
    subscribeSaved,
    () => isSavedSlug(slug),
    () => false
  );

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSavedSlug(slug);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={saved}
      aria-label={saved ? "Remove from saved collection" : "Save component"}
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        size === "sm" ? "h-8 px-2.5 text-xs" : "h-9 px-3.5 text-sm",
        saved
          ? "border-brand/40 bg-brand/10 text-brand hover:bg-brand/15"
          : "border-border bg-card text-muted-foreground hover:bg-accent hover:text-foreground",
        !showLabel && (size === "sm" ? "w-8 px-0" : "w-9 px-0"),
        className
      )}
    >
      {saved ? (
        <BookmarkCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <Bookmark className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      {showLabel ? <span>{saved ? "Saved" : "Save"}</span> : null}
    </button>
  );
}
