# Tenon Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:dispatching-parallel-agents (user-selected) to execute independent subsystems concurrently with strict file ownership and zero overlap. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build **Tenon**, a free, open-source React / Next.js / Tailwind CSS v4 component library and AI Prompt Studio with all **238 standalone components**, 100% fresh local media assets in `public/media/`, 5 executable workflow skills, and SEO-first static architecture.

**Architecture:** Clean standalone Next.js App Router + Tailwind v4 app inside `/Users/voldemort/Desktop/Open Source/NextDesign`. Each component lives as a self-contained single-file `src/registry/components/<slug>.tsx` paired with `src/registry/metadata/<slug>.json` (SEO + props + pre-authored AI prompt specs). A build-time compiler emits `src/registry/index.generated.ts`, `src/registry/loaders.ts`, and `public/r/<slug>.json`. A strict validator enforces clean-room rules, Shadcn semantic tokens, local asset integrity, and unique SEO metadata.

**Tech Stack:** Next.js (App Router, SSG), React 19, TypeScript 5, Tailwind CSS v4 (`@custom-variant dark` + `@theme inline`), Framer Motion, Lucide React (static imports only), OGL, Matter.js, Shiki, Bun (package manager + unit tests).

**Spec:** `docs/superpowers/specs/2026-12-24-tenon-design.md`

## Global Constraints

- Brand name: **Tenon** (SEO display title: `Tenon UI — Free React, Next.js & Tailwind Components + AI Prompts`).
- License: **MIT** (`LICENSE` at repo root; JSON-LD `https://opensource.org/licenses/MIT`).
- **Strict Clean-Room Rule:** Zero references anywhere (code, comments, docs, manifests, prompts, tests, git commits) to any legacy hostnames, internal demo brand names, or reference repository names. The validator enforces this via a SHA-256 hashed blocklist + banned import regexes so zero forbidden substrings appear even inside the validator.
- **Styling (3A):** All extracted components use Shadcn-compatible Tailwind v4 semantic tokens (`bg-background`, `text-foreground`, `text-muted-foreground`, `border-border`, `bg-card`, `text-card-foreground`, `bg-primary`, `text-primary-foreground`, `bg-secondary`, `bg-muted`, `bg-accent`) supporting `.dark` mode.
- **Static Icon Rule:** Replace all dynamic icon loaders with explicit static `lucide-react` imports.
- **Local Assets Only:** Every image/SVG/media reference points to `/media/<category>/<filename>` committed directly inside `public/media/` and documented in `src/registry/media-credits.json`. Zero external hotlinks.
- **Fresh Content Only:** Zero Lorem Ipsum, zero reused demo copy, zero trademarked real logos.
- **Git Scope:** Fresh `git init` strictly inside `/Users/voldemort/Desktop/Open Source/NextDesign` (never touch parent directories).
- **Skill Installs:** Notify and confirm with the user before installing any external skill from `skills.sh`.

## Review Focus

1. **Unresolved or missing local media path** in a component's TSX or metadata (`asset` listed doesn't exist in `public/media/`): validator must fail with exact file and path.
2. **Forbidden import or clean-room token leak** inside copied TSX, comments, or metadata JSON (e.g., editor runtime imports, dynamic icon loaders, Lorem Ipsum, or hashed legacy terms): validator must fail before build.
3. **Viewport-isolated preview routes (`/preview/[slug]`) accidentally indexed by search engines**: `robots.ts` must disallow `/preview/` and the route layout must set `robots: { index: false, follow: false }`.
4. **Empty search / unmatched filters in Explorer**: must render a clear empty state with a one-click "Reset filters" control and zero console errors.
5. **Shadcn token mismatch on freshly copied components**: every component detail page's Installation tab must render the exact copyable `globals.css` `@theme inline` + `@custom-variant dark` block matching `src/app/globals.css`.

---

## Wave 0 — Foundation, Pipeline, Fresh Assets & App Shell

### Task 1: Project Scaffold, Config & Registry Types (Sequential Foundation)

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `.gitignore`, `LICENSE`
- Create: `src/app/globals.css`
- Create: `src/registry/types.ts`
- Create: `src/registry/categories.ts`

**Interfaces:**
- Produces `ComponentMeta`, `ComponentCategorySlug`, `ComponentFamily`, `ComponentDependency`, `MotionLevel`, `PromptSpec`, `PropDoc`, `CategoryDef`, `MediaAssetEntry`, `RegistryIndexEntry` in `src/registry/types.ts`.
- Produces `CATEGORIES: CategoryDef[]` (all 20 public categories), `CATEGORY_MAP`, `FAMILIES`, `getCategoryBySlug(slug)` in `src/registry/categories.ts`.
- Produces Tailwind v4 `@custom-variant dark` + `@theme inline` semantic tokens in `src/app/globals.css` matching Shadcn conventions plus Tenon's restrained signal indigo accent (`#3B5BDB` light / `#6C8CFF` dark).

- [ ] **Step 1:** Run `git init` inside `/Users/voldemort/Desktop/Open Source/NextDesign` and create scaffold config files + `LICENSE` (MIT).
- [ ] **Step 2:** Run `bun install` for pinned dependencies (`next`, `react`, `react-dom`, `framer-motion`, `lucide-react`, `clsx`, `tailwind-merge`, `ogl`, `matter-js`, `shiki`, `@tailwindcss/postcss`, `tailwindcss`, `typescript`, `@types/react`, `@types/react-dom`, `@types/node`, `@types/matter-js`, `eslint`, `eslint-config-next`).
- [ ] **Step 3:** Write `src/app/globals.css`, `src/registry/types.ts`, and `src/registry/categories.ts`.
- [ ] **Step 4:** Verify `bun run typecheck` passes on the base types.

---

### Task 2 (Parallel Agent A): Pipeline Scripts & 5 Reusable Workflow Skills

**Files:**
- Create: `scripts/pipeline/compile-registry.ts`
- Create: `scripts/pipeline/validate-registry.ts`
- Create: `scripts/pipeline/pipeline.test.ts`
- Create: `.agents/skills/tenon-component-analyzer/SKILL.md`
- Create: `.agents/skills/tenon-asset-matcher/SKILL.md`
- Create: `.agents/skills/tenon-content-rewriter/SKILL.md`
- Create: `.agents/skills/tenon-seo-generator/SKILL.md`
- Create: `.agents/skills/tenon-page-builder/SKILL.md`

**Interfaces:**
- Consumes: `src/registry/types.ts`, `src/registry/categories.ts`, `src/registry/components/*.tsx`, `src/registry/metadata/*.json`, `public/media/**`.
- Produces: `src/registry/index.generated.ts`, `src/registry/loaders.ts`, `public/r/<slug>.json`.
- Exports `validateComponent(meta, source, repoRoot)` and `compileRegistry(repoRoot)` for tests and CLI.

- [ ] **Step 1:** Write failing unit tests in `scripts/pipeline/pipeline.test.ts` covering:
  - Missing local media file fails validation.
  - Banned editor/dynamic-icon import fails validation.
  - Lorem Ipsum / hashed clean-room blocklist match fails validation.
  - Duplicate slug or duplicate `seoTitle` fails validation.
  - Valid minimal component compiles to `index.generated.ts`, `loaders.ts`, and `public/r/<slug>.json`.
- [ ] **Step 2:** Run `bun test scripts/pipeline/pipeline.test.ts` — verify FAIL.
- [ ] **Step 3:** Implement `compile-registry.ts` and `validate-registry.ts`, plus the 5 concrete `SKILL.md` workflow files.
- [ ] **Step 4:** Run `bun test scripts/pipeline/pipeline.test.ts` — verify PASS.

---

### Task 3 (Parallel Agent B): Core Libraries (`prompt-builder`, `search`, `seo`, `theme-tokens`, `bookmarks`)

**Files:**
- Create: `src/lib/utils.ts`
- Create: `src/lib/theme-tokens.ts`
- Create: `src/lib/prompt-builder.ts`
- Create: `src/lib/search.ts`
- Create: `src/lib/seo.ts`
- Create: `src/lib/bookmarks.ts`
- Create: `src/lib/libs.test.ts`

**Interfaces:**
- Consumes: `ComponentMeta`, `PromptSpec`, `CategoryDef`, `RegistryIndexEntry` from `src/registry/types.ts`.
- Produces:
  - `cn(...inputs)` in `src/lib/utils.ts`
  - `TENON_GLOBALS_CSS_SNIPPET`, `TENON_UTILS_SNIPPET` in `src/lib/theme-tokens.ts`
  - `PromptOptions`, `DEFAULT_PROMPT_OPTIONS`, `PROMPT_PRESETS`, `buildComponentPrompt(meta, source, options)`, `buildPagePrompt(items, options)` in `src/lib/prompt-builder.ts`
  - `FilterState`, `filterAndSortComponents(items, filters)` in `src/lib/search.ts`
  - `SITE_URL`, `SITE_NAME`, `buildRootMetadata()`, `buildComponentMetadata(meta)`, `buildCategoryMetadata(cat, count)`, `buildComponentJsonLd(meta)`, `buildCategoryJsonLd(cat, items)`, `buildWebsiteJsonLd()` in `src/lib/seo.ts`
  - `getSavedSlugs()`, `toggleSavedSlug(slug)`, `subscribeSaved(cb)` in `src/lib/bookmarks.ts`

- [ ] **Step 1:** Write failing unit tests in `src/lib/libs.test.ts` covering:
  - `buildComponentPrompt` includes component-specific `visualMood`, `layoutStructure`, `motionSpec`, adapts stack (`html-tailwind` omits Framer Motion imports), and handles `minimal`/`static` motion mode.
  - `filterAndSortComponents` handles empty/unmatched queries returning `[]`, multi-facet filtering (category + motion + deps), and sorting (`featured`, `newest`, `animated`, `az`).
  - `buildComponentJsonLd` emits `SoftwareSourceCode` with MIT license URL and `BreadcrumbList`.
  - `TENON_GLOBALS_CSS_SNIPPET` contains `@custom-variant dark`, `@theme inline`, `--color-background`, `--color-foreground`, `--color-primary`.
- [ ] **Step 2:** Run `bun test src/lib/libs.test.ts` — verify FAIL.
- [ ] **Step 3:** Implement all 6 library files.
- [ ] **Step 4:** Run `bun test src/lib/libs.test.ts` — verify PASS.

---

### Task 4 (Parallel Agents C + Image Generator): Brand-New Local Media Pack (`public/media/`)

**Files:**
- Create: `public/media/heroes/*.png` (or `.webp`), `public/media/features/*`, `public/media/portfolios/*`, `public/media/avatars/*`, `public/media/articles/*`, `public/media/logos/*.svg`
- Create: `src/registry/media-credits.json`

- [ ] **Step 1:** Generate crisp, cohesive, original visual assets across heroes, features, portfolios, avatars, and articles using `image-generator` (no watermarks, no text clutter, no trademarks).
- [ ] **Step 2:** Generate 14+ original fictional geometric SVG logos & wordmarks in `public/media/logos/` (e.g., *Kestrel*, *Fieldnote*, *Gridline*, *Northwind*, *Pebble*, *Halcyon*, *Bramble*, *Cairn*, *Ledger*, *Meridian*, *Trellis*, *Verve*, *Quarry*, *Lumen*, etc. — checking none match real trademarks or forbidden names).
- [ ] **Step 3:** Optimize image sizes so repo stays lean, and write `src/registry/media-credits.json` with `{ localPath, category, altHint, license, attribution, semanticTags }`.

---

### Task 5 (Parallel Agent D): App UI Shell, Theme System, Explorer, Detail View & SEO Routes

**Files:**
- Create: `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/not-found.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`
- Create: `src/app/components/page.tsx`, `src/app/components/[slug]/page.tsx`
- Create: `src/app/categories/page.tsx`, `src/app/categories/[category]/page.tsx`
- Create: `src/app/preview/[slug]/page.tsx`, `src/app/preview/[slug]/layout.tsx`
- Create: `src/app/prompts/page.tsx`, `src/app/saved/page.tsx`
- Create: `src/components/site/{ThemeProvider,ThemeToggle,Navbar,Footer,CommandSearch,Logo}.tsx`
- Create: `src/components/explorer/{ExplorerClient,ComponentCard,FilterBar}.tsx`
- Create: `src/components/detail/{PreviewStage,CodeViewer,InstallGuide,PromptStudio,CopyButton,BookmarkButton,RelatedGrid,DetailTabs}.tsx`
- Create: `src/components/prompts/{PromptStudioPage,SavedCollectionPage}.tsx`
- Create: `src/components/ui/{button,badge}.tsx`

- [ ] **Step 1:** Build clean, calm, architectural light/dark UI shell using `Geist` + `JetBrains Mono` (`next/font/google`), restrained signal indigo accent, crisp hairline borders.
- [ ] **Step 2:** Wire `/preview/[slug]` with `robots: { index: false, follow: false }` and `Disallow: /preview/` in `robots.ts` so tablet/mobile iframe views fire real CSS media queries without duplicate indexing.
- [ ] **Step 3:** Build `PreviewStage` with Desktop (100%) / Tablet (768px) / Mobile (375px) switcher, Light/Dark preview toggle, Replay Animation remount, and Open Fullscreen link.
- [ ] **Step 4:** Build `InstallGuide` showing npm dependencies, copyable `globals.css` Tailwind v4 token setup (`TENON_GLOBALS_CSS_SNIPPET`), `cn` utility snippet, and local asset swap/download note.
- [ ] **Step 5:** Build `PromptStudio` with live customizer controls (`targetStack`, `brandContext`, `palette`, `motionIntensity`, `outputMode`) + quick presets + one-click Copy Prompt.
- [ ] **Step 6:** Build `ExplorerClient` with URL-synced query params, multi-facet filters, empty state + Reset Filters, and lazy-mounted `ComponentCard` previews.

---

## Wave 1 — Core Flagship Extraction (65 Components)

Dispatch parallel category agents (strictly disjoint file lists; each agent reads reference JSX strictly for visual/layout inspiration, strips all editor/CMS code, writes clean standalone Shadcn-token TSX, applies all 5 Tenon skills, assigns unique fresh `public/media/` assets, authors unique SEO & AI prompt metadata):

- **Batch 1A:** 12 Hero Sections (`hero-sections`)
- **Batch 1B:** 12 Feature Sections (`feature-sections`)
- **Batch 1C:** 6 Headers (`navigation-headers`) + 6 Footers (`footers`)
- **Batch 1D:** 5 Bento Grids (`bento-grids`) + 7 Pricing (`pricing-sections`) + 6 CTAs (`cta-sections`)
- **Batch 1E:** 7 Background Effects (`background-effects`) + 4 Interactive UI (`interactive-ui`)

**Wave 1 Exit Gate:**
- [ ] Run `bun run registry:compile && bun run registry:validate` — 65 components pass with 0 errors.
- [ ] Run `bun run typecheck && bun run lint && bun run build` — 0 errors.
- [ ] Start server & visually verify Homepage, Explorer, Detail pages, Copy Code, Copy AI Prompt, Dark/Light mode, and Mobile/Tablet iframe previews.
- [ ] Commit Wave 1 cleanly.

---

## Wave 2 — Social Proof & Remaining Core (59 Components)
- 16 Heroes, 12 Features, 13 Testimonials, 9 Stats/Metrics, 9 Logo Clouds (dispatched across 5 parallel category agents).
- Same compile + validate + typecheck + lint + build + visual QA gate.

## Wave 3 — Narrative, Media & Team (58 Components)
- 5 Headers, 4 Footers, 20 Content, 10 Portfolios, 7 Process, 6 FAQ, 6 Team (dispatched across 5 parallel category agents).
- Same gate.

## Wave 4 — Utility, Forms & Remaining (56 Components)
- 12 Features, 8 Forms/Newsletters, 15 Articles/Case Studies/Services/Listings, 21 Utility (`404`, `Cookie Consent`, `Maps`, `Menus`) (dispatched across 5 parallel category agents).
- Same gate. **Total = 238/238 components.**

## Wave 5 — Full SEO, Performance & QA Sweep
- Audit all 238 pages: zero broken images, zero duplicate SEO titles/descriptions, zero clean-room leaks, accessible contrast & headings, dark/light parity, full `bun run build`, Playwright sweep across desktop/tablet/mobile.
- Deliver final summary report matching all 10 required deliverables.
