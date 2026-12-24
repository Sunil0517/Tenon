"use client";

import * as React from "react";
import {
  BookOpen,
  Code2,
  FileText,
  KeyRound,
  Layers,
  Menu,
  Search,
  Terminal,
  X,
} from "lucide-react";

export interface SidebarNavGroup {
  title: string;
  items: {
    id: string;
    label: string;
    badge?: string;
    icon: "book" | "terminal" | "code" | "key" | "layers" | "file";
  }[];
}

export interface SidebarHeaderProps {
  brandName?: string;
  version?: string;
  groups?: SidebarNavGroup[];
  className?: string;
}

const DEFAULT_GROUPS: SidebarNavGroup[] = [
  {
    title: "Getting Started",
    items: [
      { id: "overview", label: "Overview", icon: "book" },
      { id: "quickstart", label: "Quickstart CLI", badge: "New", icon: "terminal" },
      { id: "concepts", label: "Core Concepts", icon: "layers" },
    ],
  },
  {
    title: "API Reference",
    items: [
      { id: "auth", label: "Authentication", icon: "key" },
      { id: "endpoints", label: "REST Endpoints", icon: "code" },
      { id: "webhooks", label: "Webhooks & Retries", icon: "file" },
    ],
  },
];

function renderIcon(icon: SidebarNavGroup["items"][number]["icon"]) {
  const iconClass = "h-4 w-4 shrink-0";
  switch (icon) {
    case "book":
      return <BookOpen className={iconClass} aria-hidden="true" />;
    case "terminal":
      return <Terminal className={iconClass} aria-hidden="true" />;
    case "code":
      return <Code2 className={iconClass} aria-hidden="true" />;
    case "key":
      return <KeyRound className={iconClass} aria-hidden="true" />;
    case "layers":
      return <Layers className={iconClass} aria-hidden="true" />;
    case "file":
      return <FileText className={iconClass} aria-hidden="true" />;
  }
}

export function SidebarHeader({
  brandName = "Lattice Docs",
  version = "v3.1",
  groups = DEFAULT_GROUPS,
  className = "",
}: SidebarHeaderProps) {
  const [activeId, setActiveId] = React.useState(groups[0]?.items[0]?.id ?? "overview");
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const activeItem =
    groups.flatMap((g) => g.items).find((item) => item.id === activeId) ??
    groups[0]?.items[0];

  React.useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [mobileOpen]);

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border px-4 py-4">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="grid h-6 w-6 place-items-center rounded-md bg-primary text-[11px] font-bold text-primary-foreground"
            >
              L
            </span>
            <span className="text-sm font-semibold tracking-tight text-foreground">
              {brandName}
            </span>
          </div>
          <span className="rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            {version}
          </span>
        </div>

        <div className="px-3 pt-3">
          <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs text-muted-foreground">
            <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="flex-1 truncate">Search docs…</span>
            <kbd className="rounded border border-border bg-muted px-1 py-0.5 font-mono text-[10px]">
              ⌘K
            </kbd>
          </div>
        </div>

        <nav aria-label="Documentation sidebar" className="mt-4 space-y-5 px-3">
          {groups.map((group) => (
            <div key={group.title}>
              <p className="mb-1.5 px-2.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                {group.title}
              </p>
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive = item.id === activeId;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveId(item.id);
                          setMobileOpen(false);
                        }}
                        aria-current={isActive ? "page" : undefined}
                        className={[
                          "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          isActive
                            ? "bg-accent text-accent-foreground"
                            : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                        ].join(" ")}
                      >
                        <span className="flex items-center gap-2 truncate">
                          {renderIcon(item.icon)}
                          <span className="truncate">{item.label}</span>
                        </span>
                        {item.badge ? (
                          <span className="rounded-full bg-brand/15 px-1.5 py-0.5 text-[10px] font-medium text-brand">
                            {item.badge}
                          </span>
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-border p-3">
        <div className="rounded-xl border border-border bg-muted/40 p-3">
          <p className="text-xs font-medium text-foreground">Workspace status</p>
          <p className="mt-1 flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            All 14 regions operational
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div
      className={[
        "relative flex min-h-[480px] w-full overflow-hidden rounded-2xl border border-border bg-background text-foreground shadow-sm",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-border bg-card md:block">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen ? (
        <div className="absolute inset-0 z-30 flex md:hidden" role="dialog" aria-modal="true" aria-label="Navigation drawer">
          <div
            className="absolute inset-0 bg-foreground/20 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 flex w-64 max-w-[82%] flex-col border-r border-border bg-card shadow-xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close sidebar"
              className="absolute right-3 top-3.5 rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="h-4 w-4" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      ) : null}

      {/* Main Content Shell */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Compact Top Bar */}
        <header className="flex items-center justify-between gap-3 border-b border-border bg-card/80 px-4 py-3 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-label="Open sidebar navigation"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-foreground hover:bg-muted md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>Docs</span>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-foreground">
                {activeItem?.label ?? "Overview"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden rounded-full border border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground sm:inline-block">
              Read-only preview
            </span>
            <a
              href="#api-key"
              className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Get API Key
            </a>
          </div>
        </header>

        {/* Active Doc Preview Body */}
        <main className="flex-1 p-6 sm:p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            {version} Reference
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
            {activeItem?.label ?? "Overview"}
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Responsive application shell pairing a fixed left navigation rail on desktop with a
            clean slide-over drawer and breadcrumb header on compact screens.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs font-medium text-foreground">Keyboard Accessible</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Active states expose <code className="font-mono text-foreground">aria-current=&quot;page&quot;</code> and Escape closes the mobile drawer.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs font-medium text-foreground">Token-Driven Chrome</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Adapts cleanly between light and dark themes using semantic surface and border variables.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default SidebarHeader;
