"use client";

const STORAGE_KEY = "tenon-saved-slugs";
const CHANGE_EVENT = "tenon-saved-slugs-change";

function sanitizeSlugs(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of raw) {
    if (typeof item !== "string") continue;
    const trimmed = item.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    result.push(trimmed);
  }
  return result;
}

function emitChange(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
}

function writeSlugs(slugs: string[]): string[] {
  const clean = sanitizeSlugs(slugs);
  if (typeof window === "undefined") return clean;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
  } catch {
    // Storage quota or privacy mode restrictions; ignore gracefully.
  }
  emitChange();
  return clean;
}

export function getSavedSlugs(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return sanitizeSlugs(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function isSavedSlug(slug: string): boolean {
  return getSavedSlugs().includes(slug);
}

export function toggleSavedSlug(slug: string): string[] {
  const trimmed = slug.trim();
  if (!trimmed) return getSavedSlugs();
  const current = getSavedSlugs();
  const next = current.includes(trimmed)
    ? current.filter((item) => item !== trimmed)
    : [...current, trimmed];
  return writeSlugs(next);
}

export function reorderSavedSlugs(slugs: string[]): string[] {
  return writeSlugs(slugs);
}

export function clearSavedSlugs(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage removal errors gracefully.
  }
  emitChange();
}

export function subscribeSaved(listener: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) {
      listener();
    }
  };

  window.addEventListener(CHANGE_EVENT, listener);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(CHANGE_EVENT, listener);
    window.removeEventListener("storage", handleStorage);
  };
}
