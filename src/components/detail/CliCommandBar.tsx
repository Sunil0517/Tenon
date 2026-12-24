"use client";

import { useState } from "react";
import { Sparkles, Terminal } from "lucide-react";
import { SITE_URL } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { CopyButton } from "./CopyButton";

interface CliCommandBarProps {
  slug: string;
}

type PackageRunner = "npx" | "pnpm" | "bun" | "shadcn";

const RUNNERS: readonly { id: PackageRunner; label: string }[] = [
  { id: "npx", label: "npx" },
  { id: "pnpm", label: "pnpm" },
  { id: "bun", label: "bun" },
  { id: "shadcn", label: "shadcn" },
];

function getInstallCommand(runner: PackageRunner, slug: string): string {
  switch (runner) {
    case "npx":
      return `npx tenon-ui add ${slug}`;
    case "pnpm":
      return `pnpm dlx tenon-ui add ${slug}`;
    case "bun":
      return `bunx tenon-ui add ${slug}`;
    case "shadcn":
      return `npx shadcn@latest add ${SITE_URL}/r/${slug}.json`;
  }
}

export function CliCommandBar({ slug }: CliCommandBarProps) {
  const [activeRunner, setActiveRunner] = useState<PackageRunner>("npx");
  const activeCmd = getInstallCommand(activeRunner, slug);
  const promptCmd = `npx tenon-ui prompt ${slug}`;

  return (
    <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
          <h3 className="text-sm font-semibold text-foreground">Install with CLI</h3>
          <span className="inline-flex items-center rounded-full border border-brand/25 bg-brand/10 px-2 py-0.5 text-[11px] font-medium text-brand">
            Fastest
          </span>
        </div>

        <div
          role="group"
          aria-label="Package manager"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-border bg-muted/50 p-1"
        >
          {RUNNERS.map((runner) => {
            const isActive = activeRunner === runner.id;
            return (
              <button
                key={runner.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveRunner(runner.id)}
                className={cn(
                  "cursor-pointer rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
                  isActive
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {runner.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/50 px-4 py-2.5">
        <code className="overflow-x-auto whitespace-nowrap font-mono text-xs text-foreground">
          {activeCmd}
        </code>
        <CopyButton text={activeCmd} label="Copy" />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border/70 bg-muted/25 px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
          <span className="shrink-0">AI prompt:</span>
          <code className="overflow-x-auto whitespace-nowrap font-mono text-foreground">
            {promptCmd}
          </code>
        </div>
        <CopyButton text={promptCmd} label="Copy" />
      </div>
    </div>
  );
}
