# Tenon UI npm CLI & Shadcn-Compatible Registry Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a zero-dependency npm CLI package (`tenon-ui` in `packages/cli/`) **and** upgrade Tenon's existing `public/r/*.json` output to full shadcn CLI compatibility, so developers can install any of the 238 editable TSX components (plus local `/media/` assets, peer dependencies, Tailwind v4 tokens, and AI prompts) in one command.

**Architecture:** `scripts/pipeline/compile-registry.ts` is upgraded (backwards-compatibly) to emit shadcn-valid `registry:block` payloads inside `public/r/<slug>.json`, a compact index `public/r/registry.json`, and `public/r/theme.json`. The new `packages/cli` workspace package compiles pure TypeScript with `tsc` into a tiny ESM Node 18+ binary (`bin: { "tenon-ui": "./dist/index.js" }`) with zero runtime dependencies, fetching from `${TENON_REGISTRY_URL || "https://tenon-rho.vercel.app"}/r/`. `src/components/detail/InstallGuide.tsx` surfaces copyable `npx tenon-ui`, `pnpm dlx`, `bunx`, `shadcn`, and `prompt` commands driven strictly by `SITE_URL`.

**Tech Stack:** TypeScript 5 (strict, ESM), Node 18+ built-ins (`fetch`, `node:fs`, `node:path`, `node:child_process`), Bun (`bun test`), Next.js 16 (`InstallGuide.tsx`), GitHub Actions (tag-based npm publish with `--provenance`).

**Spec:** User request (2026-12-24): create a perfect plan for publishing an npm package (`tenon-ui`) complementing Tenon UI's copy-paste and AI Prompt workflow.

## Global Constraints

- **CLI-first, NOT runtime bundle:** Keep all 238 components as editable standalone TSX copied into the user's repository (never publish a monolithic runtime React bundle).
- **Zero runtime dependencies in `packages/cli`:** Use only Node 18+ built-ins so `npx tenon-ui` runs fast and clean with zero dependency bloat.
- **Single site URL convention:** `InstallGuide.tsx` MUST derive registry URLs strictly from `SITE_URL` (`NEXT_PUBLIC_SITE_URL`); the CLI defaults to `https://tenon-rho.vercel.app` and honors `TENON_REGISTRY_URL` override for future custom domains.
- **Backwards-compatible `public/r/<slug>.json`:** Keep every existing `CompiledRegistryPayload` field intact while adding `$schema`, `name`, `type`, and `files`.
- **Standalone component contract untouched:** Do not edit `src/registry/components/*` or `src/registry/metadata/*`.
- **Security & clean-room:** Reject path traversal (`..`, absolute paths, non-kebab slugs, non-`/media/` asset paths) and keep zero legacy references anywhere in CLI code, README, or tests.
- **Name check before publish:** Verify npm availability for `tenon-ui` (fallback: `@sunil0517/tenon-ui`) before running `npm publish`.

## Review Focus

1. **Path traversal via malicious slug or asset path** (e.g., `../../etc/passwd` or `/media/../../package.json`) → CLI validation must reject non-kebab slugs and assert every resolved destination stays strictly inside target component directory or `public/media/`.
2. **Existing user files accidentally overwritten** → `add` must skip or prompt cleanly unless `--overwrite` is passed, and never overwrite existing files inside `public/media/` that already exist.
3. **Package manager & project layout differences** (`bun.lock`/`bun.lockb`, `pnpm-lock.yaml`, `yarn.lock`, `package-lock.json`; `src/` vs root `components/`) → auto-detect both accurately and respect `--dir` / `tenon.json` overrides.
4. **Offline / HTTP error / malformed registry JSON** → surface clear actionable error messages (including HTTP status and URL) and non-zero exit code without leaving half-written files behind.
5. **Shadcn CLI compatibility & ESLint isolation** → `public/r/<slug>.json` must match shadcn's `registry-item.json` schema (`$schema`, `name`, `type: "registry:block"`, `dependencies`, `files[].content`), and `tsconfig.json` / `eslint.config.mjs` at repo root must ignore `packages/cli/dist`.

---

## File Map

- Modify: `src/registry/types.ts` — Add optional/required shadcn registry schema types (`ShadcnRegistryFile`, extend `CompiledRegistryPayload` with `$schema`, `name`, `type`, `files`).
- Modify: `scripts/pipeline/compile-registry.ts` — Emit shadcn-compatible `public/r/<slug>.json`, catalog index `public/r/registry.json`, and `public/r/theme.json`.
- Modify: `scripts/pipeline/pipeline.test.ts` — Assert `$schema`, `name`, `type`, `files`, `registry.json`, and `theme.json` output.
- Modify: `src/components/detail/InstallGuide.tsx` — Add CLI quick-install card (`npx`, `pnpm`, `bun`, `shadcn`, and `npx tenon-ui prompt <slug>`) using `SITE_URL`.
- Create: `packages/cli/package.json` — Standalone publishable npm manifest (`"name": "tenon-ui"`, `"type": "module"`, `"bin": { "tenon-ui": "./dist/index.js" }`, `"files": ["dist", "README.md", "LICENSE"]`, zero runtime dependencies).
- Create: `packages/cli/tsconfig.json` — Strict NodeNext ESM compilation into `dist/`.
- Create: `packages/cli/src/helpers.ts` — Pure helpers: `isValidSlug`, `resolveSafePath`, `detectPackageManager`, `detectComponentsDir`, `formatPromptMarkdown`, `getInstallCommand`.
- Create: `packages/cli/src/index.ts` — CLI router (`init`, `add`, `list`, `search`, `prompt`, `--help`, `--version`).
- Create: `packages/cli/src/cli.test.ts` — Unit tests covering all helpers, path-traversal defenses, command argument parsing, and end-to-end `add` against a temporary local fixture server.
- Create: `packages/cli/README.md` — Clear npmjs.com documentation (commands, flags, shadcn compatibility, `TENON_REGISTRY_URL`, link to `tenon-rho.vercel.app` & GitHub).
- Create: `packages/cli/LICENSE` — MIT license copy for the published tarball.
- Modify: `eslint.config.mjs` & `tsconfig.json` — Exclude `packages/cli/dist` (and `packages/cli` from Next.js root `tsc` if needed, keeping root `typecheck` focused and adding `"cli:build"` / `"cli:test"` scripts in root `package.json`).
- Create: `.github/workflows/publish-cli.yml` — Automated npm publish on `cli-v*` tags using `NPM_TOKEN` and `--provenance`.

---

### Task 1: Upgrade Registry Compiler to Full Shadcn Compatibility + `registry.json` & `theme.json`

**Files:**
- Modify: `src/registry/types.ts`
- Modify: `scripts/pipeline/compile-registry.ts`
- Modify: `scripts/pipeline/pipeline.test.ts`

**Interfaces:**
- Produces inside `src/registry/types.ts`:
  - `export interface ShadcnRegistryFile { path: string; target: string; type: "registry:component"; content: string }`
  - Extended `CompiledRegistryPayload` adding `$schema: string`, `name: string`, `type: "registry:block"`, `files: ShadcnRegistryFile[]` (keeping all existing fields untouched).
- Produces on disk via `compileRegistry(repoRoot)`:
  - `public/r/<slug>.json` (full shadcn-compatible item + Tenon metadata)
  - `public/r/registry.json` (`{ $schema: "https://ui.shadcn.com/schema/registry.json", name: "tenon-ui", homepage: string, items: Array<{ name, slug, title, description, type, category, family, tags, motionLevel, dependencies, supportsDarkMode, assets }> }`)
  - `public/r/theme.json` (`registry:style` payload containing Tenon's default Tailwind v4 semantic CSS tokens for `init` / `shadcn add`)

- [ ] **Step 1: Add failing test assertions in `scripts/pipeline/pipeline.test.ts`**
  - Verify compiled `<slug>.json` includes `$schema`, `name === slug`, `type === "registry:block"`, and `files[0].content` matching the `.tsx` file.
  - Verify `public/r/registry.json` lists compiled items with sorted order and zero stale entries.
  - Verify `public/r/theme.json` contains `type === "registry:style"` and semantic CSS variables (`--background`, `--brand`, `--primary`).
- [ ] **Step 2: Run test to verify failure**
  - Run: `bun test scripts/pipeline/pipeline.test.ts`
  - Expected: FAIL (new fields/files missing).
- [ ] **Step 3: Update `src/registry/types.ts` and `scripts/pipeline/compile-registry.ts`**
  - Add `ShadcnRegistryFile` and extend `CompiledRegistryPayload`.
  - Write `public/r/<slug>.json`, `public/r/registry.json`, and `public/r/theme.json` (protecting `registry.json` and `theme.json` from stale-file cleanup!).
- [ ] **Step 4: Compile & run tests**
  - Run: `bun run registry:compile && bun test scripts/pipeline/pipeline.test.ts`
  - Expected: PASS; `public/r/registry.json` lists all 238 components.
- [ ] **Step 5: Commit**
  - `git add src/registry/types.ts scripts/pipeline/compile-registry.ts scripts/pipeline/pipeline.test.ts public/r/ && git commit -m "feat(registry): emit shadcn-compatible block payloads, registry.json, and theme.json"`

---

### Task 2: Add CLI Quick-Install Card to `InstallGuide.tsx`

**Files:**
- Modify: `src/components/detail/InstallGuide.tsx` (or extract tiny `src/components/detail/CliCommandBar.tsx` client component for `npx` / `pnpm` / `bun` / `shadcn` tabs!)
- Create: `src/components/detail/CliCommandBar.tsx`

**Interfaces:**
- Consumes: `SITE_URL` from `@/lib/seo`, `CopyButton` from `./CopyButton`.
- Produces: `CliCommandBar({ slug }: { slug: string })` rendering tabs:
  - `npx` → `npx tenon-ui add <slug>`
  - `pnpm` → `pnpm dlx tenon-ui add <slug>`
  - `bun` → `bunx tenon-ui add <slug>`
  - `shadcn` → `npx shadcn@latest add ${SITE_URL}/r/<slug>.json`
  - Plus a secondary compact copy line: `npx tenon-ui prompt <slug>`

- [ ] **Step 1: Create `src/components/detail/CliCommandBar.tsx`** (`"use client"`, accessible tab buttons using `aria-pressed`, zero `useEffect` `setState`).
- [ ] **Step 2: Mount `<CliCommandBar slug={entry.slug} />` at the top of `src/components/detail/InstallGuide.tsx`** (renumbering manual steps clearly under "Or install manually").
- [ ] **Step 3: Run `bun run typecheck && bun run lint`**
  - Expected: 0 errors, 0 warnings.
- [ ] **Step 4: Commit**
  - `git add src/components/detail/CliCommandBar.tsx src/components/detail/InstallGuide.tsx && git commit -m "feat(ui): add CLI quick-install tabs to component install guide"`

---

### Task 3: Scaffold Zero-Dependency `packages/cli` (`tenon-ui`) & Pure Helpers (TDD)

**Files:**
- Create: `packages/cli/package.json`
- Create: `packages/cli/tsconfig.json`
- Create: `packages/cli/LICENSE`
- Create: `packages/cli/README.md`
- Create: `packages/cli/src/helpers.ts`
- Create: `packages/cli/src/cli.test.ts`
- Modify: `package.json` (add `"cli:build"`, `"cli:test"`), `eslint.config.mjs` (ignore `packages/cli/dist`), `tsconfig.json` (exclude `packages/cli`).

**Interfaces:**
- Produces in `packages/cli/src/helpers.ts`:
  - `export const DEFAULT_REGISTRY_URL = "https://tenon-rho.vercel.app"`
  - `export type PackageManager = "bun" | "pnpm" | "yarn" | "npm"`
  - `export function resolveRegistryUrl(envUrl?: string): string`
  - `export function isValidSlug(slug: string): boolean`
  - `export function resolveSafeTarget(baseDir: string, relativePath: string): string` (throws if resolved path escapes `baseDir`!)
  - `export function detectPackageManager(cwd: string): PackageManager`
  - `export function detectComponentsDir(cwd: string): string` (checks `tenon.json`, then `src/` layout, else `components/tenon`)
  - `export function getInstallCommand(pm: PackageManager, deps: string[]): { cmd: string; args: string[] }`
  - `export function formatPromptMarkdown(item: RegistryComponentPayload): string`

- [ ] **Step 1: Write failing unit tests in `packages/cli/src/cli.test.ts`**
  - `isValidSlug`: accepts `"hero-glass-cube"`, `"not-found-404"`; rejects `"../secret"`, `"/etc/passwd"`, `"Hero"`, `"a/b"`, `""`.
  - `resolveSafeTarget`: resolves `"hero.tsx"` inside baseDir; throws on `"../../escape.tsx"` and `"/absolute/path.tsx"`.
  - `detectPackageManager`: detects `bun.lock` / `bun.lockb` → `"bun"`, `pnpm-lock.yaml` → `"pnpm"`, `yarn.lock` → `"yarn"`, default → `"npm"`.
  - `getInstallCommand`: builds exact install command arrays per package manager.
  - `resolveRegistryUrl`: strips trailing slashes and falls back cleanly on invalid/empty env URL.
  - `formatPromptMarkdown`: outputs title, slug, dependencies, layout/motion/responsive specs, and customization hooks.
- [ ] **Step 2: Run test to verify failure**
  - Run: `bun test packages/cli/src/cli.test.ts`
  - Expected: FAIL (`helpers.ts` missing).
- [ ] **Step 3: Implement `packages/cli/package.json`, `tsconfig.json`, `LICENSE`, `README.md`, and `src/helpers.ts`**
  - `"bin": { "tenon-ui": "./dist/index.js" }`, `"files": ["dist", "README.md", "LICENSE"]`, `"dependencies": {}`, `"engines": { "node": ">=18" }`.
- [ ] **Step 4: Run tests to verify pass**
  - Run: `bun test packages/cli/src/cli.test.ts`
  - Expected: PASS (all helper assertions).
- [ ] **Step 5: Commit**
  - `git add packages/cli/ package.json eslint.config.mjs tsconfig.json && git commit -m "feat(cli): scaffold zero-dependency tenon-ui package and tested helpers"`

---

### Task 4: Implement CLI Commands (`init`, `add`, `list`, `search`, `prompt`)

**Files:**
- Create: `packages/cli/src/index.ts`
- Modify: `packages/cli/src/cli.test.ts` (add integration test serving fixture `/r/<slug>.json` over `Bun.serve` on ephemeral port to verify real `add` writes TSX, downloads `/media/` safely, respects `--overwrite`, and handles HTTP 404 cleanly!)

**Commands & flags:**
- `tenon-ui init [--dir <path>] [--skip-css]` — writes `tenon.json` (`{ "$schema": ..., "componentsDir": ..., "registryUrl": ... }`) and appends/prints Tenon Tailwind v4 semantic tokens from `/r/theme.json` without clobbering existing files.
- `tenon-ui add <slug...> [--dir <path>] [--overwrite] [--skip-install] [--skip-assets]` — validates every slug, fetches `/r/<slug>.json`, writes `<componentsDir>/<slug>.tsx` (skips if exists unless `--overwrite`), downloads missing `/media/...` files into `public/media/...` (checking safe paths!), detects package manager, installs peer deps unless `--skip-install`, and prints usage snippet.
- `tenon-ui list [category]` — fetches `/r/registry.json` and displays compact categorized listing.
- `tenon-ui search <query>` — filters `/r/registry.json` across slug, title, description, tags, category.
- `tenon-ui prompt <slug>` — fetches `/r/<slug>.json` and outputs `formatPromptMarkdown(item)` to stdout (pipe-friendly for `pbcopy`, Claude Code, Cursor).
- `tenon-ui --help` / `tenon-ui --version`

- [ ] **Step 1: Write `packages/cli/src/index.ts`** (starting with `#!/usr/bin/env node`, strict arg parsing, helpful ANSI-light output respecting `NO_COLOR`, clean exit codes `0`/`1`).
- [ ] **Step 2: Add integration test in `packages/cli/src/cli.test.ts`** spawning `add` against a local mock registry server into a temp directory (`fs.mkdtempSync`). Verify file created, asset downloaded, second run skips without `--overwrite`, and `--overwrite` replaces cleanly.
- [ ] **Step 3: Build & test CLI**
  - Run: `bun run cli:build && bun run cli:test`
  - Expected: `packages/cli/dist/index.js` emitted with executable permission/shebang and all tests passing.
- [ ] **Step 4: Verify tarball contents (dry-run, no publish yet!)**
  - Run: `cd packages/cli && npm pack --dry-run`
  - Expected: Only `dist/*`, `README.md`, `LICENSE`, `package.json` included (tiny tarball < 25 kB, zero junk!).
- [ ] **Step 5: Commit**
  - `git add packages/cli/src/ && git commit -m "feat(cli): implement init, add, list, search, and prompt commands"`

---

### Task 5: Automated Tag-Based npm Publish Workflow & End-to-End Verification

**Files:**
- Create: `.github/workflows/publish-cli.yml`

**Workflow contract:**
- Trigger on git tag push matching `cli-v*` (or manual `workflow_dispatch`).
- Checks out repo, sets up Node 22 + Bun, runs `bun run cli:build`, `bun run cli:test`, verifies `packages/cli/package.json` version matches tag (when tag-triggered), and runs `npm publish --provenance --access public` inside `packages/cli` using `${{ secrets.NPM_TOKEN }}`.

- [ ] **Step 1: Create `.github/workflows/publish-cli.yml`**.
- [ ] **Step 2: Run full repo verification gate**
  ```bash
  bun run registry:compile \
    && bun run registry:validate \
    && bun test \
    && bun run cli:build \
    && bun run typecheck \
    && bun run lint \
    && bun run build
  ```
- [ ] **Step 3: Commit & push**
  - Before first real publish: verify npm availability (`npm view tenon-ui`), run `npm login` locally (or add `NPM_TOKEN` to GitHub repo secrets), then tag `git tag cli-v0.1.0 && git push origin cli-v0.1.0`.

---

## Self-Review Check

- **Spec coverage:** Covers shadcn-compatible registry upgrade (Task 1), in-app CLI install tabs (Task 2), zero-dependency `tenon-ui` CLI package (`init`/`add`/`list`/`search`/`prompt`, Tasks 3–4), security/path-traversal tests (Task 3–4), and automated tag-based npm publishing with provenance (Task 5).
- **Review Focus coverage:** Path traversal (Task 3 `resolveSafeTarget` tests), overwrite guard (Task 4 integration test), package manager/layout detection (Task 3 tests), error handling (Task 4), shadcn schema + ESLint/TS isolation (Task 1 & Task 3).
- **Type consistency:** `ShadcnRegistryFile`, `CompiledRegistryPayload`, `DEFAULT_REGISTRY_URL`, `PackageManager`, `isValidSlug`, `resolveSafeTarget`, `detectPackageManager`, `detectComponentsDir`, `getInstallCommand`, `formatPromptMarkdown` match identically across Tasks 1–4.
