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

> Free, open-source (MIT) library of ${REGISTRY_INDEX.length} standalone React, Next.js, and Tailwind CSS v4 UI components across ${CATEGORIES.length} categories. Every component ships with live light/dark/preset previews, copy-paste TSX source, and structured AI prompts for Cursor, Claude, ChatGPT, and Gemini.

## Key Facts

- **Name:** ${SITE_NAME} (also known as TenonUI)
- **Website:** ${SITE_URL}
- **GitHub Repository:** ${GITHUB_URL}
- **Author:** Sunil0517 (https://github.com/Sunil0517)
- **npm CLI Package:** https://www.npmjs.com/package/tenon-ui (\`tenon-ui\`)
- **License:** MIT (free for personal and commercial projects)
- **Total Components:** ${REGISTRY_INDEX.length}
- **Categories:** ${CATEGORIES.length}
- **Stack:** React 19, Next.js 16 (App Router), Tailwind CSS v4, TypeScript (strict), Framer Motion, Lucide React
- **Theme Support:** Light & dark mode plus 40+ Tailwind v4 presets and live tweakcn community theme importing

## CLI Installation

- Initialize project tokens: \`npx tenon-ui init\`
- Add any component (+ assets & peer deps): \`npx tenon-ui add <slug>\`
- Print structured AI prompt: \`npx tenon-ui prompt <slug>\`
- List/search catalog: \`npx tenon-ui list\` / \`npx tenon-ui search <query>\`
- Shadcn CLI compatible: \`npx shadcn@latest add ${SITE_URL}/r/<slug>.json\`
- Registry index JSON: ${SITE_URL}/r/registry.json

## Direct Answers

- **What is ${SITE_NAME}?** ${SITE_NAME} is a free, open-source UI component library and AI Prompt Studio providing ${REGISTRY_INDEX.length} single-file React/Next.js and Tailwind CSS v4 components that developers can preview, copy directly, or adapt via structured Markdown prompts.
- **How do I install a component?** Copy the single standalone \`.tsx\` file from any component page, install only the listed peer packages (such as \`framer-motion\` or \`lucide-react\`), and include the Tailwind v4 semantic tokens from \`globals.css\`.
- **Does it work with AI coding tools?** Yes. Every component includes a tailored \`promptSpec\` that generates copy-ready Markdown prompts for Cursor, Claude, ChatGPT, Gemini, or plain HTML + Tailwind CSS.
- **Are components free for commercial use?** Yes. All components are released under the permissive MIT license with local open-license assets.

## Primary Resources

- [Home](${SITE_URL})
- [Component Explorer](${SITE_URL}/components)
- [All Categories](${SITE_URL}/categories)
- [AI Prompt Studio](${SITE_URL}/prompts)
- [Full Component Catalog (llms-full.txt)](${SITE_URL}/llms-full.txt)
- [XML Sitemap](${SITE_URL}/sitemap.xml)

## Component Categories

${categoryLines}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
