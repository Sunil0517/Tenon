import fs from "node:fs";
import path from "node:path";
import { findBlockedHashViolations } from "./validate-registry";

export interface RawSourceTheme {
  name: string;
  description?: string;
  source?: "official" | "community";
  vars?: Record<string, string>;
  darkVars?: Record<string, string>;
}

export interface NormalizedPreset {
  id: string;
  name: string;
  description: string;
  source: "official" | "community";
  radius: string;
  swatches: {
    light: [string, string, string, string];
    dark: [string, string, string, string];
  };
  lightVars: Record<string, string>;
  darkVars: Record<string, string>;
}

const DEFAULT_PRESET_ID = "tenon-default";

const TENON_DEFAULT_LIGHT: Record<string, string> = {
  "--radius": "0.625rem",
  "--background": "#fafafa",
  "--foreground": "#0f1115",
  "--card": "#ffffff",
  "--card-foreground": "#0f1115",
  "--popover": "#ffffff",
  "--popover-foreground": "#0f1115",
  "--primary": "#18181b",
  "--primary-foreground": "#fafafa",
  "--secondary": "#f4f4f5",
  "--secondary-foreground": "#18181b",
  "--muted": "#f4f4f5",
  "--muted-foreground": "#666c7a",
  "--accent": "#f0f2f8",
  "--accent-foreground": "#0f1115",
  "--destructive": "#dc2626",
  "--destructive-foreground": "#fef2f2",
  "--border": "#e4e4e7",
  "--input": "#e4e4e7",
  "--ring": "#3b5bdb",
  "--brand": "#3b5bdb",
  "--brand-foreground": "#ffffff",
};

const TENON_DEFAULT_DARK: Record<string, string> = {
  "--radius": "0.625rem",
  "--background": "#090a0c",
  "--foreground": "#f4f4f5",
  "--card": "#111318",
  "--card-foreground": "#f4f4f5",
  "--popover": "#111318",
  "--popover-foreground": "#f4f4f5",
  "--primary": "#f4f4f5",
  "--primary-foreground": "#090a0c",
  "--secondary": "#191c24",
  "--secondary-foreground": "#f4f4f5",
  "--muted": "#181b22",
  "--muted-foreground": "#969eae",
  "--accent": "#1c2230",
  "--accent-foreground": "#f4f4f5",
  "--destructive": "#ef4444",
  "--destructive-foreground": "#090a0c",
  "--border": "#23262f",
  "--input": "#23262f",
  "--ring": "#6c8cff",
  "--brand": "#6c8cff",
  "--brand-foreground": "#090a0c",
};

// Keep only color, radius, spacing, tracking, and shadow tokens so Tenon's loaded
// Geist & JetBrains Mono fonts never trigger uncached external downloads or CLS.
const ALLOWED_VAR_KEYS: ReadonlySet<string> = new Set([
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
  "--chart-1",
  "--chart-2",
  "--chart-3",
  "--chart-4",
  "--chart-5",
  "--sidebar",
  "--sidebar-foreground",
  "--sidebar-primary",
  "--sidebar-primary-foreground",
  "--sidebar-accent",
  "--sidebar-accent-foreground",
  "--sidebar-border",
  "--sidebar-ring",
  "--radius",
  "--spacing",
  "--tracking-normal",
  "--shadow-2xs",
  "--shadow-xs",
  "--shadow-sm",
  "--shadow",
  "--shadow-md",
  "--shadow-lg",
  "--shadow-xl",
  "--shadow-2xl",
]);

const DARK_FALLBACK_BASE: Record<string, string> = {
  "--background": "#121215",
  "--foreground": "#f4f4f5",
  "--card": "#1a1a1f",
  "--card-foreground": "#f4f4f5",
  "--popover": "#1a1a1f",
  "--popover-foreground": "#f4f4f5",
  "--secondary": "#27272e",
  "--secondary-foreground": "#f4f4f5",
  "--muted": "#232329",
  "--muted-foreground": "#a1a1aa",
  "--accent": "#2d2d38",
  "--accent-foreground": "#f4f4f5",
  "--destructive": "#ef4444",
  "--destructive-foreground": "#ffffff",
  "--border": "#31313a",
  "--input": "#31313a",
};

const NAME_ALIAS_MAP: Record<string, string> = {
  "golden-hour": "amber-minimal",
  "candy-land": "candyland",
  "cyber-punk": "cyberpunk",
  "dark-matter": "darkmatter",
  "doom-s-day": "doom-64",
  "dooms-day": "doom-64",
};

function toSlug(raw: string): string {
  const base = raw
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return NAME_ALIAS_MAP[base] ?? base;
}

function toDisplayName(raw: string): string {
  const slug = toSlug(raw);
  if (slug === "doom-64") return "Doom 64";
  if (slug === "darkmatter") return "Darkmatter";
  if (slug === "cyberpunk") return "Cyberpunk";
  if (slug === "candyland") return "Candyland";
  if (slug === "amber-minimal") return "Amber Minimal";
  if (slug === "t3-chat") return "T3 Chat";
  if (slug === "supabase") return "Supabase";
  if (slug === "claymorphism") return "Claymorphism";
  if (slug === "clean-slate") return "Clean Slate";
  return raw
    .trim()
    .split(/\s+/)
    .map((word) => (word.length > 0 ? word[0]!.toUpperCase() + word.slice(1) : word))
    .join(" ");
}

function isSafeCssValue(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 260) return false;
  if (/[;{}<>@\\]/.test(trimmed)) return false;
  if (/url\s*\(|expression\s*\(|javascript:|import\b/i.test(trimmed)) return false;
  return true;
}

function pickAllowedVars(input: Record<string, unknown> | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!input || typeof input !== "object") return out;
  for (const [key, val] of Object.entries(input)) {
    const normalizedKey = key.startsWith("--") ? key : `--${key}`;
    if (ALLOWED_VAR_KEYS.has(normalizedKey) && isSafeCssValue(val)) {
      out[normalizedKey] = val.trim();
    }
  }
  return out;
}

function normalizeTheme(raw: RawSourceTheme, isDefault = false): NormalizedPreset | null {
  const slug = isDefault ? DEFAULT_PRESET_ID : toSlug(raw.name);
  if (!slug) return null;

  const light = pickAllowedVars(raw.vars);
  const darkSource = pickAllowedVars(raw.darkVars);

  // Merge light defaults where needed
  const lightVars: Record<string, string> = {
    ...TENON_DEFAULT_LIGHT,
    ...light,
  };
  if (!isDefault) {
    lightVars["--brand"] = "var(--primary)";
    lightVars["--brand-foreground"] = "var(--primary-foreground)";
  }

  // Synthesize balanced dark tokens when a preset omits darkVars (e.g. Soft Pop)
  const hasFullDark = Object.keys(darkSource).length >= 8;
  const darkVars: Record<string, string> = hasFullDark
    ? {
        ...DARK_FALLBACK_BASE,
        "--primary": lightVars["--primary"] ?? TENON_DEFAULT_DARK["--primary"]!,
        "--primary-foreground":
          lightVars["--primary-foreground"] ?? TENON_DEFAULT_DARK["--primary-foreground"]!,
        "--ring": lightVars["--ring"] ?? lightVars["--primary"] ?? TENON_DEFAULT_DARK["--ring"]!,
        "--radius": lightVars["--radius"] ?? "0.5rem",
        ...darkSource,
      }
    : {
        ...DARK_FALLBACK_BASE,
        "--primary": lightVars["--primary"] ?? "#6366f1",
        "--primary-foreground": lightVars["--primary-foreground"] ?? "#ffffff",
        "--ring": lightVars["--ring"] ?? lightVars["--primary"] ?? "#6366f1",
        "--radius": lightVars["--radius"] ?? "0.5rem",
        ...(lightVars["--secondary"] ? { "--secondary": "#243036" } : {}),
        ...(lightVars["--accent"] ? { "--accent": "#2d2a3d" } : {}),
        ...(lightVars["--chart-1"] ? { "--chart-1": lightVars["--chart-1"] } : {}),
        ...(lightVars["--chart-2"] ? { "--chart-2": lightVars["--chart-2"] } : {}),
        ...(lightVars["--chart-3"] ? { "--chart-3": lightVars["--chart-3"] } : {}),
      };

  if (!isDefault) {
    darkVars["--brand"] = "var(--primary)";
    darkVars["--brand-foreground"] = "var(--primary-foreground)";
  }

  const swatches: NormalizedPreset["swatches"] = {
    light: [
      lightVars["--background"] ?? "#ffffff",
      lightVars["--primary"] ?? "#18181b",
      lightVars["--secondary"] ?? "#f4f4f5",
      lightVars["--accent"] ?? "#e4e4e7",
    ],
    dark: [
      darkVars["--background"] ?? "#090a0c",
      darkVars["--primary"] ?? "#f4f4f5",
      darkVars["--secondary"] ?? "#191c24",
      darkVars["--accent"] ?? "#27272a",
    ],
  };

  return {
    id: slug,
    name: isDefault ? "Tenon Default" : toDisplayName(raw.name),
    description:
      raw.description?.trim() ||
      (raw.source === "community"
        ? "Community-created Tailwind v4 palette from tweakcn"
        : "Curated Tailwind v4 color and radius preset"),
    source: raw.source ?? "official",
    radius: lightVars["--radius"] ?? "0.625rem",
    swatches,
    lightVars,
    darkVars,
  };
}

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 10000): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { accept: "application/json" },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

interface TweakcnRegistryItem {
  name?: string;
  title?: string;
  description?: string;
  type?: string;
  cssVars?: {
    theme?: Record<string, string>;
    light?: Record<string, string>;
    dark?: Record<string, string>;
  };
}

interface TweakcnRegistryIndex {
  items?: Array<{ name?: string; title?: string; description?: string; type?: string }>;
}

async function loadFromTweakcnRegistry(
  source: "official" | "community",
  extraIds: string[]
): Promise<RawSourceTheme[]> {
  const results: RawSourceTheme[] = [];

  if (source === "official") {
    const index = await fetchJsonWithTimeout<TweakcnRegistryIndex>(
      "https://tweakcn.com/r/registry.json"
    );
    const items = (index?.items ?? []).filter(
      (item) => item.name && (!item.type || item.type === "registry:style")
    );
    const names = items.map((i) => i.name!).slice(0, 80);

    // Fetch in gentle batches of 8
    for (let i = 0; i < names.length; i += 8) {
      const slice = names.slice(i, i + 8);
      const batch = await Promise.all(
        slice.map(async (name) => {
          const item = await fetchJsonWithTimeout<TweakcnRegistryItem>(
            `https://tweakcn.com/r/themes/${encodeURIComponent(name)}.json`
          );
          if (!item?.cssVars?.light) return null;
          const meta = items.find((m) => m.name === name);
          return {
            name: item.title || meta?.title || name.replace(/-/g, " "),
            description: item.description || meta?.description || "",
            source: "official" as const,
            vars: item.cssVars.light,
            darkVars: item.cssVars.dark ?? {},
          };
        })
      );
      for (const entry of batch) {
        if (entry) results.push(entry);
      }
    }
    return results;
  }

  for (let i = 0; i < extraIds.length; i += 6) {
    const slice = extraIds.slice(i, i + 6);
    const batch = await Promise.all(
      slice.map(async (id) => {
        const cleanId = id.trim();
        if (!/^[A-Za-z0-9_-]{2,80}$/.test(cleanId)) return null;
        const item = await fetchJsonWithTimeout<TweakcnRegistryItem>(
          `https://tweakcn.com/r/themes/${encodeURIComponent(cleanId)}.json`
        );
        if (!item?.cssVars?.light) return null;
        return {
          name: item.title || item.name || cleanId,
          description: item.description || "Community theme imported from tweakcn",
          source: "community" as const,
          vars: item.cssVars.light,
          darkVars: item.cssVars.dark ?? {},
        };
      })
    );
    for (const entry of batch) {
      if (entry) results.push(entry);
    }
  }
  return results;
}

function loadFromFallbackFile(fallbackPath: string): RawSourceTheme[] {
  const absPath = path.resolve(fallbackPath);
  if (!fs.existsSync(absPath)) {
    throw new Error(`Fallback file not found: ${absPath}`);
  }
  const rawContent = fs.readFileSync(absPath, "utf8");
  const stripped = rawContent
    .replace(/^\s*import\s+.*$/gm, "")
    .replace(/export\s+const\s+DEFAULT_THEMES\s*(?::[^=]+)?=/, "return ");
  const parsed = new Function(stripped)() as RawSourceTheme[];
  if (!Array.isArray(parsed)) {
    throw new Error("Fallback file did not export a valid theme array.");
  }
  // Skip slot 0 (replaced by Tenon Default) and any entry matching blocked hashes
  return parsed.slice(1).map((t) => ({
    ...t,
    source: "official" as const,
  }));
}

function formatCssBlock(selector: string, vars: Record<string, string>): string {
  const lines = Object.entries(vars)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `  ${key}: ${value};`);
  return `${selector} {\n${lines.join("\n")}\n}`;
}

function renderThemesCss(presets: NormalizedPreset[]): string {
  const header = `/* Auto-generated by scripts/pipeline/sync-theme-presets.ts — do not edit manually. */\n/* Source: tweakcn official presets + curated community palettes. */\n`;
  const blocks = presets
    .filter((p) => p.id !== DEFAULT_PRESET_ID)
    .flatMap((preset) => [
      formatCssBlock(`[data-theme-preset="${preset.id}"]`, preset.lightVars),
      formatCssBlock(`.dark[data-theme-preset="${preset.id}"]`, preset.darkVars),
    ]);
  return `${header}\n${blocks.join("\n\n")}\n`;
}

function renderThemePresetsTs(presets: NormalizedPreset[]): string {
  const allowedList = [...ALLOWED_VAR_KEYS].sort();
  return `/* Auto-generated by scripts/pipeline/sync-theme-presets.ts — do not edit manually. */

export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  source: "official" | "community";
  radius: string;
  swatches: {
    light: [string, string, string, string];
    dark: [string, string, string, string];
  };
  lightVars: Record<string, string>;
  darkVars: Record<string, string>;
}

export const DEFAULT_PRESET_ID = "${DEFAULT_PRESET_ID}";

export const ALLOWED_THEME_VARS: ReadonlySet<string> = new Set(${JSON.stringify(allowedList, null, 2)});

export const THEME_PRESETS: readonly ThemePreset[] = ${JSON.stringify(presets, null, 2)};

export const THEME_PRESET_MAP: Readonly<Record<string, ThemePreset>> = Object.fromEntries(
  THEME_PRESETS.map((preset) => [preset.id, preset])
);

export function isValidPresetId(id: string | null | undefined): id is string {
  return typeof id === "string" && Object.hasOwn(THEME_PRESET_MAP, id);
}

export function getPresetById(id: string | null | undefined): ThemePreset {
  if (isValidPresetId(id)) {
    return THEME_PRESET_MAP[id]!;
  }
  return THEME_PRESET_MAP[DEFAULT_PRESET_ID] ?? THEME_PRESETS[0]!;
}

export function parseTweakcnThemeId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (/^[A-Za-z0-9_-]{2,80}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.hostname !== "tweakcn.com" && parsed.hostname !== "www.tweakcn.com") {
      return null;
    }
    const match = parsed.pathname.match(/^\\/(?:r\\/)?themes\\/([A-Za-z0-9_-]{2,80})(?:\\.json)?\\/?$/);
    return match?.[1] ?? null;
  } catch {
    return null;
  }
}

export function sanitizeThemeVars(vars: Record<string, unknown>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(vars)) {
    const normalizedKey = key.startsWith("--") ? key : \`--\${key}\`;
    if (!ALLOWED_THEME_VARS.has(normalizedKey)) continue;
    if (typeof value !== "string") continue;
    const trimmed = value.trim();
    if (!trimmed || trimmed.length > 260) continue;
    if (/[;{}<>@\\\\]/.test(trimmed)) continue;
    if (/url\\s*\\(|expression\\s*\\(|javascript:|import\\b/i.test(trimmed)) continue;
    out[normalizedKey] = trimmed;
  }
  return out;
}

export function buildPresetCssSnippet(preset: ThemePreset): string {
  const format = (selector: string, vars: Record<string, string>) => {
    const entries = Object.entries(vars)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => \`  \${k}: \${v};\`)
      .join("\\n");
    return \`\${selector} {\\n\${entries}\\n}\`;
  };
  return \`/* Theme: \${preset.name} (Tenon UI + Tailwind CSS v4) */\\n\${format(":root", preset.lightVars)}\\n\\n\${format(".dark", preset.darkVars)}\`;
}
`;
}

function getArgValue(flag: string): string | undefined {
  const idx = process.argv.indexOf(flag);
  if (idx === -1) return undefined;
  return process.argv[idx + 1];
}

async function main() {
  const fallbackArg = getArgValue("--fallback");
  const communityArg = getArgValue("--community");
  const skipRemote = process.argv.includes("--offline");

  const byId = new Map<string, NormalizedPreset>();

  // Always seed Tenon Default first
  const defaultPreset = normalizeTheme(
    {
      name: "Tenon Default",
      description: "Architectural neutral surfaces with electric indigo accents",
      source: "official",
      vars: TENON_DEFAULT_LIGHT,
      darkVars: TENON_DEFAULT_DARK,
    },
    true
  )!;
  byId.set(defaultPreset.id, defaultPreset);

  let fallbackCount = 0;
  if (fallbackArg) {
    const fallbackThemes = loadFromFallbackFile(fallbackArg);
    for (const raw of fallbackThemes) {
      const normalized = normalizeTheme(raw, false);
      if (!normalized || normalized.id === DEFAULT_PRESET_ID) continue;
      if (findBlockedHashViolations(`${normalized.id} ${normalized.name} ${normalized.description}`).length > 0) {
        continue;
      }
      byId.set(normalized.id, normalized);
      fallbackCount++;
    }
  }

  let remoteCount = 0;
  let communityCount = 0;
  if (!skipRemote) {
    const officialRemote = await loadFromTweakcnRegistry("official", []);
    for (const raw of officialRemote) {
      const normalized = normalizeTheme(raw, false);
      if (!normalized || normalized.id === DEFAULT_PRESET_ID) continue;
      if (findBlockedHashViolations(`${normalized.id} ${normalized.name} ${normalized.description}`).length > 0) {
        continue;
      }
      byId.set(normalized.id, normalized);
      remoteCount++;
    }

    if (communityArg) {
      const ids = fs.existsSync(communityArg)
        ? fs
            .readFileSync(communityArg, "utf8")
            .split(/[\r\n,]+/)
            .map((s) => s.trim())
            .filter(Boolean)
        : communityArg
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
      const communityRemote = await loadFromTweakcnRegistry("community", ids);
      for (const raw of communityRemote) {
        const normalized = normalizeTheme(raw, false);
        if (!normalized || normalized.id === DEFAULT_PRESET_ID) continue;
        if (findBlockedHashViolations(`${normalized.id} ${normalized.name} ${normalized.description}`).length > 0) {
          continue;
        }
        byId.set(normalized.id, normalized);
        communityCount++;
      }
    }
  }

  const ordered: NormalizedPreset[] = [
    defaultPreset,
    ...[...byId.values()]
      .filter((p) => p.id !== DEFAULT_PRESET_ID)
      .sort((a, b) => a.name.localeCompare(b.name)),
  ];

  const cssOutput = renderThemesCss(ordered);
  const tsOutput = renderThemePresetsTs(ordered);

  const cssViolations = findBlockedHashViolations(cssOutput);
  const tsViolations = findBlockedHashViolations(tsOutput);
  if (cssViolations.length > 0 || tsViolations.length > 0) {
    throw new Error(
      `Clean-room violation detected in generated theme output (${cssViolations.length + tsViolations.length} hit(s)).`
    );
  }

  const repoRoot = process.cwd();
  fs.writeFileSync(path.join(repoRoot, "src/app/themes.css"), cssOutput, "utf8");
  fs.writeFileSync(path.join(repoRoot, "src/lib/theme-presets.ts"), tsOutput, "utf8");

  console.log(
    `Generated ${ordered.length} theme preset(s) (fallback: ${fallbackCount}, live official: ${remoteCount}, community: ${communityCount}).`
  );
}

if (import.meta.main) {
  main().catch((err) => {
    console.error(err instanceof Error ? err.message : String(err));
    process.exit(1);
  });
}
