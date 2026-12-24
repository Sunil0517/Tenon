# Tenon UI Branding, Logo/Favicon & SEO Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a unified **Geometric "T" Joinery Block** brand identity (logo, SVG/PNG favicons, Apple touch icon, web manifest, dynamic 1200×630 PNG OG cards) and comprehensive technical/on-page/entity/AI-search SEO driven everywhere from a single `SITE_URL` derived from `NEXT_PUBLIC_SITE_URL`.

**Architecture:** `src/lib/seo.ts` becomes the single source of truth for `SITE_URL` (reading `process.env.NEXT_PUBLIC_SITE_URL`, defaulting to `https://tenon-rho.vercel.app`), `stripBrandSuffix`, `buildRootMetadata`, `buildWebsiteJsonLd` (`Organization` + `WebSite` + `alternateName` + `sameAs`), `buildCollectionJsonLd`, `buildComponentMetadata`, and `buildCategoryMetadata`. Every dynamic route (`sitemap.ts`, `robots.ts`, `llms.txt/route.ts`, `manifest.ts`, `opengraph-image.tsx`) reads `SITE_URL` directly so switching domains requires changing only `NEXT_PUBLIC_SITE_URL`.

**Tech Stack:** Next.js 16 (App Router, Turbopack, built-in `next/og` `ImageResponse`), React 19, TypeScript 5 (strict), Tailwind CSS v4, Lucide React, Bun (`bun test`).

**Spec:** [2026-12-24-tenon-branding-seo-design.md](file:///Users/voldemort/Desktop/Open%20Source/Tenon/docs/superpowers/specs/2026-12-24-tenon-branding-seo-design.md)

## Global Constraints

- **Single `SITE_URL` source of truth:** Every URL (canonicals, `sitemap.xml`, `robots.txt`, `llms.txt`, `og:url`, `og:image`, `twitter:image`, JSON-LD) MUST derive from `SITE_URL` (`process.env.NEXT_PUBLIC_SITE_URL || "https://tenon-rho.vercel.app"`). Never hardcode `tenon-rho.vercel.app` or `tenon.dev` anywhere else (including `llms.txt` — served via `src/app/llms.txt/route.ts`, NOT static `public/llms.txt`).
- **Zero new dependencies:** Use built-in `next/og` `ImageResponse` and existing Tailwind/Lucide setup.
- **No double-branded `<title>` tags:** Strip trailing ` | Tenon UI`, ` — Tenon UI`, or ` - Tenon UI` before Next.js applies `title.template: "%s | Tenon UI"`.
- **Clean-room rule & standalone contract untouched:** Do not edit `src/registry/components/*` or `src/registry/metadata/*`; zero legacy references anywhere.
- **Google SERP & social compliance:** Favicons include crisp 48×48 PNG (`src/app/icon.tsx`) + scalable vector (`src/app/icon.svg`); OG images are **1200×630 PNG** (never SVG).
- **Avoid `useEffect` `setState`** and keep strict TypeScript (`tsc --noEmit` 0 errors, `eslint .` 0 errors/warnings).

## Review Focus

1. **Double-branded `<title>` tags** (e.g., `"Free React Hero Sections | Tenon UI"` or `"... — Tenon UI"` passed into `title.template: "%s | Tenon UI"`) → `stripBrandSuffix` must normalize all variants cleanly so rendered titles never repeat `Tenon UI`.
2. **Hardcoded deployment URL in static files** (e.g., `llms.txt` or OG tags still emitting `tenon.dev` or `tenon-rho.vercel.app` when `NEXT_PUBLIC_SITE_URL=https://custom.example` is set) → `llms.txt` must be a route handler using `SITE_URL`, and `seo.ts` must handle trailing slashes safely (`https://custom.example/` → `https://custom.example`).
3. **Malformed or empty `NEXT_PUBLIC_SITE_URL`** (e.g., `""`, whitespace, or missing protocol) → normalize safely without throwing `new URL(...)` crashes at build time.
4. **Client-only `/saved` page indexing** → because `src/app/saved/page.tsx` is `"use client"`, put `export const metadata: Metadata = { robots: { index: false, follow: false } }` inside `src/app/saved/layout.tsx`, disallow `/saved` in `robots.ts`, and keep it out of `sitemap.ts`.
5. **Logo mark mismatch across surfaces** → define the Geometric **"T" Joinery Block** once conceptually (`viewBox="0 0 32 32"`: rounded dark square badge or bare transparent ink mark with top horizontal lintel + left vertical stem + interlocking right indigo tenon notch) and mirror exact geometry across `Logo.tsx`, `icon.svg`, `icon.tsx`, `apple-icon.tsx`, `opengraph-image.tsx` files, and `public/og/tenon-og.svg`.

---

## File Map

- Create: `src/app/icon.svg` — Crisp vector favicon (Geometric "T" Joinery Block on dark rounded badge).
- Create: `src/app/icon.tsx` — 48×48 PNG favicon (`ImageResponse`) meeting Google SERP favicon spec.
- Create: `src/app/apple-icon.tsx` — 180×180 PNG Apple touch icon (`ImageResponse`).
- Create: `src/app/manifest.ts` — Web App Manifest (`name: "Tenon UI"`, `short_name: "TenonUI"`).
- Modify: `src/components/site/Logo.tsx` — Update `LogoMark` to the exact unified Geometric "T" Joinery Block.
- Modify: `public/og/tenon-og.svg` — Update vector reference mark to match Geometric "T" Joinery Block.
- Modify: `src/lib/seo.ts` — `SITE_URL` env normalization defaulting to `https://tenon-rho.vercel.app`, `GITHUB_URL`, `stripBrandSuffix`, `robots`/`googleBot`, `verification`, `Organization` + `WebSite` (`alternateName: ["TenonUI", "Tenon"]`, `sameAs`) + `buildCollectionJsonLd`, explicit PNG OG/Twitter metadata hooks.
- Modify: `src/lib/libs.test.ts` — Update & expand tests for `SITE_URL` normalization, `stripBrandSuffix`, `Organization`/`alternateName`/`sameAs` JSON-LD, and `buildCollectionJsonLd`.
- Create: `src/app/opengraph-image.tsx` — Flagship 1200×630 PNG OG image (live component/category counts).
- Create: `src/app/categories/[category]/opengraph-image.tsx` — Dynamic 1200×630 PNG OG image per category.
- Create: `src/app/components/[slug]/opengraph-image.tsx` — Dynamic 1200×630 PNG OG image per component.
- Modify: `src/app/robots.ts` — Allow `/`, disallow `["/preview/", "/saved"]`, emit `host: SITE_URL`, `sitemap: ${SITE_URL}/sitemap.xml`.
- Modify: `src/app/sitemap.ts` — Exclude `/saved` & `/preview/*`, emit clean `SITE_URL` links with accurate `lastModified`.
- Create: `src/app/llms.txt/route.ts` — Dynamic `text/plain` AI-crawler catalog summary deriving all URLs from `SITE_URL`.
- Create: `src/app/saved/layout.tsx` — Export `metadata` with `robots: { index: false, follow: false }` and clean title.
- Modify: `src/app/page.tsx` — Naturally anchor **`Tenon UI`** in visible hero eyebrow/copy.
- Modify: `src/app/components/page.tsx` — Use `stripBrandSuffix`/clean title, add `buildCollectionJsonLd` JSON-LD script.
- Modify: `src/app/categories/page.tsx` — Clean metadata + `buildCollectionJsonLd` JSON-LD script.
- Modify: `src/components/site/Footer.tsx` — Add GitHub repo link (`https://github.com/Sunil0517/Tenon`) and `/llms.txt` link.

---

### Task 1: Harden `src/lib/seo.ts` (Single `SITE_URL`, Title Deduplication, Entity JSON-LD) & Update Tests

**Files:**
- Modify: `src/lib/seo.ts`
- Modify: `src/lib/libs.test.ts`

**Interfaces:**
- Produces in `src/lib/seo.ts`:
  - `export const SITE_NAME = "Tenon UI"`
  - `export const SITE_ALTERNATE_NAMES = ["TenonUI", "Tenon"] as const`
  - `export const GITHUB_URL = "https://github.com/Sunil0517/Tenon"`
  - `export function resolveSiteUrl(raw?: string): string` (trims, validates http/https URL, strips trailing slash, falls back safely to `"https://tenon-rho.vercel.app"`)
  - `export const SITE_URL = resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL)`
  - `export function stripBrandSuffix(title: string): string` (strips trailing `| Tenon UI`, `— Tenon UI`, `- Tenon UI`, `| TenonUI` case-insensitively)
  - `export function buildRootMetadata(): Metadata` (with `metadataBase`, `robots`, `googleBot`, `authors`, `creator`, `publisher`, `category: "technology"`, `verification.google` from `process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `openGraph`, `twitter`)
  - `export function buildComponentMetadata(meta: ComponentMeta): Metadata` (passes stripped title into Next.js template so no double-branding ever occurs!)
  - `export function buildCategoryMetadata(category: CategoryDef, count: number): Metadata` (passes stripped title!)
  - `export function buildWebsiteJsonLd()` (`@graph` containing `Organization` with `sameAs: [GITHUB_URL]` + `WebSite` with `alternateName` + `SearchAction` + `SoftwareApplication` with `codeRepository: GITHUB_URL`)
  - `export function buildCollectionJsonLd(title: string, description: string, path: string)` (`CollectionPage` + `BreadcrumbList`)

- [ ] **Step 1: Update & add failing SEO unit tests in `src/lib/libs.test.ts`**
  - Verify `resolveSiteUrl("https://custom.example///")` → `"https://custom.example"`.
  - Verify `resolveSiteUrl("")` and `resolveSiteUrl("not-a-url")` → `"https://tenon-rho.vercel.app"`.
  - Verify `stripBrandSuffix("Hero Sections | Tenon UI")` → `"Hero Sections"`, `stripBrandSuffix("Card — Tenon UI")` → `"Card"`, `stripBrandSuffix("Grid - TenonUI")` → `"Grid"`.
  - Verify `buildComponentMetadata` and `buildCategoryMetadata` return titles without trailing `Tenon UI` (since `layout.tsx`'s `title.template` appends ` | Tenon UI`).
  - Verify `buildWebsiteJsonLd()` emits `@graph` with `Organization` (`sameAs` includes `GITHUB_URL`), `WebSite` (`alternateName` includes `"TenonUI"`, `SearchAction` uses `SITE_URL`), and `robots`/`googleBot` exist on `buildRootMetadata()`.
- [ ] **Step 2: Implement updated helpers in `src/lib/seo.ts`**
- [ ] **Step 3: Commit** `feat(seo): centralize SITE_URL, strip duplicate title suffixes, and add Organization JSON-LD`

---

### Task 2: Create Unified Geometric "T" Joinery Block Logo, Favicons & Manifest

**Files:**
- Modify: `src/components/site/Logo.tsx`
- Create: `src/app/icon.svg`
- Create: `src/app/icon.tsx`
- Create: `src/app/apple-icon.tsx`
- Create: `src/app/manifest.ts`
- Modify: `public/og/tenon-og.svg`

**Geometry contract (`32×32` viewBox):**
- Badge (for `icon.svg`, `icon.tsx`, `apple-icon.tsx`, OG cards): rounded square `rx="7"` fill `#090a0c` (with hairline stroke `#23262f` on SVG/cards).
- Top architectural lintel bar: `x="6" y="7" width="20" height="6" rx="1.8"` in primary ink (`#f4f4f5` on dark badge, `fill-foreground` inside `LogoMark`).
- Left mortise stem pillar: `x="12" y="15" width="6" height="10" rx="1.8"` in primary ink.
- Right interlocking tenon notch: `x="20" y="15" width="6" height="10" rx="1.8"` in Tenon Signal Indigo (`#6c8cff` on dark badge, `fill-brand` inside `LogoMark`).
- Reads unmistakably as **"T"** at 16×16 while echoing interlocking joinery.

- [ ] **Step 1: Update `LogoMark` in `src/components/site/Logo.tsx`** (keep `Tenon UI` wordmark styling clean and consistent).
- [ ] **Step 2: Create `src/app/icon.svg`**, **`src/app/icon.tsx`** (`size = { width: 48, height: 48 }`, `contentType = "image/png"`), **`src/app/apple-icon.tsx`** (`size = { width: 180, height: 180 }`, `contentType = "image/png"`), and **`src/app/manifest.ts`** (`name: "Tenon UI"`, `short_name: "TenonUI"`, `theme_color: "#090a0c"`, `background_color: "#090a0c"`, `start_url: "/"`, icon references to `/icon.svg` & `/icon`).
- [ ] **Step 3: Sync `public/og/tenon-og.svg`** logo lockup with the exact same "T" Joinery Block.
- [ ] **Step 4: Commit** `feat(brand): add unified Tenon UI T joinery logo, favicons, and web manifest`

---

### Task 3: Add Dynamic 1200×630 PNG Open Graph Images (`next/og`)

**Files:**
- Create: `src/app/opengraph-image.tsx`
- Create: `src/app/categories/[category]/opengraph-image.tsx`
- Create: `src/app/components/[slug]/opengraph-image.tsx`

- [ ] **Step 1: Create `src/app/opengraph-image.tsx`** (`runtime = "nodejs"`, `size = { width: 1200, height: 630 }`, `contentType = "image/png"`, `alt = "Tenon UI — Free React, Next.js & Tailwind CSS v4 Component Library"`). Render dark architectural backdrop `#090a0c` + subtle indigo glow + **T Joinery Block** mark + `"Tenon UI"` + live `${REGISTRY_INDEX.length} Components · ${CATEGORIES.length} Categories · MIT` pills + clean tagline. Display hostname dynamically via `new URL(SITE_URL).host` so changing `NEXT_PUBLIC_SITE_URL` updates the printed URL badge on every OG card automatically!
- [ ] **Step 2: Create `src/app/categories/[category]/opengraph-image.tsx`** (static params via `generateStaticParams` matching `CATEGORIES`, rendering category name, description excerpt, live component count, `T Joinery Block`, and `new URL(SITE_URL).host`).
- [ ] **Step 3: Create `src/app/components/[slug]/opengraph-image.tsx`** (static params via `generateStaticParams` matching `getAllSlugs()`, rendering component title, category pill, motion level, `"Light & Dark"` / `"AI Prompt"` badges, `T Joinery Block`, and `new URL(SITE_URL).host`).
- [ ] **Step 4: Commit** `feat(seo): add dynamic 1200x630 PNG Open Graph images for home, categories, and components`

---

### Task 4: Wire `robots.ts`, `sitemap.ts`, Dynamic `llms.txt/route.ts`, `/saved` `noindex`, On-Page Copy & Footer

**Files:**
- Modify: `src/app/robots.ts`
- Modify: `src/app/sitemap.ts`
- Create: `src/app/llms.txt/route.ts`
- Create: `src/app/saved/layout.tsx`
- Modify: `src/app/page.tsx`
- Modify: `src/app/components/page.tsx`
- Modify: `src/app/categories/page.tsx`
- Modify: `src/components/site/Footer.tsx`

- [ ] **Step 1: Update `src/app/robots.ts`** — allow `/`, disallow `["/preview/", "/saved"]`, add `host: SITE_URL`, keep `sitemap: ${SITE_URL}/sitemap.xml`.
- [ ] **Step 2: Update `src/app/sitemap.ts`** — confirm only indexable canonical URLs (`/`, `/components`, `/categories`, `/prompts`, `/categories/*`, `/components/*`) derived from `SITE_URL`, accurate `lastModified`.
- [ ] **Step 3: Create `src/app/llms.txt/route.ts`** — `export const dynamic = "force-static";` returning `text/plain; charset=utf-8` summarizing Tenon UI (`SITE_NAME`, `SITE_URL`, `GITHUB_URL`, key routes, total component count, and all 20 category links derived strictly from `SITE_URL`!).
- [ ] **Step 4: Create `src/app/saved/layout.tsx`** — export `metadata: Metadata = { title: "Saved Collection", robots: { index: false, follow: false } }`.
- [ ] **Step 5: Strengthen on-page branding & structured data** in `src/app/page.tsx` (anchor `"Tenon UI"` naturally in the hero eyebrow/lead), `src/app/components/page.tsx` (add `buildCollectionJsonLd` script, clean title), `src/app/categories/page.tsx` (add `buildCollectionJsonLd` script, clean title), and `src/components/site/Footer.tsx` (add GitHub repo link `GITHUB_URL` and `/llms.txt` link).
- [ ] **Step 6: Verify & deploy**

Run:
```bash
cd "/Users/voldemort/Desktop/Open Source/Tenon" \
  && bun run registry:validate \
  && bun test \
  && bun run typecheck \
  && bun run lint \
  && bun run build
```
Also verify zero stray `tenon.dev` references remain anywhere in `src/`, then commit & push to `origin main`.
