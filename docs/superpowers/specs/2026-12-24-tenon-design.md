# Tenon — Design Specification

**Date:** 2026-12-24  
**Brand Name:** Tenon *(SEO display title: "Tenon UI — Free React, Next.js & Tailwind Components + AI Prompts")*  
**Workspace:** `/Users/voldemort/Desktop/Open Source/NextDesign`  
**License:** MIT *(default call — confirm on approval)*  
**Status:** Updated After Builder Review — Pending User Approval

> [!NOTE]
> Domain, npm package, and GitHub handle availability for **Tenon** (`tenon.dev`, `tenon.ui`, `tenonui.com`, etc.) have **not** been verified yet. Confirm availability before registering or publishing.

---

## 1. Intent & Why

Turn the **227 registered section variants**, **7 animated background effects**, and **4 standalone interactive UI showcases** (**238 total components**) into **Tenon**: a free, open-source, developer-first React / Next.js / Tailwind CSS component library and AI prompt platform.

Developers today face two fragmented workflows:
1. Copying bloated or editor-coupled blocks that break outside the author's framework.
2. Taking screenshots to an AI coding tool (Claude, ChatGPT, Cursor, Gemini) and getting generic approximations back.

**Tenon** solves both on every component page:
- **Copy Clean Standalone TSX:** One self-contained React + Tailwind v4 file using standard Shadcn-compatible semantic tokens, clean static imports, fresh original copy, and zero editor/CMS coupling.
- **Copy Structured AI Prompt:** A component-specific specification generated from pre-authored component metadata plus live user customization options so AI tools can accurately recreate, adapt, or restyle it.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- Ship a standalone Next.js App Router + Tailwind CSS v4 platform inside `/Users/voldemort/Desktop/Open Source/NextDesign` as a completely clean, independent repository.
- Extract **all 227 registered variants** (150 animated, 77 static across 25 source categories), **7 WebGL/Canvas background effects**, and **4 interactive UI showcases** into clean, self-contained standalone `.tsx` components.
- Source and bundle **brand-new, legally clean, open-license local media assets** directly inside `public/media/` (committed with the repository) — matched strictly to each component's purpose, with **zero external hotlinking** and **zero reused legacy third-party URLs**.
- Write **100% fresh, realistic, domain-appropriate content** matching each component's exact purpose (zero reused internal demo brands, zero Lorem Ipsum).
- Adopt **Shadcn-compatible Tailwind v4 semantic tokens** (`bg-background`, `text-foreground`, `text-muted-foreground`, `border-border`, `bg-card`, `bg-primary`, `text-primary-foreground`, `bg-accent`) across all components, paired with a one-click copyable `globals.css` setup snippet.
- Replace dynamic icon loaders with explicit static `lucide-react` imports so static sections stay Server-Component compatible and tree-shakable.
- Deliver an SEO-first architecture: SSR/SSG component pages, unique metadata, canonical URLs, JSON-LD structured data, Open Graph / Twitter metadata, XML sitemap, `robots.txt`, breadcrumbs, and strong internal linking.
- Execute **5 concrete reusable workflows/skills** (not docs-only) across every component: Component Analyzer, Asset Matcher, Component Content Rewriter, Component SEO Generator, and Component Page Builder.

### Non-Goals
- Do **not** port legacy SaaS backend infrastructure (Postgres, TypeORM, Stripe, Better Auth, Pusher, Terraform, Fumadocs, AI SDK gateway, email designer, or multi-tenant CMS).
- Do **not** build user accounts, paid tiers, cloud sandboxes, or live database-backed voting/comments in v1 (keep everything statically generated / local-first and zero-auth).
- Do **not** publish an npm CLI package in v1 (keep the component registry schema CLI-ready via `public/r/<slug>.json` so a future `npx tenon add <slug>` drops in cleanly).

### Anti-Goals (Failure even if code compiles)
- **Zero external legacy or source-repo references:** Never include, link, fetch, or mention any legacy hostnames, internal product names, or reference repository names anywhere in code, comments, docs, manifests, prompts, or commit history. Enforce with an automated validator check that fails builds on any match.
- Leaving `EditorPrimitives`, `VariantRenderProps`, `SiteLink`, `MaybeImage`, `fieldFontSize`, `DynamicIcon`, or editor runtime imports inside extracted TSX.
- Reusing old sample assets or randomly duplicating the same image across unrelated components.
- Leaving old demo copy, internal project names, or Lorem Ipsum in any preview or prompt.
- Generic/identical AI prompts across components.
- Shipping thin boilerplate SEO pages or claiming unverified components work without compile + visual verification.

---

## 3. Product Strategy

1. **What should Tenon become?**  
   The open-source **section-and-motion library built for both copy-paste devs and AI coding workflows** — bridging Aceternity-grade visual motion, Shadcn-grade clean standalone code, and structured AI design specs.
2. **What differentiates Tenon from Aceternity, 21st.dev, and Shadcn?**  
   - **Full-section breadth:** 238 curated production sections + WebGL backgrounds (not just tiny buttons/inputs).
   - **Dual-output UX:** Every component ships both **production standalone TSX** and a **faithful, customizable AI prompt**.
   - **Zero-lock-in self-contained code:** Copy one file; uses standard Shadcn Tailwind v4 tokens and local bundled assets.
3. **How should components be categorized?**  
   Organize the 25 raw source types + 7 backgrounds + 4 UI showcases into **20 clean, SEO-friendly public category URLs** grouped under 5 top-level families (Navigation, Marketing & Narrative, Social Proof & Conversion, Dynamic & Media, Effects & Primitives).
4. **What should browsing and discovery look like?**  
   - Instant `⌘K` command search (client-side scored index over title, description, category, tags, animation type, dependencies).
   - Multi-facet Explorer: Category, Family, Motion (`Animated` / `Static` / `Interactive` / `WebGL`), Dependencies (`Zero-dep`, `Framer Motion`, `Lucide`, `OGL`, `Matter.js`), Theme mood, and Sort (`Featured`, `Newest`, `Most Animated`, `A–Z`).
   - Lazy-mounted live preview cards (`IntersectionObserver` viewport gating) so browsing feels instant.
5. **How should the AI Prompt feature work?**  
   - Every `src/registry/metadata/<slug>.json` stores **pre-authored, component-specific prompt fields**: `visualMood`, `layoutStructure`, `typographyAndColor`, `motionSpec`, `responsiveBehavior`, and `adaptationNotes`.
   - `src/lib/prompt-builder.ts` deterministically merges those authored fields with live user customizer controls: **Target Stack** (`Next.js + Tailwind v4`, `React + Vite`, `Plain HTML + Tailwind`), **Brand/Industry Context**, **Color Palette**, **Animation Intensity** (`Full`, `Subtle`, `Static`), and **Output Mode** (`Exact Recreate`, `Adapt & Rebrand`, `Refactor/Extend`).
   - One-click copy with live Markdown preview and quick presets (*"For Cursor"*, *"For Claude"*, *"Adapt to SaaS"*, *"Minimal Motion"*).
6. **How will Tenon attract organic traffic?**  
   - **238+ unique component pages** targeting long-tail queries (*"react bento grid tailwind"*, *"animated hero section nextjs"*, *"free pricing table with billing toggle"*).
   - **20+ category hub pages** with curated intro copy, FAQs, and internal links targeting high-volume head terms (*"free tailwind hero sections"*, *"free react components"*).
   - **AI Prompt landing pages** (`/prompts`) targeting *"AI UI prompts"*, *"Cursor UI component prompts"*, *"Tailwind prompt templates"*.
   - Static HTML rendering, crisp Core Web Vitals, custom OG images, JSON-LD (`SoftwareSourceCode`, `BreadcrumbList`, `FAQPage`, `CollectionPage`), and semantic markup.
7. **What encourages developers to revisit?**  
   - **Local Bookmarks / Page Builder** (`localStorage`-persisted, zero login) — save a Hero + Features + Pricing + Footer and export **one cohesive full-page AI prompt**.
   - **Theme Token Switcher** on previews (Light / Dark + curated accent presets) to preview components in their brand palette before copying.
   - **Recently Added** wave feed showing newly shipped components.
8. **How does Tenon scale to 500–1,000+ components?**  
   - File-system + JSON registry pattern: each component is `src/registry/components/<slug>.tsx` + `src/registry/metadata/<slug>.json`, compiled at build time into `src/registry/index.generated.ts` and static `public/r/<slug>.json` payloads.
   - Automated validator script (`scripts/pipeline/validate-registry.ts`) enforces unique slugs, valid local assets, zero banned imports/strings/hostnames, complete SEO & prompt fields, and clean TypeScript compilation.

---

## 4. Approaches Considered & Chosen Decision

| Approach | Summary | Trade-offs | Status |
|---|---|---|---|
| **A — Full Pipeline Upfront** | Build registry pipeline + extract all 238 components + local assets in one big push | Complete day-one SEO, slower to first live site, higher rework risk on component API changes | Absorbed (pipeline + local bundled assets) |
| **B — AST Codemod Only** | Automated strip keeping legacy external URLs | Mechanical code/copy quality and violates the clean-asset requirement | Rejected |
| **C — Hybrid Phased Waves** | **Approach A's exact pipeline + brand-new local `public/media/` assets committed with code**, shipped in verified category waves (Core ~65 → Wave 2 → Wave 3 → Wave 4 until all 238 are done) | Fastest path to flagship quality, validates standalone TSX contract & preview UX early, zero wasted rework, still hits 100% of components | **Selected by user** |

---

## 5. Complete Component Inventory & Category Taxonomy

Total audited inventory: **227 section variants** (150 animated, 77 static), **7 WebGL/Canvas background effects**, and **4 standalone interactive UI showcases** = **238 total components**.

| # | Public Category Slug | Family | Mapped Source Types | Count | Wave |
|---|---|---|---|---:|---|
| 1 | `hero-sections` | Marketing & Narrative | `HERO` (28) | 28 | Wave 1 (12), Wave 2 (16) |
| 2 | `navigation-headers` | Navigation | `HEADER` (11) | 11 | Wave 1 (6), Wave 3 (5) |
| 3 | `footers` | Navigation | `FOOTER` (10) | 10 | Wave 1 (6), Wave 3 (4) |
| 4 | `bento-grids` | Marketing & Narrative | `BENTO` (5) | 5 | Wave 1 (5) |
| 5 | `background-effects` | Effects & Primitives | `backgrounds/effects/*` (7) | 7 | Wave 1 (7) |
| 6 | `feature-sections` | Marketing & Narrative | `FEATURE` (36) | 36 | Wave 1 (12), Wave 2 (12), Wave 4 (12) |
| 7 | `pricing-sections` | Social Proof & Conversion | `PRICING` (7) | 7 | Wave 1 (7) |
| 8 | `cta-sections` | Social Proof & Conversion | `CTA` (6) | 6 | Wave 1 (6) |
| 9 | `interactive-ui` | Effects & Primitives | `globe`, `world-map`, `curved-integration`, `gradient-line-reveal` (4) | 4 | Wave 1 (4) |
| 10 | `testimonials` | Social Proof & Conversion | `TESTIMONIAL` (13) | 13 | Wave 2 (13) |
| 11 | `stats-metrics` | Social Proof & Conversion | `STATS` (9) | 9 | Wave 2 (9) |
| 12 | `logo-clouds` | Social Proof & Conversion | `LOGOS` (9) | 9 | Wave 2 (9) |
| 13 | `content-sections` | Marketing & Narrative | `CONTENT` (20) | 20 | Wave 3 (20) |
| 14 | `portfolios-galleries` | Dynamic & Media | `PORTFOLIO` (10) | 10 | Wave 3 (10) |
| 15 | `process-timelines` | Marketing & Narrative | `PROCESS` (7) | 7 | Wave 3 (7) |
| 16 | `faq-sections` | Social Proof & Conversion | `FAQ` (6) | 6 | Wave 3 (6) |
| 17 | `team-sections` | Social Proof & Conversion | `TEAM` (6) | 6 | Wave 3 (6) |
| 18 | `forms-newsletters` | Social Proof & Conversion | `FORM` (5) + `NEWSLETTER` (3) | 8 | Wave 4 (8) |
| 19 | `articles-case-studies` | Dynamic & Media | `ARTICLE` (4) + `CASE_STUDY` (2) + `SERVICES` (4) + `LISTING` (5) | 15 | Wave 4 (15) |
| 20 | `utility-pages` | Navigation & Utility | `NOT_FOUND` (12) + `COOKIE_CONSENT` (4) + `MAP` (3) + `MENU` (2) | 21 | Wave 4 (21) |

*Total:* 28 + 11 + 10 + 5 + 7 + 36 + 7 + 6 + 4 + 13 + 9 + 9 + 20 + 10 + 7 + 6 + 6 + 8 + 15 + 21 = **238 components**.  
Sub-types (`not-found`, `cookie-consent`, `maps`, `menus`, `services`, `listings`, `case-studies`, `newsletters`, `contact-forms`) stay first-class filterable tags and sub-sections inside their hubs.

### External Dependencies (Verified)
- Core: `next`, `react`, `react-dom`, `tailwindcss` (v4), `typescript`
- Styling & icons: `lucide-react`, `clsx`, `tailwind-merge`
- Animation & visuals: `framer-motion`, `ogl`, `matter-js` (+ `@types/matter-js`)
- Code highlighting: `shiki` (server-side, zero client bloat)
- Replace `uuid` with `crypto.randomUUID()`. Only add `recharts` in Wave 2 if `STATS_INTERACTIVE_CHART` genuinely needs it over clean SVG.

---

## 6. Standalone TSX Contract

Every extracted component at `src/registry/components/<slug>.tsx` MUST follow this contract:
1. **Self-contained single file** (inline tiny local helpers when needed so **Copy Code** delivers one clean drop-in module).
2. **Zero external editor/CMS imports:** No `EditorPrimitives`, `themeUtils`, `fieldFontSize`, `MaybeImage`, `SiteLink`, `MotionControls`, `presetTypography`, `VariantRenderProps`, `DynamicIcon`, `@/entities/*`, or `@/components/editor/*`.
3. **Standard React + Shadcn-compatible Tailwind v4 semantic tokens (Choice 3A):**
   - Use `bg-background`, `text-foreground`, `text-muted-foreground`, `border-border`, `bg-card`, `text-card-foreground`, `bg-primary`, `text-primary-foreground`, `bg-secondary`, `bg-muted`, `bg-accent`.
   - Ship a copyable `globals.css` token setup block (`@custom-variant dark` + `@theme inline` tokens) on every component detail page's **Installation** tab and reference it inside generated AI prompts.
   - Replace `MaybeImage` with plain `<img>` (`loading="lazy"`, proper `alt`, `aspect-*`, `object-cover`).
   - Replace `SiteLink` with plain `<a>`.
   - Replace `DynamicIcon` with explicit static `lucide-react` imports (accepting `LucideIcon` / `ReactNode` props where customizable).
4. **Typed Props with Fresh Realistic Defaults:** Both named and default export, every prop optional with freshly authored domain-matched sample data.
5. **Client Directive Only When Needed:** Add `"use client"` strictly for hooks, events, Framer Motion, canvas, or WebGL.
6. **Zero Legacy/Placeholder Leakage:** No internal demo names, no Lorem Ipsum, and **zero references to any forbidden legacy hostnames anywhere**.
7. **Local Bundled Assets Only:** Every image/media reference points to `/media/<category>/<filename>` committed directly inside `NextDesign/public/media/`.

---

## 7. Brand-New Local Asset Strategy (`public/media/`)

> [!IMPORTANT]
> **Strict Clean-Room Rule:** Tenon must **never** download from, hotlink to, reference, or mention any legacy hostnames, internal product names, or reference repository names anywhere in the repository.

- Curate and download/generate **fresh, legally clean, open-license media assets** (e.g., freshly sourced Unsplash/Pexels photos under permissive licenses, custom generated cohesive editorial/product visuals, and crisp inline SVGs/animated canvas posters where better suited) and commit them directly under `NextDesign/public/media/`:
  ```text
  public/media/
  ├── heroes/          # Product, studio, architecture, editorial scenes
  ├── avatars/         # Diverse, crisp headshots for teams & testimonials
  ├── portfolios/      # Design, brand, industrial, digital showcase plates
  ├── features/        # App mockups, abstract hardware, workspace photography
  ├── articles/        # Editorial cover imagery
  ├── logos/           # Original fictional SVG wordmarks & marks (no real trademarks)
  └── media-credits.json  # Clean local asset catalog: localPath, category, dimensions, license, attribution, semanticTags
  ```
- Optimize all local images cleanly (AVIF/WebP resized appropriately, target crisp quality at low file size so git clone stays lean).
- Video sections (such as hero video backgrounds / video theaters) use a **high-resolution local poster image + optional lightweight CSS/SVG motion or clean user-supplied `videoSrc` prop** instead of committing huge raw multi-megabyte `.mp4` files.
- Inside **Copy Code**, components reference local `/media/<category>/<file>` paths (since every asset ships right inside the repository!) alongside a clean **Asset Note** + optional **Download Asset(s)** link in the detail page Installation tab so developers copying a single file can grab or swap images effortlessly.

---

## 8. Five Reusable Workflows / Skills (Executed on Every Component)

Place both skill docs (`.agents/skills/tenon-*/SKILL.md`) and runnable Node/TS scripts (`scripts/pipeline/`) so every wave enforces the exact same bar:

1. **Component Analyzer** (`tenon-component-analyzer`) — reads source structure, identifies layout, interactive states, motion hooks, responsive breakpoints, light/dark behavior, and required icon/npm dependencies.
2. **Asset Matcher** (`tenon-asset-matcher`) — assigns **fresh local `public/media/` assets** matched semantically to each slot (never duplicates across sibling cards in the same preview, preserves light/dark pairing, verifies file exists on disk).
3. **Component Content Rewriter** (`tenon-content-rewriter`) — writes 100% original, realistic, purpose-matched copy (authentic titles, headings, metrics, testimonials, pricing tiers, FAQs, fictional brand wordmarks — zero placeholder or legacy demo text).
4. **Component SEO Generator** (`tenon-seo-generator`) — creates unique kebab-case `slug`, `seoTitle` (≤60 chars), `seoDescription` (140–160 chars), targeted keywords, tags, 4–6 `relatedSlugs`, and structured **AI Prompt metadata fields** (`visualMood`, `layoutStructure`, `typographyAndColor`, `motionSpec`, `responsiveBehavior`, `adaptationNotes`).
5. **Component Page Builder** (`tenon-page-builder`) — registers `.tsx` + `.json`, compiles `src/registry/index.generated.ts` and `public/r/<slug>.json`, integrates live preview, responsive iframe switcher (Desktop/Tablet/Mobile), light/dark toggle, Shiki code viewer, Copy Code (with `globals.css` token setup tab), and live AI Prompt Studio.

---

## 9. Architecture & Directory Structure

```text
NextDesign/
├── .agents/skills/                 # 5 reusable Tenon workflow skills
├── docs/superpowers/specs/         # This design doc
├── LICENSE                         # MIT license
├── public/
│   ├── media/                      # Brand-new bundled open-license assets (committed with repo)
│   ├── r/                          # Generated CLI-ready JSON payloads per component
│   └── og/                         # Brand & default OG images
├── scripts/
│   └── pipeline/                   # Registry compiler, strict validator (incl. banned-term scan), asset optimizer
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout, fonts, theme provider, metadata defaults
│   │   ├── globals.css             # Tailwind v4 @custom-variant dark + @theme inline tokens
│   │   ├── page.tsx                # Homepage
│   │   ├── components/
│   │   │   ├── page.tsx            # Component Explorer
│   │   │   └── [slug]/page.tsx     # Dedicated Component Detail Page (SSG)
│   │   ├── categories/
│   │   │   ├── page.tsx            # Categories index
│   │   │   └── [category]/page.tsx # Category Hub Page (SSG + SEO intro + FAQ)
│   │   ├── preview/[slug]/page.tsx # Isolated viewport preview route (disallowed in robots.txt)
│   │   ├── prompts/page.tsx        # AI Prompt Studio
│   │   ├── saved/page.tsx          # Local bookmarks + combined full-page prompt builder
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── site/                   # Navbar, Footer, ThemeToggle, CommandSearch (⌘K)
│   │   ├── explorer/               # ExplorerGrid, FilterBar, ComponentCard (lazy preview)
│   │   ├── detail/                 # PreviewStage, CodeViewer, InstallGuide, PromptStudio, CopyButton, RelatedGrid
│   │   └── ui/                     # Minimal Tenon app primitives
│   ├── lib/
│   │   ├── prompt-builder.ts       # Merges pre-authored metadata + live customizer state
│   │   ├── search.ts               # Scored client-side search engine
│   │   ├── seo.ts                  # Metadata + JSON-LD helpers
│   │   ├── theme-tokens.ts         # Copyable globals.css Tailwind v4 token snippet
│   │   └── bookmarks.ts            # localStorage collection helpers
│   └── registry/
│       ├── types.ts                # ComponentMeta, PromptSpec, CategoryDef types
│       ├── categories.ts           # 20 public category definitions + SEO copy + FAQs
│       ├── media-credits.json      # Local bundled asset catalog
│       ├── components/             # Standalone extracted TSX files (<slug>.tsx)
│       ├── metadata/               # Enriched metadata + prompt prose JSON per component
│       ├── loaders.ts              # Dynamic import map for lazy previews
│       └── index.generated.ts      # Auto-generated server-safe catalog index
```

---

## 10. Visual Design Direction

Distinct, crisp, architectural developer aesthetic (not an Aceternity clone):
- **Palette:** Clean alabaster light mode (`#FAFAFA` / `#FFFFFF`, `#0F1115` ink, `#E4E4E7` hairlines) and deep carbon dark mode (`#090A0C` / `#111318`, `#F4F4F5` ink, `#23262F` hairlines), paired with a restrained **signal indigo** accent (`#3B5BDB` / `#6C8CFF` dark) used only for active states, copy confirmation, and the AI Prompt action.
- **Typography:** `Geist` (or `Plus Jakarta Sans`) + `JetBrains Mono` for code, slugs, metadata badges, and keyboard shortcuts via `next/font/google`.
- **Key Pages:**
  - **Homepage:** Hero with instant search bar + live component count + interactive preview → Category quick-strip → Featured Flagship grid → Dual-mode showcase ("Copy TSX" vs "AI Prompt") → Trending / Animated highlights → Recently Added wave → Developer benefits → CTA.
  - **Explorer (`/components`):** Sticky search + filter toolbar, category pills, motion/dependency facets, sort selector, URL-synced query params, lazy-mounted preview grid.
  - **Component Detail (`/components/[slug]`):** Breadcrumbs → Title + description + tags + Bookmark → Preview (Desktop/Tablet/Mobile iframe + Light/Dark + Replay) / Code (Shiki + Copy) / AI Prompt (live customizer + Copy) → Installation (npm deps + copyable `globals.css` token block + local asset note/download) → Usage snippet → Props table → Related components.
  - **AI Prompt Studio (`/prompts`):** Browse/customize component prompts and jump to **Saved (`/saved`)** to assemble multi-section full-page prompts.

---

## 11. SEO & Organic Growth

- `generateStaticParams` for all 238 `/components/[slug]` and 20 `/categories/[category]` routes.
- Unique `<title>`, `<meta name="description">`, canonical URL, Open Graph, and Twitter/X cards per route.
- Dynamic `sitemap.ts` and `robots.ts` (`Disallow: /preview/`).
- JSON-LD: `WebSite` (`SearchAction`) on home; `CollectionPage` + `BreadcrumbList` + `FAQPage` on categories; `SoftwareSourceCode` (`license: "https://opensource.org/licenses/MIT"`, `programmingLanguage: "TypeScript"`, `runtimePlatform: "React / Next.js"`) + `BreadcrumbList` on component detail pages.
- Strict semantic HTML, single `<h1>`, strong internal linking between related components and neighboring categories.
- Site base URL via `NEXT_PUBLIC_SITE_URL` env var (placeholder until domain is verified).

---

## 12. Phased Wave Execution Plan

| Wave | Scope | Exit Gate |
|---|---|---|
| **Wave 0 — Foundation, Assets & Pipeline** | Init git inside `NextDesign`, create `LICENSE` (MIT), scaffold Next.js + Tailwind v4 + Shadcn-compatible tokens, curate/bundle initial clean open-license media pack into `public/media/` + `media-credits.json`, author 5 skills + pipeline scripts (incl. strict forbidden-domain validator), build Homepage, Explorer, Detail shell, `/preview/[slug]`, Category hubs, Prompts/Saved, SEO infra. | `validate-registry`, `tsc --noEmit`, `eslint`, and `next build` pass cleanly. |
| **Wave 1 — Core Flagship (65)** | 12 Heroes, 12 Features, 6 Headers, 6 Footers, 5 Bento Grids, 7 Pricing, 6 CTAs, 7 Background Effects, 4 Interactive UI = **65 components**. | Full 5-skill pass, clean fresh assets & copy, zero validator hits, passing build, Playwright desktop + mobile visual QA. |
| **Wave 2 — Social Proof & Remaining Core (59)** | 16 Heroes, 12 Features, 13 Testimonials, 9 Stats, 9 Logo Clouds = **59 components**. | Same gate. |
| **Wave 3 — Narrative, Media & Team (58)** | 5 Headers, 4 Footers, 20 Content, 10 Portfolios, 7 Process, 6 FAQ, 6 Team = **58 components**. | Same gate. |
| **Wave 4 — Utility, Forms & Remaining (56)** | 12 Features, 8 Forms/Newsletters, 15 Articles/Case Studies/Services/Listings, 21 Utility (`404`, `Cookie Consent`, `Maps`, `Menus`) = **56 components**. | Same gate. Total = **238/238**. |
| **Wave 5 — Full SEO, Perf & QA Sweep** | Audit all 238 pages for broken images, duplicate titles/descriptions, missing assets, contrast, dark/light parity, forbidden-string scan across the entire repo, lint, typecheck, production build, and Playwright QA matrix. | 100% pass across all checks. |

---

## 13. Decisions Settled by the Builder (Check While Reading)

- **MIT License** as the default open-source license for Tenon's own code and metadata.
- **`DynamicIcon` replacement:** Static `lucide-react` imports in all extracted components (no dynamic loader boilerplate).
- **AI Prompt architecture:** Pre-authored component-specific prompt fields inside each `metadata/<slug>.json`, merged deterministically at runtime with customizer toggles.
- **Video-background sections:** Lightweight local poster image + subtle CSS/SVG motion + optional user-supplied `videoSrc` prop (no huge raw `.mp4` committed to git).
- **Git init scope:** Initialize a fresh git repository inside `/Users/voldemort/Desktop/Open Source/NextDesign` (never touch the parent home directory `.git`).
- **Typography & accent:** `Geist` (or `Plus Jakarta Sans`) + `JetBrains Mono` with restrained signal indigo (`#3B5BDB` / `#6C8CFF`).
- **`STATS_INTERACTIVE_CHART`:** Inspect in Wave 2 before deciding between pure SVG or adding `recharts`.
