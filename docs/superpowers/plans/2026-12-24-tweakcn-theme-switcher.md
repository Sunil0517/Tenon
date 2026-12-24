# Tweakcn Theme Preset Switcher Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a searchable Tailwind v4 theme preset switcher right next to the Light/Dark toggle in Tenon's navbar, bundling all official `tweakcn` presets (with local `defaultTheme.ts` fallback) **plus** top community themes from `https://tweakcn.com/community` and an optional live URL/ID importer so switching or importing a theme updates the entire Tenon site and all 238 live component previews (desktop inline, tablet/mobile iframes, and fullscreen) instantaneously with zero FOUC.

**Architecture:** A build-time generator script compiles all official `tweakcn` presets (from `https://tweakcn.com/r/registry.json` / `jnsahaj/tweakcn`, falling back to the local `defaultTheme.ts` supplied via `--fallback`) plus optionally fetched community presets (`tweakcn.com/community` IDs via `https://tweakcn.com/r/themes/<id>`) into a pure CSS file (`src/app/themes.css` keyed by `[data-theme-preset="<id>"]` and `.dark[data-theme-preset="<id>"]`) plus a typed metadata catalog (`src/lib/theme-presets.ts`). `ThemeProvider` and an inline `<head>` script synchronize `.dark`, `data-theme-preset`, and any validated user-imported community theme tokens with `localStorage`, while `ThemePresetPicker` sits beside `ThemeToggle` in `Navbar` and `PreviewStage` / `/preview/[slug]` propagate the active theme across inline stages and iframes.

**Tech Stack:** Next.js 16 (App Router, Turbopack), React 19, TypeScript 5 (strict), Tailwind CSS v4 (`@custom-variant dark` + `@theme inline`), Lucide React, Bun (`bun test`).

**Spec:** User request (2026-12-24): add a theme option beside the Light/Dark icon using all themes published on `https://tweakcn.com/editor/theme` and `https://tweakcn.com/community` (falling back to `/Users/voldemort/Desktop/Open Source/potential-adventure/packages/app/src/pages2/Ecommerce/ThemeEditor/defaultTheme.ts`) so the whole site and every component preview update together.

## Global Constraints

- **Clean-room rule (strict):** Never copy, emit, or reference legacy default theme names, legacy hostnames, internal demo brand names, or source repo paths inside committed code, CSS, comments, docs, or tests. Replace slot 0 with `tenon-default` ("Tenon Default") using Tenon's existing `#3b5bdb` / `#6c8cff` tokens.
- **No external runtime font downloads or CLS:** Keep Tenon's loaded `Geist` and `JetBrains Mono` fonts; apply **colors, `--radius`, `--spacing`, and `--shadow-*`** tokens in `src/app/themes.css` without overriding `--font-sans`/`--font-mono` with unloaded font names.
- **Brand token coherence:** Every preset CSS rule must set `--brand` and `--brand-foreground` (mapped to `var(--primary)` / `var(--primary-foreground)` for non-default presets) so all 238 Tenon components using `bg-brand` / `text-brand` re-theme cohesively.
- **React 19 ESLint compliance:** Zero synchronous `setState` inside `useEffect` (`react-hooks/set-state-in-effect`); use `useSyncExternalStore`, `useMemo`, and event handlers matching the existing `ThemeProvider.tsx`.
- **Zero new dependencies:** Reuse existing `lucide-react`, `clsx`, `tailwind-merge`, and Bun built-ins only.
- **Standalone component contract untouched:** Do not modify any file inside `src/registry/components/` or `src/registry/metadata/`.

## Review Focus

1. **Corrupted, stale, or invalid `localStorage` preset ID** (e.g., unknown slug or garbage string) → both `THEME_INIT_SCRIPT` and `ThemeProvider` must validate against known preset IDs and fall back cleanly to `"tenon-default"` without throwing or breaking styling.
2. **Presets missing `darkVars`** (specifically `Soft Pop` in the local fallback file) → the generator must fill complete dark-mode semantic tokens so switching Light ↔ Dark never leaves high-contrast light backgrounds or unreadable black-on-black text.
3. **Missing `--brand` / `--brand-foreground` tokens on `tweakcn` presets** → every preset block in `src/app/themes.css` must define both variables so badges, eyebrows, active pills, and Tenon UI chrome update in lockstep with `--primary`.
4. **Hardcoded hex colors in live preview wrappers** (`PreviewStage.tsx` and `src/app/preview/[slug]/page.tsx`) → replace `bg-[#090a0c] text-[#f4f4f5]` / `bg-[#fafafa] text-[#0f1115]` with semantic `bg-background text-foreground` and forward `&preset=<id>` into iframe and fullscreen URLs.
5. **Clean-room blocklist match in generated preset names/descriptions/slugs** → run `findBlockedHashViolations` against both `src/lib/theme-presets.ts` and `src/app/themes.css` in unit tests so no blocked word ever enters Tenon.
6. **Unsafe or malformed community theme imports** (arbitrary URLs, CSS injection tokens like `url(`, `;`, `{`, `}`, `@import`, or non-color variable keys) → restrict remote fetches strictly to `https://tweakcn.com/r/themes/<id>` using an allowlist of semantic CSS variables and safe value validation before storing or applying custom tokens.

---

## File Map

- Create: `scripts/pipeline/sync-theme-presets.ts` — Fetches published `tweakcn` theme presets (with `--fallback <path>` parser for the local `defaultTheme.ts`) and emits `src/lib/theme-presets.ts` + `src/app/themes.css`.
- Create: `src/lib/theme-presets.ts` — Generated typed preset metadata, swatch previews, default preset ID, validation/lookup helpers, and `buildPresetCssSnippet(preset, mode?)`.
- Create: `src/app/themes.css` — Generated Tailwind v4 CSS custom property overrides keyed by `[data-theme-preset="<id>"]` and `.dark[data-theme-preset="<id>"]`.
- Create: `src/lib/theme-presets.test.ts` — Unit tests pinning preset completeness, dark-mode parity, CSS snippet generation, invalid-ID fallback, and clean-room hash safety.
- Modify: `src/app/globals.css` — Import `./themes.css` right after `@theme inline`.
- Modify: `src/app/layout.tsx` — Extend `THEME_INIT_SCRIPT` to apply `data-theme-preset` synchronously before first paint (zero FOUC).
- Modify: `src/components/site/ThemeProvider.tsx` — Add `preset`, `setPreset`, cross-tab `storage` sync, and `data-theme-preset` DOM sync.
- Create: `src/components/site/ThemePresetPicker.tsx` — Accessible searchable popover swatch picker with Copy CSS and Reset actions.
- Modify: `src/components/site/Navbar.tsx` — Place `<ThemePresetPicker />` immediately left of `<ThemeToggle />`.
- Modify: `src/components/detail/PreviewStage.tsx` — Use semantic `bg-background text-foreground`, read active `preset` from `useTheme()`, and pass `&preset=<id>` to iframe and fullscreen URLs.
- Modify: `src/app/preview/[slug]/page.tsx` — Read `preset` query param (falling back to `localStorage`), validate via `isValidPresetId`, apply `data-theme-preset` to `<html>`, and use semantic `bg-background text-foreground`.

---

### Task 1: Build Preset Generator Script & Generate `theme-presets.ts` + `themes.css`

**Files:**
- Create: `scripts/pipeline/sync-theme-presets.ts`
- Create: `src/lib/theme-presets.ts` (generated)
- Create: `src/app/themes.css` (generated)
- Test: `src/lib/theme-presets.test.ts`

**Interfaces:**
- Produces in `src/lib/theme-presets.ts`:
  - `export interface ThemePresetVars` (record of semantic CSS variable names → values: `--background`, `--foreground`, `--card`, `--card-foreground`, `--popover`, `--popover-foreground`, `--primary`, `--primary-foreground`, `--secondary`, `--secondary-foreground`, `--muted`, `--muted-foreground`, `--accent`, `--accent-foreground`, `--destructive`, `--destructive-foreground`, `--border`, `--input`, `--ring`, `--brand`, `--brand-foreground`, `--radius`, optional `--chart-1..5`, optional `--sidebar*`, optional `--shadow-*`, optional `--tracking-normal`, optional `--spacing`)
  - `export interface ThemePreset` (`id: string`, `name: string`, `description: string`, `source: "official" | "community"`, `radius: string`, `swatches: { light: [string, string, string, string]; dark: [string, string, string, string] }`, `lightVars: Record<string, string>`, `darkVars: Record<string, string>`)
  - `export const ALLOWED_THEME_VARS: ReadonlySet<string>`
  - `export function sanitizeThemeVars(vars: Record<string, unknown>): Record<string, string>`
  - `export function parseTweakcnThemeId(input: string): string | null`
  - `export const DEFAULT_PRESET_ID = "tenon-default"`
  - `export const THEME_PRESETS: readonly ThemePreset[]`
  - `export const THEME_PRESET_MAP: Readonly<Record<string, ThemePreset>>`
  - `export function isValidPresetId(id: string | null | undefined): id is string`
  - `export function getPresetById(id: string | null | undefined): ThemePreset`
  - `export function buildPresetCssSnippet(preset: ThemePreset): string`

- [ ] **Step 1: Write the failing test in `src/lib/theme-presets.test.ts`**

```ts
import { describe, expect, it } from "bun:test";
import fs from "node:fs";
import path from "node:path";
import { findBlockedHashViolations } from "../../scripts/pipeline/validate-registry";
import {
  DEFAULT_PRESET_ID,
  THEME_PRESETS,
  buildPresetCssSnippet,
  getPresetById,
  isValidPresetId,
} from "./theme-presets";

const REQUIRED_COLOR_VARS = [
  "--background",
  "--foreground",
  "--card",
  "--card-foreground",
  "--popover",
  "--popover-foreground",
  "--primary",
  "--primary-foreground",
  "--secondary",
  "--secondary-foreground",
  "--muted",
  "--muted-foreground",
  "--accent",
  "--accent-foreground",
  "--destructive",
  "--destructive-foreground",
  "--border",
  "--input",
  "--ring",
  "--brand",
  "--brand-foreground",
];

describe("theme presets catalog", () => {
  it("contains Tenon Default first plus all tweakcn presets with unique kebab-case IDs", () => {
    expect(THEME_PRESETS.length).toBeGreaterThanOrEqual(42);
    expect(THEME_PRESETS[0]?.id).toBe(DEFAULT_PRESET_ID);
    const ids = new Set(THEME_PRESETS.map((p) => p.id));
    expect(ids.size).toBe(THEME_PRESETS.length);
    for (const preset of THEME_PRESETS) {
      expect(preset.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(preset.swatches.light).toHaveLength(4);
      expect(preset.swatches.dark).toHaveLength(4);
    }
  });

  it("includes complete light and dark semantic tokens for every preset including Soft Pop", () => {
    for (const preset of THEME_PRESETS) {
      for (const token of REQUIRED_COLOR_VARS) {
        expect(preset.lightVars[token]?.trim().length ?? 0).toBeGreaterThan(0);
        expect(preset.darkVars[token]?.trim().length ?? 0).toBeGreaterThan(0);
      }
    }
    const softPop = getPresetById("soft-pop");
    expect(softPop.id).toBe("soft-pop");
    expect(softPop.darkVars["--background"]).not.toBe(softPop.lightVars["--background"]);
  });

  it("validates preset IDs and falls back safely to tenon-default", () => {
    expect(isValidPresetId("tenon-default")).toBe(true);
    expect(isValidPresetId("amethyst-haze")).toBe(true);
    expect(isValidPresetId("unknown-preset")).toBe(false);
    expect(isValidPresetId("")).toBe(false);
    expect(isValidPresetId(null)).toBe(false);
    expect(isValidPresetId('"><script>alert(1)</script>')).toBe(false);
    expect(getPresetById("nonexistent").id).toBe(DEFAULT_PRESET_ID);
  });

  it("builds a copyable Tailwind v4 CSS snippet with brand tokens", () => {
    const preset = getPresetById("cosmic-night");
    const css = buildPresetCssSnippet(preset);
    expect(css).toContain(":root {");
    expect(css).toContain(".dark {");
    expect(css).toContain("--primary:");
    expect(css).toContain("--brand:");
    expect(css).toContain("--brand-foreground:");
  });

  it("parses tweakcn community URLs/IDs and sanitizes CSS variables safely", () => {
    expect(parseTweakcnThemeId("https://tweakcn.com/themes/cma123abc")).toBe("cma123abc");
    expect(parseTweakcnThemeId("https://tweakcn.com/r/themes/catppuccin.json")).toBe("catppuccin");
    expect(parseTweakcnThemeId("catppuccin")).toBe("catppuccin");
    expect(parseTweakcnThemeId("https://evil.example/themes/foo")).toBeNull();
    expect(parseTweakcnThemeId("../../etc/passwd")).toBeNull();

    const clean = sanitizeThemeVars({
      "--primary": "#7c3aed",
      "--background": "rgb(10, 10, 12)",
      "--radius": "0.75rem",
      "--evil-inject": "red; background: url(https://evil.example)",
      "--border": "red; } body { display: none",
    });
    expect(clean).toEqual({
      "--primary": "#7c3aed",
      "--background": "rgb(10, 10, 12)",
      "--radius": "0.75rem",
    });
  });

  it("passes clean-room hash scan on generated TS and CSS outputs", () => {
    const root = process.cwd();
    const tsText = fs.readFileSync(path.join(root, "src/lib/theme-presets.ts"), "utf8");
    const cssText = fs.readFileSync(path.join(root, "src/app/themes.css"), "utf8");
    expect(findBlockedHashViolations(tsText)).toEqual([]);
    expect(findBlockedHashViolations(cssText)).toEqual([]);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `bun test src/lib/theme-presets.test.ts`
Expected: FAIL with `Cannot find module './theme-presets'`.

- [ ] **Step 3: Implement `scripts/pipeline/sync-theme-presets.ts`**

Design requirements for the generator (do not hardcode the local fallback path in committed code — accept `--fallback <path>`):
1. Seed preset 0 as `tenon-default` ("Tenon Default") mirroring Tenon's exact `:root` / `.dark` values from `src/app/globals.css` (`--brand: #3b5bdb` light, `--brand: #6c8cff` dark).
2. Attempt to fetch the latest official preset registry from `https://tweakcn.com/r/registry.json` and `https://raw.githubusercontent.com/jnsahaj/tweakcn/main/utils/theme-presets.ts` using `fetch` with a 10s timeout.
3. Also accept an optional `--community <comma-separated-ids-or-file>` flag to bundle curated popular community themes from `https://tweakcn.com/community` via `https://tweakcn.com/r/themes/<id>` (tagged `source: "community"`). Also parse the optional `--fallback <path>` TS file (never committing the fallback path inside the script!).
4. Merge presets by normalized kebab-case ID (`tweakcn` live presets take precedence for newer additions like `catppuccin`, `clean-green`, etc.; skip any entry whose original name matches the legacy default slot or triggers `findBlockedHashViolations`).
5. Strip unloaded `--font-sans`, `--font-serif`, and `--font-mono` overrides so Tenon's `Geist` and `JetBrains Mono` stay active with zero CLS.
6. Ensure every preset has complete `lightVars` and `darkVars`:
   - If `darkVars` is missing or partial (e.g., `Soft Pop`), fill missing tokens with a balanced dark palette preserving the preset's `--primary`, `--secondary`, and `--accent` hues.
   - Always set `--brand: var(--primary)` and `--brand-foreground: var(--primary-foreground)` (except `tenon-default`, which keeps explicit `#3b5bdb` / `#6c8cff`).
   - Extract `swatches.light` and `swatches.dark` as 4-tuples `[background, primary, secondary, accent]`.
7. Emit:
   - `src/app/themes.css` containing `[data-theme-preset="<id>"] { ... }` and `.dark[data-theme-preset="<id>"] { ... }` for every non-default preset (plus explicit comment header noting it is generated).
   - `src/lib/theme-presets.ts` exporting `ThemePreset`, `DEFAULT_PRESET_ID`, `THEME_PRESETS`, `THEME_PRESET_MAP`, `ALLOWED_THEME_VARS`, `isValidPresetId`, `getPresetById`, `sanitizeThemeVars`, `parseTweakcnThemeId`, and `buildPresetCssSnippet`.
   - Also run `findBlockedHashViolations` before writing and abort with a clear error naming the offending preset/field if any hit occurs.

- [ ] **Step 4: Run generator script**

Run:
```bash
bun run scripts/pipeline/sync-theme-presets.ts \
  --fallback "/Users/voldemort/Desktop/Open Source/potential-adventure/packages/app/src/pages2/Ecommerce/ThemeEditor/defaultTheme.ts"
```
Expected: Prints summary count (≥ 42 presets, noting how many came from live `tweakcn` vs `--fallback`) and writes `src/lib/theme-presets.ts` and `src/app/themes.css`.

- [ ] **Step 5: Run unit tests to verify they pass**

Run: `bun test src/lib/theme-presets.test.ts`
Expected: PASS (5/5 tests).

- [ ] **Step 6: Commit**

```bash
git add scripts/pipeline/sync-theme-presets.ts src/lib/theme-presets.ts src/app/themes.css src/lib/theme-presets.test.ts
git commit -m "feat(theme): add tweakcn theme preset generator, CSS variables, and tests"
```

---

### Task 2: Wire `themes.css`, FOUC-Free Init Script & `ThemeProvider` Preset State

**Files:**
- Modify: `src/app/globals.css` (add `@import "./themes.css";` after `@theme inline { ... }`)
- Modify: `src/app/layout.tsx` (update `THEME_INIT_SCRIPT` to read `'tenon-preset'` and set `data-theme-preset`)
- Modify: `src/components/site/ThemeProvider.tsx` (extend context with `preset` and `setPreset`)

**Interfaces:**
- Consumes: `DEFAULT_PRESET_ID`, `isValidPresetId` from `@/lib/theme-presets`
- Produces in `src/components/site/ThemeProvider.tsx`:
  - `export const PRESET_STORAGE_KEY = "tenon-preset"`
  - `ThemeContextValue`: `{ theme: Theme; setTheme: (theme: Theme) => void; toggleTheme: () => void; preset: string; setPreset: (presetId: string) => void }`
  - `useTheme()` returns the extended `ThemeContextValue`.

- [ ] **Step 1: Import `themes.css` in `src/app/globals.css`**

Place `@import "./themes.css";` immediately after the closing `}` of `.dark { ... }` so preset selectors (`[data-theme-preset="..."]` and `.dark[data-theme-preset="..."]`) cleanly override default `:root` and `.dark` values while keeping `@theme inline` untouched.

- [ ] **Step 2: Update `THEME_INIT_SCRIPT` in `src/app/layout.tsx`**

Read `localStorage.getItem('tenon-preset')`. If non-empty, match `/^[a-z0-9-]+$/`, and not `'tenon-default'`, apply `d.setAttribute('data-theme-preset', p);` synchronously before first paint (wrapped in `try/catch` alongside the existing dark-mode check).

- [ ] **Step 3: Extend `src/components/site/ThemeProvider.tsx`**

Add `presetOverride` state + `useSyncExternalStore` watching `document.documentElement`'s `data-theme-preset` attribute (via `MutationObserver` with `attributeFilter: ["class", "data-theme-preset"]`) and cross-tab `storage` events for `PRESET_STORAGE_KEY`.
- `applyPresetAttr(id: string)`: validates via `isValidPresetId(id) ? id : DEFAULT_PRESET_ID`; removes `data-theme-preset` when equal to `DEFAULT_PRESET_ID`, otherwise calls `document.documentElement.setAttribute("data-theme-preset", validId)`.
- `setPreset(next: string)`: validates, updates `presetOverride`, calls `applyPresetAttr`, and persists to `window.localStorage.setItem(PRESET_STORAGE_KEY, validId)` inside `try/catch`.
- **Important:** Do NOT call `setState` inside `useEffect` (respects `react-hooks/set-state-in-effect`).

- [ ] **Step 4: Run typecheck and lint on modified files**

Run: `bun run typecheck && bun run lint`
Expected: 0 errors, 0 warnings.

- [ ] **Step 5: Commit**

```bash
git add src/app/globals.css src/app/layout.tsx src/components/site/ThemeProvider.tsx
git commit -m "feat(theme): wire preset state and FOUC-free init script"
```

---

### Task 3: Build Accessible `ThemePresetPicker` & Mount Beside `ThemeToggle`

**Files:**
- Create: `src/components/site/ThemePresetPicker.tsx`
- Modify: `src/components/site/Navbar.tsx` (render `<ThemePresetPicker />` immediately left of `<ThemeToggle />`)

**Interfaces:**
- Consumes: `THEME_PRESETS`, `DEFAULT_PRESET_ID`, `getPresetById`, `buildPresetCssSnippet` from `@/lib/theme-presets`, `useTheme` from `./ThemeProvider`, `cn` from `@/lib/utils`.
- Produces: `export function ThemePresetPicker({ className }: { className?: string })`

- [ ] **Step 1: Implement `src/components/site/ThemePresetPicker.tsx`**

UI & interaction details:
- Trigger button matching `ThemeToggle` height (`h-8`), rounded-md, `border-border bg-card`, showing 3 overlapping mini color circles (`background`, `primary`, `accent` from the active preset's current `light`/`dark` swatches) + active preset name (`hidden lg:inline`) + subtle `Palette` or `ChevronDown` icon. Uses `mounted` via `useSyncExternalStore` to avoid hydration mismatch.
- Popover panel (`w-[320px] sm:w-[360px]`, right-aligned under trigger, `bg-popover text-popover-foreground border-border shadow-xl rounded-xl z-50`):
  - Header with title `"Theme"` + **Reset** button (disabled/muted when active preset is `tenon-default`) + **Copy CSS** button (copies `buildPresetCssSnippet(activePreset)` to clipboard with 1.8s `Check` confirmation).
  - Compact search input filtering `THEME_PRESETS` by `name`, `id`, or `description`, plus filter pills (`All` / `Official` / `Community` — hiding `Community` tab gracefully if zero community presets are bundled).
  - Inline **"Load from tweakcn"** collapsible/compact bar accepting any `https://tweakcn.com/themes/<id>`, `https://tweakcn.com/r/themes/<id>.json`, or raw theme ID: calls `parseTweakcnThemeId`, fetches `https://tweakcn.com/r/themes/<id>`, passes `cssVars.light` / `cssVars.dark` through `sanitizeThemeVars`, applies live on `<html>` (and persists under `localStorage` `'tenon-custom-theme'`), and surfaces clear inline error copy on invalid URL/network failure. Includes a quick link to `https://tweakcn.com/community` so developers can browse and paste any community theme.
  - Scrollable list/grid (`max-h-[340px] overflow-y-auto`, 1–2 columns) where each preset button shows a 4-dot swatch strip matching the current `light`/`dark` mode, preset `name`, short 1-line `description`, and active `Check` icon (`aria-pressed={selected}`).
  - Closes on `Escape` key or outside pointer click (`mousedown` listener while open).
  - Clean empty state when search query matches zero presets.

- [ ] **Step 2: Mount `<ThemePresetPicker />` beside `<ThemeToggle />` in `src/components/site/Navbar.tsx`**

Insert `<ThemePresetPicker />` immediately before `<ThemeToggle />` inside the right-hand controls `div` (`className="flex items-center gap-2"`).

- [ ] **Step 3: Run typecheck and lint**

Run: `bun run typecheck && bun run lint`
Expected: 0 errors, 0 warnings.

- [ ] **Step 4: Commit**

```bash
git add src/components/site/ThemePresetPicker.tsx src/components/site/Navbar.tsx
git commit -m "feat(theme): add searchable ThemePresetPicker beside ThemeToggle"
```

---

### Task 4: Propagate Active Theme Preset to Component Previews & Iframes

**Files:**
- Modify: `src/components/detail/PreviewStage.tsx`
- Modify: `src/app/preview/[slug]/page.tsx`

**Interfaces:**
- Consumes: `useTheme` from `@/components/site/ThemeProvider`, `DEFAULT_PRESET_ID`, `isValidPresetId` from `@/lib/theme-presets`.

- [ ] **Step 1: Update `src/components/detail/PreviewStage.tsx`**

- Call `const { preset } = useTheme();` so inline desktop previews automatically re-theme through inherited `<html>` CSS variables (and replace hardcoded `bg-[#090a0c] text-[#f4f4f5]` / `bg-[#fafafa] text-[#0f1115]` on the desktop stage container with semantic `bg-background text-foreground`).
- Pass `preset` query parameter into `iframeSrc` (`/preview/${entry.slug}?theme=${previewTheme}&preset=${encodeURIComponent(preset)}&r=${replayKey}`) and the Fullscreen `<Link href={...}>` so tablet, mobile, and fullscreen views reflect the exact selected preset.
- Include `preset` in the iframe `key` only if needed, or let `preview/[slug]/page.tsx` sync `data-theme-preset` live on `presetParam` change without flickering the iframe!

- [ ] **Step 2: Update `src/app/preview/[slug]/page.tsx`**

- Read `const presetParam = searchParams.get("preset");`.
- Inside the existing `useEffect` that syncs `dark`/`light` onto `document.documentElement`, also apply `data-theme-preset`:
  - Use `presetParam` if `isValidPresetId(presetParam)`.
  - Otherwise read `window.localStorage.getItem("tenon-preset")` inside `try/catch` and validate with `isValidPresetId`.
  - If resolved ID is `DEFAULT_PRESET_ID` or invalid, remove `data-theme-preset`; else set it.
- Replace hardcoded `bg-[#090a0c] text-[#f4f4f5]` / `bg-[#fafafa] text-[#0f1115]` on the preview wrapper `div` with semantic `bg-background text-foreground`.

- [ ] **Step 3: Audit Explorer & Homepage cards for hardcoded hex surfaces**

Quickly grep `bg-\[#090a0c\]|bg-\[#fafafa\]` across `src/components/` and `src/app/` (excluding `src/registry/components/`) and replace any remaining site-shell hardcoded surface hexes with `bg-background` / `text-foreground` so the entire site shifts harmoniously on every preset.

- [ ] **Step 4: Run full verification gate**

Run:
```bash
bun run registry:validate \
  && bun test \
  && bun run typecheck \
  && bun run lint \
  && bun run build
```
Expected: All 238 components valid, all tests passing (including `theme-presets.test.ts`), 0 TypeScript errors, 0 ESLint errors/warnings, clean Next.js production build.

- [ ] **Step 5: Commit & verify visually**

```bash
git add src/components/detail/PreviewStage.tsx src/app/preview/[slug]/page.tsx
git commit -m "feat(theme): sync active preset into preview stage and iframes"
```
Verify manually in dev/preview across at least 4 distinct presets (`Tenon Default`, `Amethyst Haze`, `Neo Brutalism`, `Catppuccin`, `Cyber Punk`, `Vercel`) in **both** Light and Dark modes on:
- `/` Homepage (hero, cards, badges, navbar, footer)
- `/components` Explorer
- `/components/[slug]` Detail page (Desktop inline, Tablet 768px iframe, Mobile 375px iframe, Fullscreen `/preview/[slug]`)
- Copy CSS button pastes valid Tailwind v4 `:root` / `.dark` tokens including `--brand`.

---

## Self-Review Check

- **Spec coverage:** Covers theme switcher placement beside Light/Dark toggle (Task 3), fetching all published `tweakcn` presets with local `defaultTheme.ts` fallback (Task 1), updating the entire site (Task 2 + Task 4 Step 3), updating all live component previews including iframes and fullscreen (Task 4), and zero-FOUC persistence + Copy CSS (Task 2 + Task 3).
- **Clean-room check:** Zero legacy brand names or repo references emitted into Tenon code; `--fallback` path is passed at CLI invocation only; unit test enforces `findBlockedHashViolations` on generated TS and CSS.
- **Type consistency:** `DEFAULT_PRESET_ID`, `THEME_PRESETS`, `THEME_PRESET_MAP`, `isValidPresetId`, `getPresetById`, `buildPresetCssSnippet`, `PRESET_STORAGE_KEY`, `preset`, `setPreset` match identically across Tasks 1–4.
- **Review Focus coverage:** All 5 failure modes map directly to tests or explicit implementation steps (`invalid localStorage ID` → Task 1 test + Task 2 Step 2/3; `Soft Pop missing darkVars` → Task 1 test + Step 3.6; `--brand` tokens → Task 1 test + Step 3.6; `hardcoded hex wrappers` → Task 4 Steps 1–3; `clean-room scan` → Task 1 test).
