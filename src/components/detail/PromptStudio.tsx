"use client";

import * as React from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import type { ComponentMeta } from "@/registry/types";
import {
  buildComponentPrompt,
  DEFAULT_PROMPT_OPTIONS,
  PROMPT_PRESETS,
  type MotionIntensity,
  type OutputMode,
  type PaletteMood,
  type PromptOptions,
  type TargetStack,
} from "@/lib/prompt-builder";
import { CopyButton } from "./CopyButton";
import { cn } from "@/lib/utils";

interface PromptStudioProps {
  entry: ComponentMeta;
  sourceCode?: string;
}

const STACK_OPTIONS: Array<{ value: TargetStack; label: string }> = [
  { value: "nextjs-tailwind", label: "Next.js + Tailwind v4" },
  { value: "react-vite", label: "React + Vite + Tailwind" },
  { value: "html-tailwind", label: "Plain HTML + Tailwind" },
];

const PALETTE_OPTIONS: Array<{ value: PaletteMood; label: string; swatch: string }> = [
  { value: "neutral", label: "Neutral", swatch: "bg-[#3b5bdb]" },
  { value: "indigo", label: "Indigo", swatch: "bg-[#4f46e5]" },
  { value: "emerald", label: "Emerald", swatch: "bg-[#059669]" },
  { value: "amber", label: "Amber", swatch: "bg-[#d97706]" },
  { value: "mono", label: "Mono", swatch: "bg-[#18181b] dark:bg-[#f4f4f5]" },
];

const MOTION_OPTIONS: Array<{ value: MotionIntensity; label: string }> = [
  { value: "full", label: "Full" },
  { value: "subtle", label: "Subtle" },
  { value: "static", label: "Static" },
];

const MODE_OPTIONS: Array<{ value: OutputMode; label: string }> = [
  { value: "recreate", label: "Recreate" },
  { value: "rebrand", label: "Rebrand" },
  { value: "refactor", label: "Refactor" },
];

export function PromptStudio({ entry, sourceCode }: PromptStudioProps) {
  const [options, setOptions] = React.useState<PromptOptions>(DEFAULT_PROMPT_OPTIONS);
  const [activePreset, setActivePreset] = React.useState<string | null>(null);

  const update = <K extends keyof PromptOptions>(key: K, value: PromptOptions[K]) => {
    setActivePreset(null);
    setOptions((prev) => ({ ...prev, [key]: value }));
  };

  const applyPreset = (presetId: string) => {
    const preset = PROMPT_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setActivePreset(presetId);
    setOptions({ ...DEFAULT_PROMPT_OPTIONS, ...preset.options });
  };

  const prompt = React.useMemo(
    () => buildComponentPrompt(entry, sourceCode, options),
    [entry, sourceCode, options]
  );

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-5 rounded-xl border border-border bg-card p-5 lg:col-span-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Sparkles className="h-4 w-4 text-brand" aria-hidden="true" />
              Prompt Controls
            </h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Tailor the spec for Cursor, Claude, v0, or plain HTML.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setActivePreset(null);
              setOptions(DEFAULT_PROMPT_OPTIONS);
            }}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset
          </button>
        </div>

        <div>
          <label className="mb-2 block font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Quick Presets
          </label>
          <div className="flex flex-wrap gap-1.5">
            {PROMPT_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                title={preset.description}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                  activePreset === preset.id
                    ? "border-brand bg-brand/10 text-brand"
                    : "border-border bg-muted/40 text-muted-foreground hover:border-foreground/25 hover:text-foreground"
                )}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="prompt-stack"
            className="mb-1.5 block font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground"
          >
            Target Stack
          </label>
          <select
            id="prompt-stack"
            value={options.targetStack}
            onChange={(e) => update("targetStack", e.target.value as TargetStack)}
            className="h-9 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none"
          >
            {STACK_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <span className="mb-1.5 block font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Palette Mood
          </span>
          <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-5">
            {PALETTE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => update("paletteMood", opt.value)}
                className={cn(
                  "flex items-center justify-center gap-1.5 rounded-md border px-2 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  options.paletteMood === opt.value
                    ? "border-brand bg-brand/10 text-foreground"
                    : "border-border bg-background text-muted-foreground hover:text-foreground"
                )}
              >
                <span className={cn("h-2.5 w-2.5 shrink-0 rounded-full", opt.swatch)} />
                <span>{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <span className="mb-1.5 block font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              Motion
            </span>
            <div className="grid grid-cols-3 gap-1 rounded-md border border-border bg-muted/40 p-0.5">
              {MOTION_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => update("motionIntensity", opt.value)}
                  className={cn(
                    "rounded px-1.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                    options.motionIntensity === opt.value
                      ? "bg-card text-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="mb-1.5 block font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              Output Mode
            </span>
            <div className="grid grid-cols-3 gap-1 rounded-md border border-border bg-muted/40 p-0.5">
              {MODE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => update("outputMode", opt.value)}
                  className={cn(
                    "rounded px-1.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                    options.outputMode === opt.value
                      ? "bg-card text-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label
            htmlFor="prompt-brand-context"
            className="mb-1.5 block font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground"
          >
            Brand & Product Context (optional)
          </label>
          <textarea
            id="prompt-brand-context"
            rows={3}
            value={options.brandContext}
            onChange={(e) => update("brandContext", e.target.value)}
            placeholder="e.g., Developer observability SaaS targeting platform engineers, concise technical copy…"
            className="w-full resize-none rounded-md border border-border bg-background px-3 py-2 text-xs leading-relaxed text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none"
          />
        </div>

        {sourceCode ? (
          <label className="flex items-center gap-2.5 text-xs text-muted-foreground cursor-pointer select-none">
            <input
              type="checkbox"
              checked={options.includeSourceHint}
              onChange={(e) => update("includeSourceHint", e.target.checked)}
              className="h-3.5 w-3.5 rounded border-border accent-brand"
            />
            <span>Include compact reference source snippet</span>
          </label>
        ) : null}
      </div>

      <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-card lg:col-span-7">
        <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/40 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-medium text-foreground">
              {entry.slug}.prompt.md
            </span>
            <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
              {prompt.length.toLocaleString()} chars
            </span>
          </div>
          <CopyButton text={prompt} label="Copy Prompt" variant="brand" />
        </div>
        <pre className="max-h-[540px] flex-1 overflow-auto p-5 font-mono text-[12px] leading-[1.65] whitespace-pre-wrap text-foreground">
          {prompt}
        </pre>
      </div>
    </div>
  );
}
