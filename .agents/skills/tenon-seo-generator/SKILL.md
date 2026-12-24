---
name: tenon-seo-generator
description: Generate unique, high-signal SEO titles, meta descriptions, keywords, and relatedSlugs for Tenon UI component metadata files while obeying validation constraints.
---

# Tenon SEO Generator

Craft search-ready, non-duplicative SEO metadata inside `src/registry/metadata/<slug>.json` so every component page ranks cleanly and differentiates itself across the registry.

## Constraints (Enforced by Validator)
- `seo.title` must be **non-empty**, **<= 70 characters**, and **unique** across the entire registry (case-insensitive).
- `seo.description` must be **non-empty** and unique in phrasing (aim for 130–155 characters).
- `seo.keywords` should contain 4–8 concrete search phrases (framework + pattern + style).
- Avoid placeholder copy and hype adjectives.

## Naming & Writing Pattern
- **`seo.title`:** `<Pattern / Title> – React & Tailwind Section | Tenon UI` (trim pattern modifiers to stay strictly at or below 70 characters).
- **`seo.description`:** State what the component does, key visual/interactive traits, stack (`React`, `Next.js`, `Tailwind CSS v4`), and dark mode or motion support.
- **`keywords`:** Mix exact pattern terms (`bento grid`, `pricing toggle`), stack terms (`tailwind v4 hero`, `nextjs footer`), and visual intent (`animated`, `dark mode`, `responsive`).
- **`relatedSlugs`:** Link 3–5 genuinely existing slugs in the same or adjacent category (verify against `src/registry/metadata/`).

## Workflow
1. Read `src/registry/metadata/<slug>.json` and check existing `seo.title` values across `src/registry/metadata/*.json` to avoid collisions.
2. Draft `seo.title` (verify length <= 70), `seo.description`, `seo.keywords`, and `relatedSlugs`.
3. Save the updated JSON file.
4. Run validation:

```bash
bun run registry:validate
```
