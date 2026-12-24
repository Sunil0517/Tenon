import { sanitizeThemeVars } from "./theme-presets";

export interface ParsedCssTheme {
  name?: string;
  lightVars: Record<string, string>;
  darkVars: Record<string, string>;
}

const DECL_REGEX = /(--[a-z0-9-]+)\s*:\s*([^;{}]+?)\s*(?:;|$)/gi;

export function parseCssDeclarations(block: string): Record<string, string> {
  const raw: Record<string, string> = {};
  for (const match of block.matchAll(DECL_REGEX)) {
    const key = match[1]?.trim();
    const val = match[2]?.trim();
    if (key && val) {
      raw[key] = val;
    }
  }
  return sanitizeThemeVars(raw);
}

export function parsePastedCssTheme(input: string): ParsedCssTheme {
  const css = input.trim();
  if (!css) {
    return { lightVars: {}, darkVars: {} };
  }

  // Strip CSS comments safely
  const uncommented = css.replace(/\/\*[\s\S]*?\*\//g, "");

  const rootMatches = [...uncommented.matchAll(/:root\s*\{([^}]*)\}/gi)];
  const darkMatches = [...uncommented.matchAll(/\.dark\s*\{([^}]*)\}/gi)];

  const rawLight: Record<string, string> = {};
  for (const m of rootMatches) {
    Object.assign(rawLight, parseCssDeclarations(m[1] ?? ""));
  }

  const rawDark: Record<string, string> = {};
  for (const m of darkMatches) {
    Object.assign(rawDark, parseCssDeclarations(m[1] ?? ""));
  }

  // Fallback: user pasted bare declarations without :root { ... }
  if (Object.keys(rawLight).length === 0 && Object.keys(rawDark).length === 0) {
    Object.assign(rawLight, parseCssDeclarations(uncommented));
  }

  return {
    lightVars: rawLight,
    darkVars: rawDark,
  };
}

function normalizeJsonObjectVars(obj: Record<string, unknown>): Record<string, string> {
  const raw: Record<string, string> = {};
  for (const [key, val] of Object.entries(obj)) {
    if (typeof val === "string") {
      const normalizedKey = key.startsWith("--") ? key : `--${key}`;
      raw[normalizedKey] = val;
    }
  }
  return sanitizeThemeVars(raw);
}

function extractBalancedJsonObject(text: string, startBraceIndex: number): string | null {
  if (text[startBraceIndex] !== "{") return null;
  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let i = startBraceIndex; i < text.length; i++) {
    const ch = text[i]!;
    if (escaped) {
      escaped = false;
      continue;
    }
    if (ch === "\\" && inString) {
      escaped = true;
      continue;
    }
    if (ch === '"') {
      inString = !inString;
      continue;
    }
    if (inString) continue;
    if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) {
        return text.slice(startBraceIndex, i + 1);
      }
    }
  }
  return null;
}

/**
 * Extracts light/dark theme variables from a tweakcn theme HTML page when
 * `/r/themes/<id>.json` fails upstream (for example returning HTTP 500).
 * Every extracted CSS variable is strictly filtered through sanitizeThemeVars.
 */
export function extractThemeFromTweakcnHtml(html: string): ParsedCssTheme | null {
  // Next.js App Router RSC flight payloads often escape quotes inside script tags.
  const candidates = [html, html.replace(/\\"/g, '"').replace(/\\\\/g, "\\")];

  for (const source of candidates) {
    // Match either "cssVars": { "light": ..., "dark": ... } or "styles": { "light": ..., "dark": ... }
    const keyRegex = /"(?:cssVars|styles)"\s*:\s*\{/g;
    for (const match of source.matchAll(keyRegex)) {
      const braceIdx = (match.index ?? 0) + match[0].length - 1;
      const slice = extractBalancedJsonObject(source, braceIdx);
      if (!slice) continue;
      try {
        const parsed = JSON.parse(slice) as {
          light?: Record<string, unknown>;
          dark?: Record<string, unknown>;
        };
        if (!parsed || typeof parsed !== "object") continue;

        const lightVars =
          parsed.light && typeof parsed.light === "object"
            ? normalizeJsonObjectVars(parsed.light)
            : {};
        const darkVars =
          parsed.dark && typeof parsed.dark === "object"
            ? normalizeJsonObjectVars(parsed.dark)
            : {};

        if (Object.keys(lightVars).length >= 5) {
          // Best-effort title extraction from <title> tag
          const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
          const cleanName = titleMatch?.[1]
            ?.replace(/\s*[|—-]\s*tweakcn.*$/i, "")
            .trim();
          return {
            name: cleanName && cleanName.length <= 60 ? cleanName : undefined,
            lightVars,
            darkVars,
          };
        }
      } catch {
        // Keep searching subsequent candidates.
      }
    }
  }

  return null;
}
