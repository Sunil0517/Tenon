import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/registry/categories";
import { REGISTRY_INDEX } from "@/registry/index.generated";
import { SITE_URL } from "@/lib/seo";

function getLatestDate(dates: Array<string | undefined>, fallback: Date): Date {
  let maxTime = -Infinity;
  for (const raw of dates) {
    if (!raw) continue;
    const ms = Date.parse(raw);
    if (!Number.isNaN(ms) && ms > maxTime) {
      maxTime = ms;
    }
  }
  return Number.isFinite(maxTime) ? new Date(maxTime) : fallback;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const latestAddedAt = getLatestDate(
    REGISTRY_INDEX.map((entry) => entry.addedAt),
    now
  );

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: latestAddedAt,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/components`,
      lastModified: latestAddedAt,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/categories`,
      lastModified: latestAddedAt,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/prompts`,
      lastModified: latestAddedAt,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.map((cat) => {
    const categoryLatest = getLatestDate(
      REGISTRY_INDEX.filter((entry) => entry.category === cat.slug).map(
        (entry) => entry.addedAt
      ),
      latestAddedAt
    );

    return {
      url: `${SITE_URL}/categories/${cat.slug}`,
      lastModified: categoryLatest,
      changeFrequency: "weekly",
      priority: 0.8,
    };
  });

  const componentRoutes: MetadataRoute.Sitemap = REGISTRY_INDEX.map((entry) => ({
    url: `${SITE_URL}/components/${entry.slug}`,
    lastModified: getLatestDate([entry.addedAt], latestAddedAt),
    changeFrequency: "monthly",
    priority: entry.featured ? 0.8 : 0.7,
  }));

  return [...staticRoutes, ...categoryRoutes, ...componentRoutes];
}
