"use client";

import * as React from "react";
import { useParams, useSearchParams } from "next/navigation";
import { COMPONENT_LOADERS } from "@/registry/loaders";
import { getRegistryEntry } from "@/registry/index.generated";
import {
  CUSTOM_THEME_STORAGE_KEY,
  PRESET_STORAGE_KEY,
} from "@/components/site/ThemeProvider";
import {
  DEFAULT_PRESET_ID,
  isValidPresetId,
  sanitizeThemeVars,
} from "@/lib/theme-presets";

const CUSTOM_THEME_STYLE_ID = "tenon-custom-theme-style";

function buildCustomThemeCss(
  lightVars: Record<string, string>,
  darkVars: Record<string, string>
): string {
  const serializeBlock = (vars: Record<string, string>) => {
    const entries = Object.entries(vars).map(([key, val]) => `  ${key}: ${val};`);
    if (!("--brand" in vars)) {
      entries.push("  --brand: var(--primary);");
    }
    if (!("--brand-foreground" in vars)) {
      entries.push("  --brand-foreground: var(--primary-foreground);");
    }
    return entries.join("\n");
  };

  return `[data-theme-preset="custom"] {\n${serializeBlock(lightVars)}\n}\n.dark[data-theme-preset="custom"] {\n${serializeBlock(darkVars)}\n}`;
}

class PreviewCatchBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message ?? "Failed to render preview" };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
          <p className="text-sm font-medium text-foreground">Preview error</p>
          <p className="mt-1 text-xs text-muted-foreground">{this.state.message}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

function PreviewInner() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const themeParam = searchParams.get("theme");
  const presetParam = searchParams.get("preset");
  const entry = getRegistryEntry(slug);

  const [LoadedComp, setLoadedComp] = React.useState<React.ComponentType<
    Record<string, unknown>
  > | null>(null);
  const [notFoundState, setNotFoundState] = React.useState(false);
  const measureRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const node = measureRef.current;
    if (!node || typeof window === "undefined" || window.parent === window) return;

    const postHeight = () => {
      const height = Math.ceil(node.getBoundingClientRect().height);
      if (height > 0) {
        window.parent.postMessage(
          { type: "tenon-preview-height", slug, height },
          window.location.origin
        );
      }
    };

    postHeight();
    const obs = new ResizeObserver(postHeight);
    obs.observe(node);
    return () => obs.disconnect();
  }, [slug, LoadedComp]);

  React.useEffect(() => {
    const root = document.documentElement;
    if (themeParam === "dark") {
      root.classList.add("dark");
      root.style.colorScheme = "dark";
    } else if (themeParam === "light") {
      root.classList.remove("dark");
      root.style.colorScheme = "light";
    }

    let target: string | null = null;
    if (presetParam === "custom" || (presetParam && isValidPresetId(presetParam))) {
      target = presetParam;
    } else {
      try {
        target = window.localStorage.getItem(PRESET_STORAGE_KEY);
      } catch {
        target = null;
      }
    }

    if (target === "custom") {
      let rawCustom: string | null = null;
      try {
        rawCustom = window.localStorage.getItem(CUSTOM_THEME_STORAGE_KEY);
      } catch {
        rawCustom = null;
      }

      let lightVars: Record<string, string> = {};
      let darkVars: Record<string, string> = {};
      if (rawCustom) {
        try {
          const parsed = JSON.parse(rawCustom) as {
            lightVars?: Record<string, string>;
            darkVars?: Record<string, string>;
          } | null;
          if (parsed && typeof parsed === "object") {
            lightVars = sanitizeThemeVars(parsed.lightVars ?? {});
            darkVars = sanitizeThemeVars(parsed.darkVars ?? {});
          }
        } catch {
          // Ignore malformed custom theme JSON.
        }
      }

      let styleEl = document.getElementById(
        CUSTOM_THEME_STYLE_ID
      ) as HTMLStyleElement | null;
      if (!styleEl) {
        styleEl = document.createElement("style");
        styleEl.id = CUSTOM_THEME_STYLE_ID;
        document.head.appendChild(styleEl);
      }
      styleEl.textContent = buildCustomThemeCss(lightVars, darkVars);
      root.setAttribute("data-theme-preset", "custom");
    } else if (target && isValidPresetId(target) && target !== DEFAULT_PRESET_ID) {
      root.setAttribute("data-theme-preset", target);
    } else {
      root.removeAttribute("data-theme-preset");
    }
  }, [themeParam, presetParam]);

  const loader = slug ? COMPONENT_LOADERS[slug] : undefined;

  React.useEffect(() => {
    if (!loader) return;
    let cancelled = false;
    loader()
      .then((mod) => {
        if (!cancelled && mod?.default) {
          setLoadedComp(() => mod.default);
        } else if (!cancelled) {
          setNotFoundState(true);
        }
      })
      .catch(() => {
        if (!cancelled) setNotFoundState(true);
      });
    return () => {
      cancelled = true;
    };
  }, [loader]);

  if (notFoundState || !entry || !loader) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-center text-foreground">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          Preview Unavailable
        </p>
        <h1 className="mt-2 text-lg font-semibold">
          {slug ? `No preview found for "${slug}"` : "Component not specified"}
        </h1>
      </div>
    );
  }

  if (!LoadedComp) {
    return <div className="min-h-screen w-full bg-background tenon-skeleton" />;
  }

  return (
    <div ref={measureRef} className="min-h-screen w-full bg-background text-foreground">
      <PreviewCatchBoundary>
        <LoadedComp />
      </PreviewCatchBoundary>
    </div>
  );
}

export default function PreviewPage() {
  return (
    <React.Suspense
      fallback={<div className="min-h-screen w-full bg-background tenon-skeleton" />}
    >
      <PreviewInner />
    </React.Suspense>
  );
}
