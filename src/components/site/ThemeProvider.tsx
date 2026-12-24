"use client";

import * as React from "react";
import {
  DEFAULT_PRESET_ID,
  isValidPresetId,
  sanitizeThemeVars,
} from "@/lib/theme-presets";

export type Theme = "light" | "dark";

export const STORAGE_KEY = "tenon-theme";
export const PRESET_STORAGE_KEY = "tenon-preset";
export const CUSTOM_THEME_STORAGE_KEY = "tenon-custom-theme";

const CUSTOM_STYLE_ID = "tenon-custom-theme-style";

export interface CustomThemePayload {
  id: string;
  name: string;
  lightVars: Record<string, string>;
  darkVars: Record<string, string>;
}

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  preset: string;
  setPreset: (presetId: string) => void;
  customTheme: CustomThemePayload | null;
  applyCustomTheme: (payload: CustomThemePayload) => void;
  clearCustomTheme: () => void;
}

const ThemeContext = React.createContext<ThemeContextValue>({
  theme: "light",
  setTheme: () => {},
  toggleTheme: () => {},
  preset: DEFAULT_PRESET_ID,
  setPreset: () => {},
  customTheme: null,
  applyCustomTheme: () => {},
  clearCustomTheme: () => {},
});

const storeListeners = new Set<() => void>();
let inMemoryCustomThemeJson: string | null = null;

function emitStoreChange() {
  for (const listener of storeListeners) {
    listener();
  }
}

function applyThemeClass(theme: Theme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
  root.style.colorScheme = theme;
}

function applyPresetAttr(presetId: string | null | undefined) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (!presetId || presetId === DEFAULT_PRESET_ID) {
    root.removeAttribute("data-theme-preset");
    return;
  }
  if (presetId === "custom" || isValidPresetId(presetId)) {
    root.setAttribute("data-theme-preset", presetId);
    return;
  }
  root.removeAttribute("data-theme-preset");
}

function readCustomThemeRaw(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(CUSTOM_THEME_STORAGE_KEY);
  } catch {
    return inMemoryCustomThemeJson;
  }
}

function parseCustomThemePayload(raw: string | null): CustomThemePayload | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }
    const record = parsed as Record<string, unknown>;
    const lightInput =
      record.lightVars && typeof record.lightVars === "object" && !Array.isArray(record.lightVars)
        ? (record.lightVars as Record<string, unknown>)
        : {};
    const darkInput =
      record.darkVars && typeof record.darkVars === "object" && !Array.isArray(record.darkVars)
        ? (record.darkVars as Record<string, unknown>)
        : {};

    const lightVars = sanitizeThemeVars(lightInput);
    const darkVars = sanitizeThemeVars(darkInput);
    if (Object.keys(lightVars).length === 0 && Object.keys(darkVars).length === 0) {
      return null;
    }

    return {
      id: typeof record.id === "string" && record.id.trim() ? record.id.trim() : "custom",
      name:
        typeof record.name === "string" && record.name.trim()
          ? record.name.trim()
          : "Custom Theme",
      lightVars,
      darkVars,
    };
  } catch {
    return null;
  }
}

function formatCustomVarsBlock(vars: Record<string, string>): string {
  if (Object.keys(vars).length === 0) return "";
  const withBrand: Record<string, string> = { ...vars };
  if (!withBrand["--brand"]) {
    withBrand["--brand"] = "var(--primary)";
  }
  if (!withBrand["--brand-foreground"]) {
    withBrand["--brand-foreground"] = "var(--primary-foreground)";
  }
  return Object.entries(withBrand)
    .map(([key, value]) => `${key}: ${value};`)
    .join(" ");
}

function buildCustomThemeCss(payload: CustomThemePayload): string {
  const lightBlock = formatCustomVarsBlock(payload.lightVars);
  const darkBlock = formatCustomVarsBlock(payload.darkVars);
  const rules: string[] = [];
  if (lightBlock) {
    rules.push(`[data-theme-preset="custom"] { ${lightBlock} }`);
  }
  if (darkBlock) {
    rules.push(`.dark[data-theme-preset="custom"] { ${darkBlock} }`);
  }
  return rules.join("\n");
}

function injectCustomThemeStyle(payload: CustomThemePayload) {
  if (typeof document === "undefined") return;
  const css = buildCustomThemeCss(payload);
  if (!css) {
    removeCustomThemeStyle();
    return;
  }
  let styleEl = document.getElementById(CUSTOM_STYLE_ID) as HTMLStyleElement | null;
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = CUSTOM_STYLE_ID;
    (document.head ?? document.documentElement).appendChild(styleEl);
  }
  styleEl.textContent = css;
}

function removeCustomThemeStyle() {
  if (typeof document === "undefined") return;
  document.getElementById(CUSTOM_STYLE_ID)?.remove();
}

function subscribeToThemeStore(cb: () => void) {
  storeListeners.add(cb);

  const onStorage = (e: StorageEvent) => {
    const isIsolatedPreview = window.location.pathname.startsWith("/preview/");
    const params = isIsolatedPreview ? new URLSearchParams(window.location.search) : null;
    if (e.key === STORAGE_KEY) {
      if (params?.has("theme")) return;
      if (e.newValue === "light" || e.newValue === "dark") {
        applyThemeClass(e.newValue);
      }
      cb();
    } else if (e.key === PRESET_STORAGE_KEY) {
      if (params?.has("preset")) return;
      if (e.newValue === "custom") {
        const payload = parseCustomThemePayload(readCustomThemeRaw());
        if (payload) {
          injectCustomThemeStyle(payload);
          applyPresetAttr("custom");
        } else {
          applyPresetAttr(DEFAULT_PRESET_ID);
        }
      } else {
        applyPresetAttr(e.newValue);
      }
      cb();
    } else if (e.key === CUSTOM_THEME_STORAGE_KEY) {
      if (params?.has("preset") && params.get("preset") !== "custom") return;
      const payload = parseCustomThemePayload(e.newValue);
      if (payload) {
        injectCustomThemeStyle(payload);
      } else {
        removeCustomThemeStyle();
        if (document.documentElement.getAttribute("data-theme-preset") === "custom") {
          applyPresetAttr(DEFAULT_PRESET_ID);
        }
      }
      cb();
    } else if (e.key === null) {
      removeCustomThemeStyle();
      applyPresetAttr(DEFAULT_PRESET_ID);
      cb();
    }
  };

  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "data-theme-preset"],
  });
  window.addEventListener("storage", onStorage);

  return () => {
    storeListeners.delete(cb);
    obs.disconnect();
    window.removeEventListener("storage", onStorage);
  };
}

function getThemeSnapshot(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getPresetSnapshot(): string {
  const attr = document.documentElement.getAttribute("data-theme-preset");
  if (attr === "custom") {
    return parseCustomThemePayload(readCustomThemeRaw()) ? "custom" : DEFAULT_PRESET_ID;
  }
  return isValidPresetId(attr) ? attr : DEFAULT_PRESET_ID;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = React.useSyncExternalStore<Theme>(
    subscribeToThemeStore,
    getThemeSnapshot,
    () => "light"
  );

  const preset = React.useSyncExternalStore<string>(
    subscribeToThemeStore,
    getPresetSnapshot,
    () => DEFAULT_PRESET_ID
  );

  const customThemeRaw = React.useSyncExternalStore<string | null>(
    subscribeToThemeStore,
    readCustomThemeRaw,
    () => null
  );

  const customTheme = React.useMemo(
    () => parseCustomThemePayload(customThemeRaw),
    [customThemeRaw]
  );

  const setTheme = React.useCallback((next: Theme) => {
    applyThemeClass(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage quota or private-mode errors.
    }
    emitStoreChange();
  }, []);

  const toggleTheme = React.useCallback(() => {
    const next: Theme =
      document.documentElement.classList.contains("dark") ? "light" : "dark";
    setTheme(next);
  }, [setTheme]);

  const setPreset = React.useCallback((presetId: string) => {
    let resolved = DEFAULT_PRESET_ID;
    if (presetId === "custom") {
      const existing = parseCustomThemePayload(readCustomThemeRaw());
      if (existing) {
        injectCustomThemeStyle(existing);
        resolved = "custom";
      }
    } else if (isValidPresetId(presetId)) {
      resolved = presetId;
    }

    applyPresetAttr(resolved);
    try {
      window.localStorage.setItem(PRESET_STORAGE_KEY, resolved);
    } catch {
      // Ignore storage quota or private-mode errors.
    }
    emitStoreChange();
  }, []);

  const applyCustomTheme = React.useCallback((payload: CustomThemePayload) => {
    const lightVars = sanitizeThemeVars(payload.lightVars ?? {});
    const darkVars = sanitizeThemeVars(payload.darkVars ?? {});
    if (Object.keys(lightVars).length === 0 && Object.keys(darkVars).length === 0) {
      return;
    }

    const sanitized: CustomThemePayload = {
      id: typeof payload.id === "string" && payload.id.trim() ? payload.id.trim() : "custom",
      name:
        typeof payload.name === "string" && payload.name.trim()
          ? payload.name.trim()
          : "Custom Theme",
      lightVars,
      darkVars,
    };

    const serialized = JSON.stringify(sanitized);
    inMemoryCustomThemeJson = serialized;
    injectCustomThemeStyle(sanitized);
    applyPresetAttr("custom");

    try {
      window.localStorage.setItem(CUSTOM_THEME_STORAGE_KEY, serialized);
      window.localStorage.setItem(PRESET_STORAGE_KEY, "custom");
    } catch {
      // Ignore storage quota or private-mode errors.
    }
    emitStoreChange();
  }, []);

  const clearCustomTheme = React.useCallback(() => {
    inMemoryCustomThemeJson = null;
    removeCustomThemeStyle();
    applyPresetAttr(DEFAULT_PRESET_ID);
    try {
      window.localStorage.removeItem(CUSTOM_THEME_STORAGE_KEY);
      window.localStorage.setItem(PRESET_STORAGE_KEY, DEFAULT_PRESET_ID);
    } catch {
      // Ignore storage quota or private-mode errors.
    }
    emitStoreChange();
  }, []);

  const value = React.useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      preset,
      setPreset,
      customTheme,
      applyCustomTheme,
      clearCustomTheme,
    }),
    [
      theme,
      setTheme,
      toggleTheme,
      preset,
      setPreset,
      customTheme,
      applyCustomTheme,
      clearCustomTheme,
    ]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return React.useContext(ThemeContext);
}
