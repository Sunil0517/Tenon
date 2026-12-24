"use client";

import * as React from "react";
import Link from "next/link";
import {
  ExternalLink,
  Monitor,
  Moon,
  RotateCw,
  Smartphone,
  Sun,
  Tablet,
} from "lucide-react";
import type { RegistryIndexEntry } from "@/registry/types";
import { COMPONENT_LOADERS } from "@/registry/loaders";
import { useTheme } from "@/components/site/ThemeProvider";
import { cn } from "@/lib/utils";

type ViewportMode = "desktop" | "tablet" | "mobile";
type PreviewTheme = "light" | "dark";

class StageErrorBoundary extends React.Component<
  { children: React.ReactNode; title: string },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode; title: string }) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message ?? "Preview render error" };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[320px] flex-col items-center justify-center p-8 text-center">
          <p className="text-sm font-medium text-foreground">
            Unable to render {this.props.title} inline
          </p>
          <p className="mt-1 max-w-md text-xs text-muted-foreground">
            {this.state.message}
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

interface PreviewStageProps {
  entry: RegistryIndexEntry;
}

const HEIGHT_CLASS_MAP: Record<NonNullable<RegistryIndexEntry["previewHeight"]>, string> = {
  sm: "min-h-[280px]",
  md: "min-h-[420px]",
  lg: "min-h-[580px]",
  full: "min-h-[700px]",
};

export function PreviewStage({ entry }: PreviewStageProps) {
  const { preset, customTheme } = useTheme();
  const [viewport, setViewport] = React.useState<ViewportMode>("desktop");
  const [themeOverride, setThemeOverride] = React.useState<PreviewTheme | null>(null);
  const [replayKey, setReplayKey] = React.useState(0);
  const [LoadedComp, setLoadedComp] = React.useState<React.ComponentType<
    Record<string, unknown>
  > | null>(null);
  const [loadFailed, setLoadFailed] = React.useState(false);

  const docTheme = React.useSyncExternalStore<PreviewTheme>(
    (cb) => {
      if (typeof MutationObserver === "undefined") return () => {};
      const obs = new MutationObserver(cb);
      obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      return () => obs.disconnect();
    },
    () => (document.documentElement.classList.contains("dark") ? "dark" : "light"),
    () => "light"
  );
  const previewTheme: PreviewTheme = themeOverride ?? docTheme;
  const loader = COMPONENT_LOADERS[entry.slug];
  const loadError = loadFailed || !loader;

  React.useEffect(() => {
    if (!loader) return;
    let cancelled = false;
    loader()
      .then((mod) => {
        if (!cancelled && mod?.default) {
          setLoadedComp(() => mod.default);
        }
      })
      .catch(() => {
        if (!cancelled) setLoadFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [loader]);

  const minHeightClass = HEIGHT_CLASS_MAP[entry.previewHeight ?? "md"];
  const encodedPreset = encodeURIComponent(preset);
  const iframeSrc = `/preview/${entry.slug}?theme=${previewTheme}&preset=${encodedPreset}&r=${replayKey}`;
  const customThemeKey = React.useMemo(
    () => (preset === "custom" && customTheme ? JSON.stringify(customTheme) : ""),
    [preset, customTheme]
  );

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/40 px-3 py-2 sm:px-4">
        <div
          role="group"
          aria-label="Preview viewport size"
          className="inline-flex items-center gap-0.5 rounded-lg border border-border bg-card p-0.5"
        >
          {(
            [
              { id: "desktop", label: "Desktop", width: "100%", Icon: Monitor },
              { id: "tablet", label: "Tablet", width: "768px", Icon: Tablet },
              { id: "mobile", label: "Mobile", width: "375px", Icon: Smartphone },
            ] as const
          ).map(({ id, label, width, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setViewport(id)}
              aria-pressed={viewport === id}
              title={`${label} (${width})`}
              className={cn(
                "inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors cursor-pointer",
                viewport === id
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              setThemeOverride(previewTheme === "dark" ? "light" : "dark")
            }
            aria-label={`Switch preview to ${previewTheme === "dark" ? "light" : "dark"} mode`}
            title="Toggle preview theme"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground cursor-pointer"
          >
            {previewTheme === "dark" ? (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span className="hidden sm:inline capitalize">{previewTheme}</span>
          </button>

          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            aria-label="Replay animation"
            title="Replay animation"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground cursor-pointer"
          >
            <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Replay</span>
          </button>

          <Link
            href={`/preview/${entry.slug}?theme=${previewTheme}&preset=${encodedPreset}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Fullscreen</span>
          </Link>
        </div>
      </div>

      <div
        className={cn(
          "relative flex justify-center overflow-x-auto",
          viewport === "desktop" ? "bg-background" : "bg-muted/50 p-4 sm:p-8 tenon-dot-grid"
        )}
      >
        {viewport === "desktop" ? (
          <div
            key={`${previewTheme}-${replayKey}`}
            className={cn(
              "w-full overflow-hidden bg-background text-foreground transition-colors",
              minHeightClass,
              previewTheme === "dark" && "dark"
            )}
          >
            {loadError ? (
              <div className="flex min-h-[320px] flex-col items-center justify-center p-8 text-center">
                <p className="text-sm font-medium text-foreground">
                  Preview loader unavailable for {entry.title}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Inspect the TSX source code or open the standalone preview route.
                </p>
              </div>
            ) : LoadedComp ? (
              <StageErrorBoundary title={entry.title}>
                <LoadedComp />
              </StageErrorBoundary>
            ) : (
              <div className={cn("w-full tenon-skeleton", minHeightClass)} />
            )}
          </div>
        ) : (
          <div
            style={{ width: viewport === "tablet" ? 768 : 375 }}
            className="shrink-0 overflow-hidden rounded-xl border border-border bg-background shadow-lg transition-[width] duration-200"
          >
            <div className="flex items-center justify-between border-b border-border bg-muted/60 px-3 py-1.5 font-mono text-[10px] text-muted-foreground">
              <span>{viewport === "tablet" ? "Tablet · 768px" : "Mobile · 375px"}</span>
              <span>{previewTheme}</span>
            </div>
            <iframe
              key={`${viewport}-${previewTheme}-${preset}-${customThemeKey}-${replayKey}`}
              src={iframeSrc}
              title={`${entry.title} ${viewport} preview`}
              className={cn("block w-full border-0 bg-background", minHeightClass, "h-[640px]")}
            />
          </div>
        )}
      </div>
    </div>
  );
}
