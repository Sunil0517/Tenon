# tenon-ui

Zero-dependency CLI to add editable **Tenon UI** React, Next.js & Tailwind CSS v4 components, local `/media/` assets, semantic theme tokens, and structured AI prompts directly into your codebase.

- Website & component catalog: [https://tenon-rho.vercel.app](https://tenon-rho.vercel.app)
- Source repository: [https://github.com/Sunil0517/Tenon](https://github.com/Sunil0517/Tenon)

## Quick Start

```bash
# Initialize tenon.json and inspect Tailwind v4 theme tokens
npx tenon-ui init

# Add one or more editable TSX components
npx tenon-ui add hero-glass-cube

# Or with pnpm / bun
pnpm dlx tenon-ui add hero-glass-cube
bunx tenon-ui add hero-glass-cube
```

## Commands

### `init`

Initialize a `tenon.json` config in your project root and fetch Tenon's Tailwind CSS v4 semantic tokens without overwriting existing files.

```bash
npx tenon-ui init [--dir <path>] [--skip-css]
```

### `add <slug...>`

Download one or more editable `.tsx` components, copy any referenced `/media/...` assets into `public/media/`, and install required peer dependencies using your detected package manager (`bun`, `pnpm`, `yarn`, or `npm`).

```bash
npx tenon-ui add <slug...> [options]
```

**Flags:**

- `--dir <path>` — Target directory for generated `.tsx` files (defaults to `tenon.json`, `src/components/tenon`, or `components/tenon`)
- `--overwrite` — Replace existing component `.tsx` files instead of skipping them
- `--skip-install` — Skip installing npm peer dependencies
- `--skip-assets` — Skip downloading `/media/` assets into `public/media/`

### `list [category]`

List all available Tenon UI components, optionally filtered by category or family.

```bash
npx tenon-ui list
npx tenon-ui list hero-sections
```

### `search <query>`

Search the Tenon UI registry across slug, title, description, tags, and category.

```bash
npx tenon-ui search pricing
```

### `prompt <slug>`

Print a structured Markdown AI prompt specification (layout, typography, motion, responsive rules, customization hooks, and usage snippet) to stdout — ready to pipe to your clipboard or coding agent.

```bash
npx tenon-ui prompt hero-glass-cube | pbcopy
```

## Shadcn CLI Compatibility

Tenon's registry exposes shadcn-compatible `registry:block` payloads at `/r/<slug>.json`:

```bash
npx shadcn@latest add https://tenon-rho.vercel.app/r/hero-glass-cube.json
```

## Environment Variables

- `TENON_REGISTRY_URL` — Override the default registry origin (`https://tenon-rho.vercel.app`), useful for local previews or custom mirrors.
- `NO_COLOR` — Disable ANSI color output.
