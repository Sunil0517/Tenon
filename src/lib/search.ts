import type { MotionLevel, RegistryIndexEntry } from "@/registry/types";

export type SortOption = "featured" | "newest" | "animated" | "az";

export interface FilterState {
  query?: string;
  category?: string;
  family?: string;
  motion?: string;
  dependency?: string;
  tag?: string;
  sort?: SortOption;
}

const MOTION_RANK: Record<MotionLevel, number> = {
  webgl: 4,
  interactive: 3,
  animated: 2,
  subtle: 1,
  static: 0,
};

function normalizeFilter(value?: string): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (!trimmed || trimmed.toLowerCase() === "all") return undefined;
  return trimmed.toLowerCase();
}

function scoreEntry(entry: RegistryIndexEntry, tokens: string[], rawQuery: string): number {
  const title = entry.title.toLowerCase();
  const slug = entry.slug.toLowerCase();
  const description = entry.description.toLowerCase();
  const category = entry.category.toLowerCase();
  const tags = entry.tags.map((t) => t.toLowerCase());
  const keywords = entry.seo.keywords.map((k) => k.toLowerCase());

  let totalScore = 0;

  if (slug === rawQuery) totalScore += 120;
  else if (title === rawQuery) totalScore += 110;
  else if (title.startsWith(rawQuery)) totalScore += 60;
  else if (title.includes(rawQuery)) totalScore += 35;

  for (const token of tokens) {
    let tokenScore = 0;

    if (slug === token) tokenScore = Math.max(tokenScore, 60);
    else if (slug.includes(token)) tokenScore = Math.max(tokenScore, 30);

    if (title === token) tokenScore = Math.max(tokenScore, 65);
    else if (title.startsWith(token)) tokenScore = Math.max(tokenScore, 45);
    else if (title.includes(token)) tokenScore = Math.max(tokenScore, 32);

    if (tags.some((t) => t === token)) tokenScore = Math.max(tokenScore, 28);
    else if (tags.some((t) => t.includes(token))) tokenScore = Math.max(tokenScore, 18);

    if (keywords.some((k) => k === token)) tokenScore = Math.max(tokenScore, 22);
    else if (keywords.some((k) => k.includes(token))) tokenScore = Math.max(tokenScore, 14);

    if (category.includes(token)) tokenScore = Math.max(tokenScore, 16);
    if (description.includes(token)) tokenScore = Math.max(tokenScore, 10);

    if (tokenScore === 0) return -1;
    totalScore += tokenScore;
  }

  return totalScore;
}

function compareBySort(a: RegistryIndexEntry, b: RegistryIndexEntry, sort: SortOption): number {
  switch (sort) {
    case "az":
      return a.title.localeCompare(b.title);

    case "newest": {
      const timeDiff = Date.parse(b.addedAt) - Date.parse(a.addedAt);
      if (!Number.isNaN(timeDiff) && timeDiff !== 0) return timeDiff;
      return b.addedAt.localeCompare(a.addedAt) || a.title.localeCompare(b.title);
    }

    case "animated": {
      const rankDiff = (MOTION_RANK[b.motionLevel] ?? 0) - (MOTION_RANK[a.motionLevel] ?? 0);
      if (rankDiff !== 0) return rankDiff;
      const animDiff = Number(b.isAnimated) - Number(a.isAnimated);
      if (animDiff !== 0) return animDiff;
      const featDiff = Number(b.featured) - Number(a.featured);
      if (featDiff !== 0) return featDiff;
      return a.title.localeCompare(b.title);
    }

    case "featured":
    default: {
      const featDiff = Number(b.featured) - Number(a.featured);
      if (featDiff !== 0) return featDiff;
      const trendDiff = Number(Boolean(b.trending)) - Number(Boolean(a.trending));
      if (trendDiff !== 0) return trendDiff;
      const waveDiff = a.wave - b.wave;
      if (waveDiff !== 0) return waveDiff;
      const timeDiff = Date.parse(b.addedAt) - Date.parse(a.addedAt);
      if (!Number.isNaN(timeDiff) && timeDiff !== 0) return timeDiff;
      return a.title.localeCompare(b.title);
    }
  }
}

export function filterAndSortComponents(
  items: RegistryIndexEntry[],
  filters: FilterState
): RegistryIndexEntry[] {
  const categoryFilter = normalizeFilter(filters.category);
  const familyFilter = normalizeFilter(filters.family);
  const motionFilter = normalizeFilter(filters.motion);
  const dependencyFilter = normalizeFilter(filters.dependency);
  const tagFilter = normalizeFilter(filters.tag);
  const rawQuery = (filters.query ?? "").trim().toLowerCase();
  const tokens = rawQuery ? rawQuery.split(/\s+/).filter(Boolean) : [];
  const sort: SortOption = filters.sort ?? "featured";

  const scored: Array<{ entry: RegistryIndexEntry; score: number }> = [];

  for (const entry of items) {
    if (categoryFilter && entry.category.toLowerCase() !== categoryFilter) continue;
    if (familyFilter && entry.family.toLowerCase() !== familyFilter) continue;

    if (motionFilter) {
      if (motionFilter === "animated-any") {
        if (!entry.isAnimated && entry.motionLevel === "static") continue;
      } else if (entry.motionLevel.toLowerCase() !== motionFilter) {
        continue;
      }
    }

    if (
      dependencyFilter &&
      !entry.dependencies.some((dep) => dep.toLowerCase() === dependencyFilter)
    ) {
      continue;
    }

    if (
      tagFilter &&
      !entry.tags.some((tag) => tag.toLowerCase() === tagFilter)
    ) {
      continue;
    }

    if (tokens.length > 0) {
      const score = scoreEntry(entry, tokens, rawQuery);
      if (score < 0) continue;
      scored.push({ entry, score });
    } else {
      scored.push({ entry, score: 0 });
    }
  }

  scored.sort((a, b) => {
    if (tokens.length > 0 && sort === "featured" && b.score !== a.score) {
      return b.score - a.score;
    }
    return compareBySort(a.entry, b.entry, sort);
  });

  return scored.map((item) => item.entry);
}
