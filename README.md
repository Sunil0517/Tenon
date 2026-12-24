# Tenon

Free, open-source React, Next.js & Tailwind CSS v4 UI component library with structured AI prompts.

Every component ships as:
- **Standalone TSX** — single self-contained file using Shadcn-compatible Tailwind v4 semantic tokens and static `lucide-react` imports.
- **Structured AI Prompt** — component-specific design, layout, typography, motion, and responsive spec ready for Cursor, Claude, ChatGPT, or Gemini.
- **Bundled Local Assets** — open-license media committed directly inside `public/media/` with zero external hotlinks.

## Tech Stack

- **Next.js 16** (App Router, Turbopack, SSG) & **React 19**
- **TypeScript 5** (strict mode)
- **Tailwind CSS v4** (`@custom-variant dark` + `@theme inline`)
- **Framer Motion**, **Lucide React**, **OGL**, **Matter.js**
- **Shiki** (server-side syntax highlighting)
- **Bun** (runtime, package manager, tests)

## Commands

```bash
bun install
bun run dev
bun run registry:compile
bun run registry:validate
bun test
bun run typecheck
bun run lint
bun run build
```

## License

MIT — see [LICENSE](./LICENSE). Media attributions live in `src/registry/media-credits.json`.
