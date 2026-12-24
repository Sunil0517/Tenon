---
name: tenon-component-analyzer
description: Inspect a standalone React/Tailwind v4 component TSX file and produce its typed ComponentMeta draft, dependency list, props documentation, motion classification, and AI promptSpec breakdown.
---

# Tenon Component Analyzer

Analyze a candidate TSX component in `src/registry/components/<slug>.tsx` and emit a clean, accurate metadata draft matching `ComponentMeta` in `src/registry/types.ts`.

## Inputs
- Target component TSX file path (`src/registry/components/<slug>.tsx`).
- Valid categories and families from `src/registry/categories.ts` (`CATEGORY_MAP`).

## Analysis Checklist
1. **Identity & Taxonomy**
   - Derive a unique kebab-case `slug` matching the filename stem.
   - Record the PascalCase default export name as `exportName`.
   - Pick one valid `category` from `CATEGORY_MAP` and copy its exact `family`.
   - Choose 3–6 concise, lowercase `tags` describing layout, aesthetic, and use case.
2. **Runtime & Dependencies**
   - Detect `"use client"` at the top of the file for `isClientComponent`.
   - List only allowlisted packages from imports: `framer-motion`, `lucide-react`, `ogl`, `matter-js`, `clsx`, `tailwind-merge`.
   - Flag any banned editor or dynamic-icon imports so they are replaced before validation.
3. **Motion & Theme Support**
   - Classify `motionLevel`: `static` (no animation), `subtle` (hover/CSS transitions), `animated` (entrance/scroll loops), `interactive` (stateful transitions/gestures), or `webgl` (shader/OGL canvas).
   - Set `isAnimated: motionLevel !== "static"`.
   - Confirm dark mode compatibility (`supportsDarkMode`) by checking semantic Tailwind v4 tokens (`bg-background`, `text-foreground`, `border-border`, `dark:` utilities).
4. **Props & Usage**
   - Extract exported prop fields into `props[]` with `{ name, type, defaultValue, description }`.
   - Provide a minimal, copy-pasteable `usageSnippet` importing the default export from `@/registry/components/<slug>`.
5. **Local Media Audit**
   - Collect every `"/media/..."` or `'/media/...'` string into `assets[]`.
   - Flag any external `https://` image URL inside `src=` for replacement via `tenon-asset-matcher`.
6. **Prompt Specification (`promptSpec`)**
   - Complete every required field clearly: `purpose`, `visualMood`, `layoutStructure`, `typographyAndColor`, `motionSpec`, `responsiveBehavior`, `adaptationNotes`, and non-empty `customizationHooks[]`.

## Output
Write or update `src/registry/metadata/<slug>.json`, leaving SEO refinement to `tenon-seo-generator` if needed, then verify with:

```bash
bun run registry:validate
```
