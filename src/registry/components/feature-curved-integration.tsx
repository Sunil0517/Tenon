"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Check,
  Database,
  GitBranch,
  Layers,
  MessageSquare,
  Send,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface CurvedIntegrationNode {
  id: string;
  label: string;
  category: string;
  detail: string;
  icon: LucideIcon;
}

export interface FeatureCurvedIntegrationProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  benefits?: string[];
  hubLabel?: string;
  hubSublabel?: string;
  nodes?: CurvedIntegrationNode[];
  className?: string;
}

const DEFAULT_BENEFITS = [
  "Bi-directional sync with automatic conflict resolution",
  "Signed webhooks with configurable retry backoff",
  "Field-level mapping without writing cron scripts",
];

const DEFAULT_NODES: CurvedIntegrationNode[] = [
  {
    id: "git",
    label: "Repositories",
    category: "Source",
    detail: "Links commits, pull requests, and release tags to live features.",
    icon: GitBranch,
  },
  {
    id: "data",
    label: "Warehouse",
    category: "Storage",
    detail: "Streams clean event rows into analytics tables every minute.",
    icon: Database,
  },
  {
    id: "chat",
    label: "Team Chat",
    category: "Alerts",
    detail: "Routes approvals and incident summaries straight to active channels.",
    icon: MessageSquare,
  },
  {
    id: "mail",
    label: "Lifecycle Mail",
    category: "Messaging",
    detail: "Triggers contextual onboarding updates from verified user events.",
    icon: Send,
  },
  {
    id: "auth",
    label: "Identity Vault",
    category: "Security",
    detail: "Mirrors workspace groups and revokes access instantaneously.",
    icon: ShieldCheck,
  },
];

const SPOKE_PATHS = [
  "M 84 62 C 190 62, 224 205, 344 205",
  "M 84 134 C 180 134, 224 205, 344 205",
  "M 84 205 C 185 205, 240 205, 344 205",
  "M 84 276 C 180 276, 224 205, 344 205",
  "M 84 348 C 190 348, 224 205, 344 205",
];

const SPOKE_Y_PCT = [15.1, 32.7, 50, 67.3, 84.9];

export function FeatureCurvedIntegration({
  eyebrow = "Connected Stack",
  heading = "Plug directly into the tools your team trusts",
  description = "Keep source control, data warehouses, messaging, and identity aligned through a single resilient event hub—no brittle middleware required.",
  benefits = DEFAULT_BENEFITS,
  hubLabel = "Core Hub",
  hubSublabel = "Unified event bus",
  nodes = DEFAULT_NODES,
  className = "",
}: FeatureCurvedIntegrationProps) {
  const prefersReducedMotion = useReducedMotion();
  const safeNodes = nodes.length >= 5 ? nodes.slice(0, 5) : DEFAULT_NODES;
  const [hoveredId, setHoveredId] = React.useState<string>(safeNodes[2]?.id ?? "chat");

  const activeNode = safeNodes.find((n) => n.id === hoveredId) ?? safeNodes[0];

  return (
    <section
      className={`w-full bg-background py-20 text-foreground md:py-28 ${className}`.trim()}
      aria-label={heading}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative + Checklist */}
          <div className="lg:col-span-5">
            <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-brand uppercase">
              {eyebrow}
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {description}
            </p>

            <ul className="mt-8 space-y-4">
              {benefits.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-brand">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-relaxed text-foreground sm:text-[15px]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-xl border border-border bg-card p-4">
              <p className="font-mono text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                Selected Connector · {activeNode.category}
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                {activeNode.label}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{activeNode.detail}</p>
            </div>
          </div>

          {/* Right Curved SVG Spoke Diagram */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
              <div className="relative mx-auto h-[380px] w-full max-w-[520px] sm:h-[410px]">
                {/* SVG Curves */}
                <svg
                  viewBox="0 0 460 410"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  {SPOKE_PATHS.map((d, index) => {
                    const node = safeNodes[index];
                    const isActive = node?.id === hoveredId;
                    return (
                      <g key={node?.id ?? index}>
                        <path
                          d={d}
                          fill="none"
                          stroke={isActive ? "var(--brand)" : "var(--border)"}
                          strokeWidth={isActive ? 2.25 : 1.5}
                          strokeLinecap="round"
                          className="transition-colors duration-200"
                        />
                        {!prefersReducedMotion && (
                          <motion.path
                            d={d}
                            fill="none"
                            stroke="var(--brand)"
                            strokeWidth={isActive ? 2.5 : 1.5}
                            strokeLinecap="round"
                            strokeDasharray="6 14"
                            initial={{ strokeDashoffset: 40 }}
                            animate={{ strokeDashoffset: 0 }}
                            transition={{
                              duration: isActive ? 1.1 : 2.6,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                            opacity={isActive ? 0.95 : 0.35}
                          />
                        )}
                      </g>
                    );
                  })}
                </svg>

                {/* 5 Static Tool Icon Nodes (Left Column) */}
                {safeNodes.map((node, index) => {
                  const Icon = node.icon;
                  const isActive = node.id === hoveredId;
                  const topPct = SPOKE_Y_PCT[index] ?? 50;

                  return (
                    <button
                      key={node.id}
                      type="button"
                      onMouseEnter={() => setHoveredId(node.id)}
                      onFocus={() => setHoveredId(node.id)}
                      onClick={() => setHoveredId(node.id)}
                      aria-pressed={isActive}
                      style={{ top: `${topPct}%`, transform: "translateY(-50%)" }}
                      className={`absolute left-0 z-10 flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-3.5 ${
                        isActive
                          ? "border-brand bg-background text-foreground shadow-sm"
                          : "border-border bg-background/90 text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          isActive
                            ? "bg-accent text-brand"
                            : "bg-secondary text-muted-foreground"
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="hidden text-xs font-medium whitespace-nowrap sm:inline">
                        {node.label}
                      </span>
                    </button>
                  );
                })}

                {/* Central Core Hub (Right Focal Point) */}
                <div
                  className="absolute right-1 z-10 flex flex-col items-center sm:right-4"
                  style={{ top: "50%", transform: "translateY(-50%)" }}
                >
                  <div className="relative flex h-28 w-28 flex-col items-center justify-center rounded-2xl border border-brand/40 bg-background p-3 text-center shadow-sm sm:h-32 sm:w-32">
                    {!prefersReducedMotion && (
                      <motion.span
                        className="pointer-events-none absolute -inset-2 rounded-[20px] border border-brand/25"
                        aria-hidden="true"
                        animate={{ scale: [1, 1.07, 1], opacity: [0.55, 0.15, 0.55] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      />
                    )}
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-brand-foreground">
                      <Layers className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold text-foreground sm:text-sm">
                      {hubLabel}
                    </span>
                    <span className="mt-0.5 text-[10px] text-muted-foreground">
                      {hubSublabel}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeatureCurvedIntegration;
