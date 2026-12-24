"use client";

import * as React from "react";
import { Code2, Eye, Sparkles, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

type TabId = "preview" | "code" | "prompt" | "install";

interface DetailTabsProps {
  preview: React.ReactNode;
  code: React.ReactNode;
  prompt: React.ReactNode;
  install: React.ReactNode;
  defaultTab?: TabId;
}

const TABS: Array<{ id: TabId; label: string; Icon: React.ComponentType<{ className?: string }> }> = [
  { id: "preview", label: "Preview", Icon: Eye },
  { id: "code", label: "Code", Icon: Code2 },
  { id: "prompt", label: "AI Prompt", Icon: Sparkles },
  { id: "install", label: "Install", Icon: Terminal },
];

export function DetailTabs({
  preview,
  code,
  prompt,
  install,
  defaultTab = "preview",
}: DetailTabsProps) {
  const [active, setActive] = React.useState<TabId>(defaultTab);

  return (
    <div className="mt-8">
      <div
        role="tablist"
        aria-label="Component inspector tabs"
        className="mb-5 flex items-center gap-1 overflow-x-auto border-b border-border"
      >
        {TABS.map(({ id, label, Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${id}`}
              id={`tab-${id}`}
              onClick={() => setActive(id)}
              className={cn(
                "relative inline-flex shrink-0 items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon
                className={cn("h-4 w-4", isActive && "text-brand")}
                aria-hidden="true"
              />
              <span>{label}</span>
              {isActive ? (
                <span className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-brand" />
              ) : null}
            </button>
          );
        })}
      </div>

      <div
        id="panel-preview"
        role="tabpanel"
        aria-labelledby="tab-preview"
        hidden={active !== "preview"}
      >
        {preview}
      </div>
      <div
        id="panel-code"
        role="tabpanel"
        aria-labelledby="tab-code"
        hidden={active !== "code"}
      >
        {code}
      </div>
      <div
        id="panel-prompt"
        role="tabpanel"
        aria-labelledby="tab-prompt"
        hidden={active !== "prompt"}
      >
        {prompt}
      </div>
      <div
        id="panel-install"
        role="tabpanel"
        aria-labelledby="tab-install"
        hidden={active !== "install"}
      >
        {install}
      </div>
    </div>
  );
}
