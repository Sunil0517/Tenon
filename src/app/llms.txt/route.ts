import { CATEGORIES } from "@/registry/categories";
import { REGISTRY_INDEX } from "@/registry/index.generated";
import { GITHUB_URL, SITE_NAME, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const categoryCounts = new Map<string, number>();
  for (const item of REGISTRY_INDEX) {
    categoryCounts.set(item.category, (categoryCounts.get(item.category) ?? 0) + 1);
  }

  const categoryLines = CATEGORIES.map((cat) => {
    const count = categoryCounts.get(cat.slug) ?? 0;
    return `- [${cat.name}](${SITE_URL}/categories/${cat.slug}) (${count} components): ${cat.description}`;
  }).join("\n");

  const body = `# ${SITE_NAME} (TenonUI)

> Open-source library of ${REGISTRY_INDEX.length} modular UI components across ${CATEGORIES.length} categories for React 19, Next.js 16, Tailwind CSS v4, and TypeScript. Every section ships as standalone copy-paste TSX with light/dark semantic tokens and structured AI prompts.

## Overview

- **Name:** ${SITE_NAME} (TenonUI)
- **Total Components:** ${REGISTRY_INDEX.length}
- **Categories:** ${CATEGORIES.length}
- **License:** MIT
- **Tech Stack:** React 19, Next.js 16, Tailwind CSS v4, TypeScript
- **GitHub Repository:** ${GITHUB_URL}

## Key URLs

- [Home](${SITE_URL})
- [All Components](${SITE_URL}/components)
- [All Categories](${SITE_URL}/categories)
- [AI Prompt Studio](${SITE_URL}/prompts)
- [Sitemap](${SITE_URL}/sitemap.xml)

## Component Categories

${categoryLines}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
