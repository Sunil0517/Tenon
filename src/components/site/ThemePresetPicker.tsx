"use client";

import * as React from "react";
import {
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { useTheme, type CustomThemePayload } from "./ThemeProvider";
import {
  buildPresetCssSnippet,
  DEFAULT_PRESET_ID,
  getPresetById,
  parseTweakcnThemeId,
  sanitizeThemeVars,
  THEME_PRESETS,
  type ThemePreset,
} from "@/lib/theme-presets";
import { parsePastedCssTheme } from "@/lib/parse-css-theme";
import { cn } from "@/lib/utils";

type SourceFilter = "all" | "official" | "community";
type ImportMode = "url" | "css";

interface ProxyThemeResponse {
  id?: string;
  name?: string;
  lightVars?: Record<string, unknown>;
  darkVars?: Record<string, unknown>;
  error?: string;
}

const emptySubscribe = () => () => {};

function getCustomSwatches(
  customTheme: CustomThemePayload,
  mode: "light" | "dark"
): [string, string, string, string] {
  const vars = mode === "dark" ? customTheme.darkVars : customTheme.lightVars;
  if (mode === "dark") {
    return [
      vars["--background"] ?? "#090a0c",
      vars["--primary"] ?? "#f4f4f5",
      vars["--secondary"] ?? "#191c24",
      vars["--accent"] ?? "#27272a",
    ];
  }
  return [
    vars["--background"] ?? "#ffffff",
    vars["--primary"] ?? "#18181b",
    vars["--secondary"] ?? "#f4f4f5",
    vars["--accent"] ?? "#e4e4e7",
  ];
}

function getTriggerSwatches(
  preset: ThemePreset,
  customTheme: CustomThemePayload | null,
  mode: "light" | "dark"
): [string, string, string] {
  if (customTheme) {
    const [bg, primary, , accent] = getCustomSwatches(customTheme, mode);
    return [bg, primary, accent];
  }
  const palette = mode === "dark" ? preset.swatches.dark : preset.swatches.light;
  return [palette[0], palette[1], palette[3]];
}

function toPresetFromCustom(customTheme: CustomThemePayload): ThemePreset {
  return {
    id: customTheme.id,
    name: customTheme.name,
    description: "Imported custom theme from tweakcn",
    source: "community",
    radius: customTheme.lightVars["--radius"] ?? "0.625rem",
    swatches: {
      light: getCustomSwatches(customTheme, "light"),
      dark: getCustomSwatches(customTheme, "dark"),
    },
    lightVars: customTheme.lightVars,
    darkVars: customTheme.darkVars,
  };
}

export function ThemePresetPicker({ className }: { className?: string }) {
  const {
    theme,
    preset,
    setPreset,
    customTheme,
    applyCustomTheme,
    clearCustomTheme,
  } = useTheme();

  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [sourceFilter, setSourceFilter] = React.useState<SourceFilter>("all");
  const [copied, setCopied] = React.useState(false);
  const [importOpen, setImportOpen] = React.useState(false);
  const [importMode, setImportMode] = React.useState<ImportMode>("url");
  const [importInput, setImportInput] = React.useState("");
  const [cssInput, setCssInput] = React.useState("");
  const [cssNameInput, setCssNameInput] = React.useState("");
  const [importError, setImportError] = React.useState<string | null>(null);
  const [isImporting, setIsImporting] = React.useState(false);

  const containerRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const searchInputRef = React.useRef<HTMLInputElement>(null);
  const copiedTimerRef = React.useRef<number | null>(null);
  const panelId = React.useId();

  const activeMode: "light" | "dark" = mounted ? theme : "light";
  const activePresetId = mounted ? preset : DEFAULT_PRESET_ID;
  const activeCustomTheme = mounted ? customTheme : null;
  const activePreset = getPresetById(activePresetId);

  const isCustomActive = activePresetId === "custom" && Boolean(activeCustomTheme);
  const activeLabel = isCustomActive && activeCustomTheme
    ? activeCustomTheme.name
    : activePreset.name;
  const triggerSwatches = getTriggerSwatches(
    activePreset,
    isCustomActive ? activeCustomTheme : null,
    activeMode
  );
  const isDefault =
    !isCustomActive && activePresetId === DEFAULT_PRESET_ID;

  const hasCommunityPresets = React.useMemo(
    () => THEME_PRESETS.some((item) => item.source === "community"),
    []
  );

  const filteredPresets = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return THEME_PRESETS.filter((item) => {
      if (sourceFilter !== "all" && item.source !== sourceFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [query, sourceFilter]);

  React.useEffect(() => {
    return () => {
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
    };
  }, []);

  React.useEffect(() => {
    if (!open) return;

    const focusTimer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 15);

    const onMouseDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleReset = () => {
    if (activeCustomTheme) {
      clearCustomTheme();
    }
    setPreset(DEFAULT_PRESET_ID);
  };

  const handleCopyCss = async () => {
    const targetPreset =
      isCustomActive && activeCustomTheme
        ? toPresetFromCustom(activeCustomTheme)
        : activePreset;
    const snippet = buildPresetCssSnippet(targetPreset);

    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
      copiedTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleSelectPreset = (id: string) => {
    if (activeCustomTheme) {
      clearCustomTheme();
    }
    setPreset(id);
  };

  const handleImportSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setImportError(null);

    if (importMode === "css") {
      const parsed = parsePastedCssTheme(cssInput);
      if (Object.keys(parsed.lightVars).length === 0 && Object.keys(parsed.darkVars).length === 0) {
        setImportError("Paste valid :root { ... } CSS variables copied from tweakcn.");
        return;
      }

      const lightVars =
        Object.keys(parsed.lightVars).length > 0 ? parsed.lightVars : parsed.darkVars;
      const darkVars =
        Object.keys(parsed.darkVars).length > 0 ? parsed.darkVars : parsed.lightVars;
      const label = cssNameInput.trim() || "Pasted Theme";

      applyCustomTheme({
        id: "custom-css",
        name: label,
        lightVars,
        darkVars,
      });

      setCssInput("");
      setCssNameInput("");
      setImportError(null);
      setImportOpen(false);
      return;
    }

    const id = parseTweakcnThemeId(importInput);
    if (!id) {
      setImportError("Enter a valid tweakcn theme URL or ID.");
      return;
    }

    setIsImporting(true);
    try {
      const response = await fetch(
        `/api/tweakcn-theme?id=${encodeURIComponent(id)}`,
        { headers: { accept: "application/json" } }
      );
      const data = (await response.json().catch(() => null)) as ProxyThemeResponse | null;

      if (!response.ok) {
        setImportError(
          data?.error ||
            `Could not load "${id}" (HTTP ${response.status}). Try "Paste CSS" instead.`
        );
        return;
      }

      const lightVars = sanitizeThemeVars(data?.lightVars ?? {});
      if (Object.keys(lightVars).length === 0) {
        setImportError("Theme contains no supported CSS variables. Try \"Paste CSS\".");
        return;
      }

      const darkVars = sanitizeThemeVars(data?.darkVars ?? {});
      applyCustomTheme({
        id: typeof data?.id === "string" && data.id.trim() ? data.id.trim() : id,
        name: typeof data?.name === "string" && data.name.trim() ? data.name.trim() : id,
        lightVars,
        darkVars,
      });

      setImportInput("");
      setImportError(null);
      setImportOpen(false);
    } catch {
      setImportError("Network error while importing. Try \"Paste CSS\" instead.");
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={`Select theme preset (current: ${activeLabel})`}
        title={`Theme: ${activeLabel}`}
        className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-border bg-card px-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="flex items-center -space-x-1" aria-hidden="true">
          {triggerSwatches.map((color, idx) => (
            <span
              key={idx}
              className="h-3.5 w-3.5 rounded-full border border-border/80 ring-1 ring-card"
              style={{ backgroundColor: color }}
            />
          ))}
        </span>
        <span className="hidden max-w-[110px] truncate text-foreground/90 lg:inline">
          {activeLabel}
        </span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 text-muted-foreground transition-transform duration-150",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          id={panelId}
          role="dialog"
          aria-label="Theme presets"
          className="absolute right-0 top-full z-50 mt-2 w-[320px] max-w-[calc(100vw-1.5rem)] rounded-xl border border-border bg-popover p-3 text-popover-foreground shadow-xl sm:w-[376px]"
        >
          {/* Header row */}
          <div className="flex items-center justify-between gap-2 pb-2.5">
            <span className="text-xs font-semibold tracking-tight text-foreground">
              Theme
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleReset}
                disabled={isDefault}
                className="inline-flex h-7 items-center gap-1 rounded-md border border-border bg-card px-2 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground cursor-pointer disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={handleCopyCss}
                className="inline-flex h-7 items-center gap-1 rounded-md border border-border bg-card px-2 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-brand" aria-hidden="true" />
                    <span className="text-foreground">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copy CSS</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Search input */}
          <div className="relative mb-2">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter presets by name or mood…"
              aria-label="Filter theme presets"
              className="h-8 w-full rounded-md border border-border bg-background pl-8 pr-7 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 inline-flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          {/* Source filter pills */}
          <div
            role="group"
            aria-label="Filter by source"
            className="mb-2.5 flex items-center gap-1"
          >
            {(
              [
                { id: "all", label: "All" },
                { id: "official", label: "Official" },
                ...(hasCommunityPresets
                  ? [{ id: "community" as const, label: "Community" }]
                  : []),
              ] as const
            ).map((pill) => {
              const active = sourceFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setSourceFilter(pill.id)}
                  aria-pressed={active}
                  className={cn(
                    "rounded-md px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "bg-accent text-foreground"
                      : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                  )}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          {/* Inline Import from tweakcn bar */}
          <div className="mb-2.5 rounded-lg border border-border bg-muted/40 p-2">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setImportOpen((prev) => !prev);
                  setImportError(null);
                }}
                aria-expanded={importOpen}
                className="inline-flex items-center gap-1.5 text-[11px] font-medium text-foreground hover:text-brand cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
              >
                <Sparkles className="h-3 w-3 text-brand" aria-hidden="true" />
                <span>Import from tweakcn</span>
                <ChevronDown
                  className={cn(
                    "h-3 w-3 text-muted-foreground transition-transform duration-150",
                    importOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>
              <a
                href="https://tweakcn.com/community"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
              >
                <span>Browse</span>
                <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
              </a>
            </div>

            {importOpen ? (
              <form onSubmit={handleImportSubmit} className="mt-2 space-y-2">
                <div className="flex items-center gap-1 rounded-md border border-border bg-background p-0.5">
                  {(
                    [
                      { id: "url", label: "URL / ID" },
                      { id: "css", label: "Paste CSS" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setImportMode(tab.id);
                        setImportError(null);
                      }}
                      aria-pressed={importMode === tab.id}
                      className={cn(
                        "flex-1 rounded px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                        importMode === tab.id
                          ? "bg-accent text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {importMode === "url" ? (
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={importInput}
                      onChange={(e) => {
                        setImportInput(e.target.value);
                        if (importError) setImportError(null);
                      }}
                      placeholder="https://tweakcn.com/themes/<id> or ID"
                      aria-label="tweakcn theme URL or ID"
                      disabled={isImporting}
                      className="h-7 min-w-0 flex-1 rounded-md border border-border bg-background px-2 font-mono text-[11px] text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
                    />
                    <button
                      type="submit"
                      disabled={isImporting}
                      className="inline-flex h-7 shrink-0 items-center justify-center rounded-md bg-primary px-2.5 text-[11px] font-medium text-primary-foreground transition-opacity hover:opacity-90 cursor-pointer disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {isImporting ? "Loading…" : "Load"}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <input
                      type="text"
                      value={cssNameInput}
                      onChange={(e) => setCssNameInput(e.target.value)}
                      placeholder="Theme name (optional)"
                      aria-label="Custom theme name"
                      className="h-7 w-full rounded-md border border-border bg-background px-2 text-[11px] text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                    <textarea
                      value={cssInput}
                      onChange={(e) => {
                        setCssInput(e.target.value);
                        if (importError) setImportError(null);
                      }}
                      rows={4}
                      placeholder=":root { --background: ...; --primary: ...; } .dark { ... }"
                      aria-label="Paste tweakcn CSS variables"
                      className="w-full resize-y rounded-md border border-border bg-background p-2 font-mono text-[10px] leading-relaxed text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                    <button
                      type="submit"
                      className="inline-flex h-7 w-full items-center justify-center rounded-md bg-primary px-2.5 text-[11px] font-medium text-primary-foreground transition-opacity hover:opacity-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      Apply CSS Theme
                    </button>
                  </div>
                )}

                {importError ? (
                  <div role="alert" className="space-y-1 text-[11px] text-destructive">
                    <p>{importError}</p>
                    {importMode === "url" ? (
                      <button
                        type="button"
                        onClick={() => {
                          setImportMode("css");
                          setImportError(null);
                        }}
                        className="font-medium text-brand underline underline-offset-2 cursor-pointer"
                      >
                        Switch to Paste CSS →
                      </button>
                    ) : null}
                  </div>
                ) : null}
              </form>
            ) : null}
          </div>

          {/* Highlighted active custom theme card */}
          {activeCustomTheme ? (
            <div className="mb-2.5 flex items-center justify-between gap-2 rounded-lg border border-brand/40 bg-accent/60 p-2">
              <div className="flex min-w-0 items-center gap-2">
                <span className="flex shrink-0 items-center gap-0.5" aria-hidden="true">
                  {getCustomSwatches(activeCustomTheme, activeMode).map(
                    (color, idx) => (
                      <span
                        key={idx}
                        className="h-3 w-3 rounded-full border border-border/80"
                        style={{ backgroundColor: color }}
                      />
                    )
                  )}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="truncate text-xs font-medium text-foreground">
                      {activeCustomTheme.name}
                    </span>
                    <Check
                      className="h-3 w-3 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="truncate text-[10px] text-muted-foreground">
                    Custom tweakcn theme
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={clearCustomTheme}
                aria-label="Remove custom theme"
                title="Remove custom theme"
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-background hover:text-destructive cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : null}

          {/* Scrollable preset grid */}
          {filteredPresets.length > 0 ? (
            <div className="grid max-h-[320px] grid-cols-1 gap-1.5 overflow-y-auto pr-0.5 sm:grid-cols-2">
              {filteredPresets.map((item) => {
                const selected =
                  !activeCustomTheme && activePresetId === item.id;
                const swatches =
                  activeMode === "dark"
                    ? item.swatches.dark
                    : item.swatches.light;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectPreset(item.id)}
                    aria-pressed={selected}
                    className={cn(
                      "group flex flex-col items-start gap-1 rounded-lg border p-2 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      selected
                        ? "border-brand/60 bg-accent/70 text-foreground"
                        : "border-border bg-card text-foreground hover:border-foreground/25 hover:bg-accent/40"
                    )}
                  >
                    <div className="flex w-full items-center justify-between gap-1.5">
                      <span
                        className="flex items-center gap-0.5"
                        aria-hidden="true"
                      >
                        {swatches.map((color, idx) => (
                          <span
                            key={idx}
                            className="h-2.5 w-2.5 rounded-full border border-border/70"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </span>
                      {selected ? (
                        <Check
                          className="h-3 w-3 shrink-0 text-brand"
                          aria-hidden="true"
                        />
                      ) : null}
                    </div>
                    <span className="w-full truncate text-xs font-medium leading-tight">
                      {item.name}
                    </span>
                    <span className="w-full truncate text-[10px] leading-tight text-muted-foreground">
                      {item.description}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-8 px-4 text-center">
              <p className="text-xs font-medium text-foreground">
                No matching presets
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Try another search term or clear filters.
              </p>
              {query || sourceFilter !== "all" ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSourceFilter("all");
                  }}
                  className="mt-2.5 rounded-md border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-foreground hover:bg-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Clear filters
                </button>
              ) : null}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
