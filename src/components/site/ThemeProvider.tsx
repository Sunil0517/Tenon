"use client";

import * as React from "react";

export type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const STORAGE_KEY = "tenon-theme";

const ThemeContext = React.createContext<ThemeContextValue>({
  theme: "light",
  setTheme: () => {},
  toggleTheme: () => {},
});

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

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeOverride, setThemeOverride] = React.useState<Theme | null>(null);
  const domTheme = React.useSyncExternalStore<Theme>(
    (cb) => {
      const onStorage = (e: StorageEvent) => {
        if (e.key === STORAGE_KEY && (e.newValue === "light" || e.newValue === "dark")) {
          applyThemeClass(e.newValue);
          cb();
        }
      };
      const obs = new MutationObserver(cb);
      obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      window.addEventListener("storage", onStorage);
      return () => {
        obs.disconnect();
        window.removeEventListener("storage", onStorage);
      };
    },
    () => (document.documentElement.classList.contains("dark") ? "dark" : "light"),
    () => "light"
  );
  const theme: Theme = themeOverride ?? domTheme;

  const setTheme = React.useCallback((next: Theme) => {
    setThemeOverride(next);
    applyThemeClass(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage quota or private-mode errors.
    }
  }, []);

  const toggleTheme = React.useCallback(() => {
    const next: Theme =
      document.documentElement.classList.contains("dark") ? "light" : "dark";
    setTheme(next);
  }, [setTheme]);

  const value = React.useMemo(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return React.useContext(ThemeContext);
}
