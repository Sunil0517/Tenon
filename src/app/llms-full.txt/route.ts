import { CATEGORIES } from "@/registry/categories";
import { REGISTRY_INDEX } from "@/registry/index.generated";
import { GITHUB_URL, SITE_NAME, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const sections = CATEGORIES.map((cat) => {
    const items = REGISTRY_INDEX.filter((item) => item.category === cat.slug);
    const lines = items.map((item) => {
      const deps = item.dependencies.length > 0 ? item.dependencies.join(", ") : "none";
      const dark = item.supportsDarkMode ? "light/dark" : "themed";
      return `- [${item.title}](${SITE_URL}/components/${item.slug}) (\`${item.slug}\`) — ${item.description} [motion: ${item.motionLevel}; deps: ${deps}; ${dark}]`;
    });

    return `## ${cat.name} (${items.length})\n\nCategory URL: ${SITE_URL}/categories/${cat.slug}\n\n${cat.intro}\n\n${lines.join("\n")}`;
  }).join("\n\n");

  const body = `# ${SITE_NAME} (TenonUI) — Full Component Catalog

> Complete machine-readable index of all ${REGISTRY_INDEX.length} standalone React, Next.js, and Tailwind CSS v4 components in ${SITE_NAME}.

- **Canonical URL:** ${SITE_URL}
- **GitHub:** ${GITHUB_URL}
- **License:** MIT
- **Summary Index:** ${SITE_URL}/llms.txt
- **Sitemap:** ${SITE_URL}/sitemap.xml

${sections}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
