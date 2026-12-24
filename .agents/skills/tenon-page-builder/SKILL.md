---
name: tenon-page-builder
description: Compose a cohesive, responsive landing page or multi-section Next.js route from existing Tenon UI registry components with consistent theming, spacing, and narrative flow.
---

# Tenon Page Builder

Assemble complete pages inside a Next.js App Router project by selecting, ordering, and configuring standalone components from the Tenon UI registry.

## Inputs
- Target page goal, audience, and primary conversion action.
- Available components indexed in `src/registry/index.generated.ts` (or compiled payloads in `public/r/<slug>.json`).

## Composition Principles
1. **Narrative Arc**
   - Typical high-converting order:
     1. `navigation-headers` (single clean top bar)
     2. `hero-sections` (one decisive value proposition + primary CTA)
     3. `logo-clouds` (quiet trust strip)
     4. `feature-sections` / `bento-grids` (2–3 varied layouts, avoid repeating identical grids back-to-back)
     5. `process-timelines` or `content-sections` (how it works or story)
     6. `testimonials` / `stats-metrics` (social proof)
     7. `pricing-sections` (optional)
     8. `faq-sections` (resolve top objections)
     9. `cta-sections` (single closing action)
     10. `footers` (navigation + copyright)
2. **Visual & Motion Discipline**
   - Stick to one primary surface palette (light, dark, or semantic token-driven with light/dark support).
   - Pair at most one `webgl` or heavy `animated` focal section above the fold with calmer `static`/`subtle` sections below.
   - Ensure every section shares one consistent brand name, tone of voice, and CTA destination.
3. **Implementation Steps**
   - Read metadata from `REGISTRY_BY_SLUG` to verify `dependencies`, `isClientComponent`, `props`, and `assets`.
   - Install only the unique union of required dependencies.
   - Import components directly from `@/registry/components/<slug>` (or paste standalone code from `public/r/<slug>.json`).
   - Pass cohesive domain-specific props so copy, links, and `/media/` assets align across all sections.
   - Check responsive behavior at 375px, 768px, and 1280px+ and confirm semantic heading order (exactly one `<h1>` in the hero, `<h2>` for major sections).
4. **Verify**
   - Run `bun run typecheck && bun run build` (or the app's equivalent checks) after wiring the page.
