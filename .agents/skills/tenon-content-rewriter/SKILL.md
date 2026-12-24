---
name: tenon-content-rewriter
description: Rewrite placeholder, generic, or repetitive copy inside Tenon UI components into crisp, original, realistic English tailored to each component's layout and domain.
---

# Tenon Content Rewriter

Replace placeholder copy with authentic, domain-fit English copy that preserves layout rhythm, line lengths, and clean-room originality.

## Rules
- Never leave `Lorem Ipsum`, `TBD`, `Sample Text`, or repeated stub headings anywhere in TSX or metadata JSON.
- Never copy trademarked product copy, real customer quotes, or restricted names/domains.
- Keep copy grounded and realistic: concise headlines, specific benefits, plausible fictional brand names, ordinary realistic names for avatars, and clean fictional domains like `example.com`.
- Preserve character count and line count so headings, buttons, badges, and cards maintain balanced wrapping across mobile and desktop.

## Workflow
1. **Audit Text Slots**
   - Read `src/registry/components/<slug>.tsx` and list visible strings: eyebrows, headings, subheads, CTAs, nav links, feature items, pricing tiers, quotes, FAQs, form labels, and `alt` text.
   - Pick one cohesive fictional domain for the entire component (e.g. a climate analytics platform, architecture studio, developer CLI, or boutique roastery).
2. **Rewrite with Restraint**
   - **Headlines:** 3–8 crisp words, outcome-focused, no buzzword padding.
   - **Supporting copy:** 1–2 direct sentences matching the visual container width.
   - **Buttons/CTAs:** 2–3 clear action words (e.g. `Start free trial`, `View case study`).
   - **Metrics & Pricing:** Plausible, internally consistent numbers formatted with tabular clarity.
   - **Testimonials/Teams:** Believable fictional people and roles with concrete, varied remarks.
3. **Sync Defaults & Metadata**
   - Update prop default values in TSX so the standalone component renders compelling copy with zero props passed.
   - Update `props[].defaultValue` and `description` in `src/registry/metadata/<slug>.json` if defaults changed.
4. **Verify**
   - Run `bun run registry:validate` to confirm clean-room checks and placeholder checks pass.
