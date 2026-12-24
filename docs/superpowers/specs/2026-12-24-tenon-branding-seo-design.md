# Tenon UI — Branding, Logo/Favicon & SEO Architecture Design

**Date:** 2026-12-24
**Status:** Draft — Awaiting Approval
**Scope:** Project-wide branding identity, unified logo/favicon/OG asset pipeline, and technical + on-page + entity + AI-search SEO hardening across all 260+ static routes.

## 1. Intent & Why

Make **Tenon UI** immediately recognizable, trustworthy, and discoverable on Google, Bing, AI answer engines (Perplexity, ChatGPT, Claude), and social platforms (X, Discord, Slack, LinkedIn, GitHub). Today, four concrete SEO and branding defects undermine search visibility:

1. `SITE_URL` defaults to unowned `https://tenon.dev`, breaking every canonical tag, sitemap URL, `robots.txt` pointer, and JSON-LD reference whenever `NEXT_PUBLIC_SITE_URL` is unset.
2. Title tags double-brand (`... | Tenon UI | Tenon UI` and `... — Tenon UI | Tenon UI`) because `title.template` wraps titles that already include the brand name.
3. No PNG `og:image` / `twitter:image`, no favicons (`icon.svg`, `icon.tsx`, `apple-icon.tsx`), no `manifest.ts`, and conflicting logo marks between `Logo.tsx` and `public/og/tenon-og.svg`.
4. Weak Knowledge Graph entity signals: no `"Tenon UI"` anchor in the homepage H1/hero copy, no `Organization` / `SoftwareApplication` / `sameAs` GitHub link in JSON-LD or footer, no `noindex` on client-only `/saved`, no `public/llms.txt`, and no Search Console verification env hook.

## 2. Goals, Non-Goals & Anti-Goals

**Goals**
- Every indexable page emits accurate, self-referencing canonical URLs pointing to the live deployment (`https://tenon-rho.vercel.app` by default, overridden cleanly via `NEXT_PUBLIC_SITE_URL`).
- Zero duplicate brand suffixes in `<title>` tags; every `<title>` stays ≤ 60–65 characters and aligns cleanly with its visible `<h1>`.
- One unified geometric **"T" Joinery Block** brand mark rendered consistently across navbar, footer, SVG/PNG favicons (including 48×48 Google SERP friendly icon), Apple touch icon, web manifest, and dynamic 1200×630 **PNG** Open Graph cards (`opengraph-image.tsx`).
- Rich valid Schema.org JSON-LD (`Organization`, `WebSite` with `alternateName: ["TenonUI", "Tenon"]`, `SearchAction`, `SoftwareSourceCode`, `CollectionPage`, `BreadcrumbList`, `FAQPage`).
- AI-search discoverability via `public/llms.txt` (plus clean `robots.txt` rules allowing major search & AI crawlers while disallowing `/preview/` and `/saved`).
- Client-only `/saved` page explicitly marked `noindex, follow` and excluded from `sitemap.xml`.

**Non-Goals**
- Building a blog/CMS or rewriting the 238 standalone component TSX files.
- Purchasing a custom domain or running paid backlink campaigns (can swap `NEXT_PUBLIC_SITE_URL` later with zero code changes).
- Adding any new npm dependencies (Next.js App Router includes `next/og` `ImageResponse` natively).

**Anti-Goals**
- Never touch standalone component contracts inside `src/registry/components/` or reintroduce any legacy references (strict clean-room rule enforced via `validate-registry.ts`).
- Never use SVG for `og:image` / `twitter:image` (unsupported by X/Discord/Slack/LinkedIn).
- Never stuff hidden keywords or duplicate thin category descriptions.

## 3. Approaches Considered

1. **Minimal Metadata Patch (rejected):** Only change `SITE_URL` default and fix duplicate title suffixes. *Trade-off:* Fastest, but leaves social previews broken (no PNG OG cards), zero SERP favicons, weak brand recognition, and no entity/GitHub signals.
2. **Full Unified Brand + Technical/On-Page/Entity/AI SEO System (selected — best for SEO):** One shared geometric **"T" Joinery Block** powering navbar/footer, SVG/PNG favicons, Apple icon, manifest, and dynamic 1200×630 PNG `ImageResponse` OG cards across home, categories, and all 238 components; plus clean canonicals, stripped duplicate title suffixes, `Organization`/`sameAs` JSON-LD, Search Console verification env hook, `noindex` on `/saved`, `robots.txt` + `sitemap.xml`, and `public/llms.txt`. *Trade-off:* Slightly larger build step (~2–4s extra for static PNG OG image generation, cached on CDN), zero runtime dependencies, maximum organic & social CTR.
3. **Full Editorial Content Hub + Programmatic Landing Pages (deferred):** Adding long-form tutorials, comparison pages, and `/stacks/[stack]` pages. *Trade-off:* High long-term traffic upside, best tackled as a separate follow-up project after technical SEO foundations are indexed.

## 4. Brand & SEO Decisions (Chosen as Best for SEO)

- **Primary brand name:** **`Tenon UI`** (natural token boundary for `"UI"` queries), paired with `alternateName: ["TenonUI", "Tenon"]` in JSON-LD to capture exact-match `"TenonUI"` searches.
- **Canonical default URL:** `https://tenon-rho.vercel.app` (reads `process.env.NEXT_PUBLIC_SITE_URL` first so switching to a future custom domain requires only one env var).
- **Repository entity link:** `https://github.com/Sunil0517/Tenon` wired in `Organization.sameAs`, `SoftwareApplication.codeRepository`, Navbar (optional subtle GitHub icon button), and Footer.
- **Logo mark — Geometric "T" Joinery Block:**
  - Bold architectural `"T"` rendered on a `32×32` square viewBox using two interlocking blocks:
    - Top horizontal lintel + left vertical stem in crisp foreground ink (`#f4f4f5` on dark badge / `currentColor` inline).
    - Right interlocking tenon notch in Tenon Signal Indigo (`#6c8cff` on dark / `#3b5bdb` on light).
  - Instant legibility as **"T"** at 16×16 tab size, 48×48 Google SERP favicon, 180×180 Apple touch icon, and 512×512 manifest icon.
- **Title deduplication helper (`formatPageTitle` in `src/lib/seo.ts`):** Strips trailing ` | Tenon UI`, ` — Tenon UI`, or ` - Tenon UI` from any metadata title before passing it to Next.js `title.template` (`"%s | Tenon UI"`), eliminating all 258+ double-branded `<title>` tags **without rewriting 238 individual metadata JSON files**.
- **Metadata & Social Coverage:**
  - `src/app/opengraph-image.tsx` (1200×630 PNG) — flagship Tenon UI branded card with live component/category count.
  - `src/app/categories/[category]/opengraph-image.tsx` (1200×630 PNG) — category name, component count, Tenon mark.
  - `src/app/components/[slug]/opengraph-image.tsx` (1200×630 PNG) — component title, category badge, motion/dark-mode pills, Tenon mark.
  - `src/app/icon.svg` — crisp scalable vector favicon using the new "T" Joinery Block.
  - `src/app/icon.tsx` — 48×48 PNG favicon (meets Google Search favicon requirement).
  - `src/app/apple-icon.tsx` — 180×180 PNG Apple touch icon.
  - `src/app/manifest.ts` — Web App Manifest (`name: "Tenon UI"`, `short_name: "TenonUI"`, theme color `#090a0c` / `#3b5bdb`, icon pointers).
  - `public/og/tenon-og.svg` updated to match the exact new "T" Joinery Block (kept for vector reference; never used as primary `og:image`).
- **On-Page & Crawlability Improvements:**
  - `src/lib/seo.ts`: add `metadata.robots` (`index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 }`), `authors`, `creator`, `publisher`, `category: "technology"`, `verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }`, and `Organization` + `WebSite` + `sameAs` JSON-LD.
  - `src/app/page.tsx`: naturally anchor **`Tenon UI`** in the hero eyebrow/intro copy while keeping crisp developer-first typography, and include `CollectionPage`/count context.
  - `src/app/components/page.tsx` & `src/app/categories/page.tsx`: add concise `BreadcrumbList` / `CollectionPage` JSON-LD.
  - `src/app/saved/page.tsx` (or `layout.tsx` metadata wrapper): mark `robots: { index: false, follow: false }` so client-side empty state isn't indexed.
  - `src/app/robots.ts`: explicitly allow `/` and disallow `["/preview/", "/saved"]`, and include `host: SITE_URL` + `sitemap: ${SITE_URL}/sitemap.xml`.
  - `src/app/sitemap.ts`: accurate `lastModified` dates from component `addedAt`, clean canonical URLs, excluding `/saved` and `/preview/*`.
  - `public/llms.txt`: concise machine-readable catalog overview linking homepage, explorer, prompt studio, and all 20 category URLs for AI crawlers/assistants.
  - `src/components/site/Footer.tsx`: add GitHub repository link (`https://github.com/Sunil0517/Tenon`) and `llms.txt` link.

## 5. What's Left to the Builder

- Exact pixel proportions/corner radii inside `Logo.tsx` and `next/og` `ImageResponse` JSX (stay within the "T" Joinery Block geometry and Tenon palette `#090a0c`, `#111318`, `#f4f4f5`, `#3b5bdb`, `#6c8cff`).
- Unit tests in `src/lib/libs.test.ts` updated for new default `SITE_URL` (`https://tenon-rho.vercel.app`), `stripBrandSuffix` / title deduplication, `Organization` + `alternateName` JSON-LD, and `robots`/`sitemap` integrity.
- Verification via `bun test`, `bun run typecheck`, `bun run lint`, and `bun run build` confirming all static PNG OG routes generate cleanly.
