---
name: tenon-asset-matcher
description: Match component image and avatar slots to verified local assets under public/media/, eliminating external hotlinks and ensuring every referenced /media/ path exists on disk.
---

# Tenon Asset Matcher

Ensure every visual slot in a Tenon UI component resolves to a local, licensed asset under `public/media/` with matching aspect ratio, subject matter, and descriptive alt text.

## Allowed Local Directories
All component media paths must start with `/media/` and live inside one of:
- `/media/heroes/` — wide landing headers and editorial hero visuals
- `/media/features/` — product UI frames, diagrams, and capability cards
- `/media/portfolios/` — case study stills, gallery items, and mockups
- `/media/avatars/` — portraits for team cards and testimonials
- `/media/articles/` — blog covers and editorial thumbnails
- `/media/logos/` — monochrome partner marks and wordmarks

## Workflow
1. **Scan the Component**
   - Find every `<img src="...">`, `backgroundImage`, object `image`/`avatar`/`src` field, and `meta.assets` entry.
   - Flag any `http://` or `https://` image URL (external hotlinks are forbidden by `validate-registry.ts`).
   - Flag any `/media/` path that does not exist under `public/media/`.
2. **Match by Slot & Framing**
   - Match orientation to container aspect ratio (`aspect-[16/9]` / `aspect-[4/3]` for landscape slots, `aspect-square` / `aspect-[3/4]` for portraits).
   - Pick distinct assets across sibling cards inside the same component so grids and carousels do not look duplicated.
   - Match visual tone (dark studio scenes for dark sections, bright airy scenes for light sections).
3. **Update Source & Metadata Together**
   - Replace each `src` or image URL in `src/registry/components/<slug>.tsx` with the chosen `/media/<folder>/<file>` path.
   - Write concrete, domain-appropriate `alt` text (never empty on informational photos, never placeholder strings).
   - Sync the deduplicated list of used `/media/` paths into `assets` inside `src/registry/metadata/<slug>.json`.
4. **Verify**
   - Run `bun run registry:validate` and confirm zero missing-media or external-hotlink errors.
