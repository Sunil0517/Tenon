"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Cloud,
  Database,
  GitBranch,
  Layers,
  ShieldCheck,
  Terminal,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export interface IntegrationNodeConfig {
  id: string;
  label: string;
  role: string;
  detail: string;
  side: "left" | "right";
  iconKey: "git" | "database" | "terminal" | "workflow" | "shield" | "cloud";
}

export interface CurvedIntegrationFlowProps {
  /** Eyebrow label rendered above the heading. */
  eyebrow?: string;
  /** Section heading text. */
  title?: string;
  /** Supporting subtitle under the heading. */
  description?: string;
  /** Label shown inside the central hub node. */
  coreLabel?: string;
  /** Subtitle inside the central hub node. */
  coreSubtitle?: string;
  /** Six integration spoke nodes (3 left, 3 right). */
  nodes?: IntegrationNodeConfig[];
  /** Additional class names applied to the outer container. */
  className?: string;
}

const ICON_MAP: Record<IntegrationNodeConfig["iconKey"], LucideIcon> = {
  git: GitBranch,
  database: Database,
  terminal: Terminal,
  workflow: Workflow,
  shield: ShieldCheck,
  cloud: Cloud,
};

const DEFAULT_NODES: IntegrationNodeConfig[] = [
  {
    id: "git",
    label: "Git Repos",
    role: "Source sync",
    detail: "Streams branch diffs and release tags within 400ms of every commit.",
    side: "left",
    iconKey: "git",
  },
  {
    id: "db",
    label: "Postgres",
    role: "State store",
    detail: "Mirrors schema migrations and pooled read replicas into the core graph.",
    side: "left",
    iconKey: "database",
  },
  {
    id: "cli",
    label: "Build CLI",
    role: "Local runner",
    detail: "Validates types, assets, and bundles before shipping preview artifacts.",
    side: "left",
    iconKey: "terminal",
  },
  {
    id: "flow",
    label: "Automations",
    role: "Event router",
    detail: "Dispatches typed webhooks and durable retry steps on state changes.",
    side: "right",
    iconKey: "workflow",
  },
  {
    id: "auth",
    label: "Policy Gate",
    role: "Access guard",
    detail: "Enforces signed tokens, role boundaries, and audit trail attestation.",
    side: "right",
    iconKey: "shield",
  },
  {
    id: "edge",
    label: "Edge Cache",
    role: "Global CDN",
    detail: "Revalidates compiled manifests across regional edge PoPs atomically.",
    side: "right",
    iconKey: "cloud",
  },
];

const LEFT_PATHS = [
  "M 110 68 C 250 68, 290 175, 420 175",
  "M 110 175 C 250 175, 290 175, 420 175",
  "M 110 282 C 250 282, 290 175, 420 175",
];

const RIGHT_PATHS = [
  "M 730 68 C 590 68, 550 175, 420 175",
  "M 730 175 C 590 175, 550 175, 420 175",
  "M 730 282 C 590 282, 550 175, 420 175",
];

const LEFT_Y = [68, 175, 282];
const RIGHT_Y = [68, 175, 282];

export function CurvedIntegrationFlow({
  eyebrow = "Connected Pipeline",
  title = "Every signal converges through one core",
  description = "Hover any tool node to isolate its curved data beam and inspect how it syncs into the central orchestrator.",
  coreLabel = "Tenon Core",
  coreSubtitle = "Sync Engine",
  nodes = DEFAULT_NODES,
  className = "",
}: CurvedIntegrationFlowProps) {
  const prefersReduced = useReducedMotion();
  const leftNodes = nodes.filter((n) => n.side === "left").slice(0, 3);
  const rightNodes = nodes.filter((n) => n.side === "right").slice(0, 3);
  const [activeId, setActiveId] = useState<string>(nodes[0]?.id ?? "");

  const activeNode = nodes.find((n) => n.id === activeId) ?? nodes[0];

  return (
    <section
      className={`relative overflow-hidden rounded-xl border border-border bg-card p-6 sm:p-8 ${className}`}
    >
      <div className="mx-auto mb-8 max-w-2xl space-y-2.5 text-center">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-brand">
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          {eyebrow}
        </span>
        <h2 className="text-balance text-2xl font-semibold tracking-tight text-card-foreground sm:text-3xl">
          {title}
        </h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      {/* Desktop & tablet curved SVG beam diagram */}
      <div className="relative mx-auto hidden w-full max-w-4xl md:block">
        <div className="relative h-[350px] w-full">
          <svg
            viewBox="0 0 840 350"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="tenon-beam-left" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.15" />
                <stop offset="55%" stopColor="var(--brand)" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.65" />
              </linearGradient>
              <linearGradient id="tenon-beam-right" x1="100%" y1="0%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.15" />
                <stop offset="55%" stopColor="var(--brand)" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.65" />
              </linearGradient>
            </defs>

            {leftNodes.map((node, index) => {
              const d = LEFT_PATHS[index];
              const isActive = activeId === node.id;
              return (
                <g key={node.id}>
                  <path
                    d={d}
                    fill="none"
                    stroke="var(--border)"
                    strokeWidth={isActive ? 2 : 1.4}
                  />
                  <path
                    d={d}
                    fill="none"
                    stroke="url(#tenon-beam-left)"
                    strokeWidth={isActive ? 2.6 : 1.6}
                    opacity={isActive ? 1 : 0.35}
                    className="transition-opacity duration-200"
                  />
                  {!prefersReduced && (
                    <circle r={isActive ? 4.2 : 2.8} fill="var(--brand)">
                      <animateMotion
                        dur={`${isActive ? 1.85 : 2.8 + index * 0.3}s`}
                        repeatCount="indefinite"
                        path={d}
                        begin={`${index * 0.35}s`}
                      />
                    </circle>
                  )}
                </g>
              );
            })}

            {rightNodes.map((node, index) => {
              const d = RIGHT_PATHS[index];
              const isActive = activeId === node.id;
              return (
                <g key={node.id}>
                  <path
                    d={d}
                    fill="none"
                    stroke="var(--border)"
                    strokeWidth={isActive ? 2 : 1.4}
                  />
                  <path
                    d={d}
                    fill="none"
                    stroke="url(#tenon-beam-right)"
                    strokeWidth={isActive ? 2.6 : 1.6}
                    opacity={isActive ? 1 : 0.35}
                    className="transition-opacity duration-200"
                  />
                  {!prefersReduced && (
                    <circle r={isActive ? 4.2 : 2.8} fill="#14b8a6">
                      <animateMotion
                        dur={`${isActive ? 1.85 : 2.7 + index * 0.35}s`}
                        repeatCount="indefinite"
                        path={d}
                        begin={`${index * 0.45}s`}
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Left spoke nodes */}
          {leftNodes.map((node, index) => {
            const Icon = ICON_MAP[node.iconKey];
            const isActive = activeId === node.id;
            const topPct = (LEFT_Y[index] / 350) * 100;
            return (
              <button
                key={node.id}
                type="button"
                onMouseEnter={() => setActiveId(node.id)}
                onFocus={() => setActiveId(node.id)}
                onClick={() => setActiveId(node.id)}
                style={{ top: `${topPct}%` }}
                className={`absolute left-2 flex w-[178px] -translate-y-1/2 items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                  isActive
                    ? "border-brand/60 bg-background shadow-md ring-2 ring-brand/15"
                    : "border-border bg-background/85 hover:border-foreground/25"
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                    isActive
                      ? "border-brand/40 bg-brand/10 text-brand"
                      : "border-border bg-card text-muted-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-foreground">
                    {node.label}
                  </span>
                  <span className="block truncate font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {node.role}
                  </span>
                </span>
              </button>
            );
          })}

          {/* Center core hub node */}
          <div className="absolute left-1/2 top-1/2 flex h-[126px] w-[126px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-2xl border border-brand/50 bg-background text-center shadow-lg">
            {!prefersReduced && (
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-3xl border border-brand/25"
                animate={{ scale: [1, 1.07, 1], opacity: [0.55, 0.15, 0.55] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
            <span className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-brand/15 text-brand">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold text-foreground">{coreLabel}</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              {coreSubtitle}
            </span>
          </div>

          {/* Right spoke nodes */}
          {rightNodes.map((node, index) => {
            const Icon = ICON_MAP[node.iconKey];
            const isActive = activeId === node.id;
            const topPct = (RIGHT_Y[index] / 350) * 100;
            return (
              <button
                key={node.id}
                type="button"
                onMouseEnter={() => setActiveId(node.id)}
                onFocus={() => setActiveId(node.id)}
                onClick={() => setActiveId(node.id)}
                style={{ top: `${topPct}%` }}
                className={`absolute right-2 flex w-[178px] -translate-y-1/2 items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                  isActive
                    ? "border-brand/60 bg-background shadow-md ring-2 ring-brand/15"
                    : "border-border bg-background/85 hover:border-foreground/25"
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                    isActive
                      ? "border-brand/40 bg-brand/10 text-brand"
                      : "border-border bg-card text-muted-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-foreground">
                    {node.label}
                  </span>
                  <span className="block truncate font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {node.role}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile stacked fallback grid */}
      <div className="grid grid-cols-2 gap-2.5 md:hidden">
        {nodes.map((node) => {
          const Icon = ICON_MAP[node.iconKey];
          const isActive = activeId === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveId(node.id)}
              className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                isActive ? "border-brand/60 bg-brand/10" : "border-border bg-background/70"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              <span className="min-w-0 truncate text-xs font-medium text-foreground">
                {node.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active integration detail readout */}
      {activeNode && (
        <motion.div
          key={activeNode.id}
          initial={prefersReduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mx-auto mt-6 flex max-w-2xl flex-col gap-1.5 rounded-xl border border-border bg-background/80 px-4 py-3 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left"
        >
          <div className="flex items-center justify-center gap-2 sm:justify-start">
            <span className="h-2 w-2 rounded-full bg-brand" />
            <span className="text-sm font-semibold text-foreground">{activeNode.label}</span>
            <span className="font-mono text-[11px] text-muted-foreground">
              {activeNode.role}
            </span>
          </div>
          <p className="text-xs text-muted-foreground sm:max-w-md">{activeNode.detail}</p>
        </motion.div>
      )}
    </section>
  );
}

export default CurvedIntegrationFlow;
