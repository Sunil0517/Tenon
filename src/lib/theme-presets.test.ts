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
  parseTweakcnThemeId,
  sanitizeThemeVars,
} from "./theme-presets";
import { extractThemeFromTweakcnHtml, parsePastedCssTheme } from "./parse-css-theme";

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

  it("parses pasted :root and .dark CSS blocks safely", () => {
    const parsed = parsePastedCssTheme(`
      :root {
        --background: oklch(0.99 0 0);
        --primary: #7c3aed;
        --evil: url(https://evil.example);
      }
      .dark {
        --background: #0d0d12;
        --primary: #a78bfa;
      }
    `);
    expect(parsed.lightVars).toEqual({
      "--background": "oklch(0.99 0 0)",
      "--primary": "#7c3aed",
    });
    expect(parsed.darkVars).toEqual({
      "--background": "#0d0d12",
      "--primary": "#a78bfa",
    });
  });

  it("extracts embedded theme JSON from tweakcn HTML fallback safely", () => {
    const html = `<html><head><title>Midnight Ocean | tweakcn</title></head><body><script>self.__next_f.push([1,"{\\"styles\\":{\\"light\\":{\\"background\\":\\"#fff\\",\\"foreground\\":\\"#111\\",\\"primary\\":\\"#0055ff\\",\\"secondary\\":\\"#eee\\",\\"accent\\":\\"#dde\\"},\\"dark\\":{\\"background\\":\\"#09090b\\",\\"primary\\":\\"#60a5fa\\"}}}"])</script></body></html>`;
    const extracted = extractThemeFromTweakcnHtml(html);
    expect(extracted?.name).toBe("Midnight Ocean");
    expect(extracted?.lightVars["--primary"]).toBe("#0055ff");
    expect(extracted?.darkVars["--primary"]).toBe("#60a5fa");
  });

  it("passes clean-room hash scan on generated TS and CSS outputs", () => {
    const root = process.cwd();
    const tsText = fs.readFileSync(path.join(root, "src/lib/theme-presets.ts"), "utf8");
    const cssText = fs.readFileSync(path.join(root, "src/app/themes.css"), "utf8");
    expect(findBlockedHashViolations(tsText)).toEqual([]);
    expect(findBlockedHashViolations(cssText)).toEqual([]);
  });
});
