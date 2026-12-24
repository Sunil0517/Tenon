"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Cpu,
  Database,
  Globe,
  KeyRound,
  Radar,
  Terminal,
} from "lucide-react";

export interface GlowFeatureCardItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  icon: "cpu" | "globe" | "database" | "key" | "radar" | "terminal";
}

export interface FeatureGlowCardGridProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  items?: GlowFeatureCardItem[];
  className?: string;
}

const ICON_MAP: Record<GlowFeatureCardItem["icon"], ReactNode> = {
  cpu: <Cpu className="h-5 w-5" aria-hidden="true" />,
  globe: <Globe className="h-5 w-5" aria-hidden="true" />,
  database: <Database className="h-5 w-5" aria-hidden="true" />,
  key: <KeyRound className="h-5 w-5" aria-hidden="true" />,
  radar: <Radar className="h-5 w-5" aria-hidden="true" />,
  terminal: <Terminal className="h-5 w-5" aria-hidden="true" />,
};

const DEFAULT_ITEMS: GlowFeatureCardItem[] = [
  {
    id: "compute-mesh",
    title: "Adaptive Compute Mesh",
    description:
      "Autoscale burst workloads horizontally within milliseconds while keeping idle baseline clusters near zero spend.",
    tag: "Runtime",
    icon: "cpu",
  },
  {
    id: "global-cache",
    title: "Regional State Replication",
    description:
      "Keep read-heavy configuration and session records warm across 32 edge regions with predictable tag-based invalidation.",
    tag: "Edge Network",
    icon: "globe",
  },
  {
    id: "query-safety",
    title: "Zero-Downtime Migrations",
    description:
      "Validate schema changes against shadow traffic and execute lock-free column transitions with instant rollback hooks.",
    tag: "Storage",
    icon: "database",
  },
  {
    id: "secret-vault",
    title: "Ephemeral Credentials",
    description:
      "Issue short-lived workload tokens scoped to exact routes so static long-lived API keys never touch deployment configs.",
    tag: "Identity",
    icon: "key",
  },
  {
    id: "anomaly-radar",
    title: "Regression Anomaly Radar",
    description:
      "Pinpoint the exact commit, route, or dependency behind latency spikes using automated baseline drift detection.",
    tag: "Observability",
    icon: "radar",
  },
  {
    id: "scriptable-cli",
    title: "Composable CLI Hooks",
    description:
      "Trigger builds, seed preview databases, and stream structured deploy logs straight from your terminal or CI runner.",
    tag: "Developer DX",
    icon: "terminal",
  },
];

function GlowCard({
  item,
  index,
  shouldReduceMotion,
}: {
  item: GlowFeatureCardItem;
  index: number;
  shouldReduceMotion: boolean | null;
}) {
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    setCoords({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    });
  }

  function handleMouseLeave() {
    setCoords((prev) => ({ ...prev, active: false }));
  }

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: shouldReduceMotion ? 0 : (index % 3) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        {
          "--glow-x": `${coords.x}px`,
          "--glow-y": `${coords.y}px`,
        } as React.CSSProperties
      }
      className="group bg-border/80 relative overflow-hidden rounded-2xl p-px transition-shadow duration-300 hover:shadow-lg hover:shadow-brand/5"
    >
      {/* Border spotlight layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background:
            "radial-gradient(280px circle at var(--glow-x) var(--glow-y), color-mix(in srgb, var(--brand) 70%, transparent), transparent 65%)",
        }}
      />

      {/* Card surface */}
      <div className="bg-card text-card-foreground relative flex h-full flex-col overflow-hidden rounded-[15px] p-7">
        {/* Soft inner radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: coords.active ? 1 : 0,
            background:
              "radial-gradient(240px circle at var(--glow-x) var(--glow-y), color-mix(in srgb, var(--brand) 9%, transparent), transparent 70%)",
          }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <span className="border-border bg-muted text-foreground inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors duration-200 group-hover:border-brand/40 group-hover:bg-brand/10 group-hover:text-brand">
            {ICON_MAP[item.icon]}
          </span>
          <span className="border-border bg-background/80 text-muted-foreground rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium tracking-wide">
            {item.tag}
          </span>
        </div>

        <h3 className="text-foreground relative z-10 mt-6 text-lg font-semibold tracking-tight">
          {item.title}
        </h3>
        <p className="text-muted-foreground relative z-10 mt-2.5 text-sm leading-relaxed">
          {item.description}
        </p>

        <div className="text-muted-foreground/80 relative z-10 mt-6 flex items-center gap-2 border-t border-border/70 pt-4 font-mono text-[11px] tracking-wider uppercase">
          <span
            aria-hidden="true"
            className="bg-brand/70 h-1.5 w-1.5 rounded-full transition-transform duration-200 group-hover:scale-125"
          />
          <span>Ready out of the box</span>
        </div>
      </div>
    </motion.div>
  );
}

export function FeatureGlowCardGrid({
  eyebrow = "Infrastructure Primitives",
  title = "Tactile precision under every production workload",
  description = "Move across the grid to inspect each core module. Cursor-tracked hairline illumination highlights focus cleanly across both light and dark canvases.",
  items = DEFAULT_ITEMS,
  className = "",
}: FeatureGlowCardGridProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className={`bg-background text-foreground w-full py-20 sm:py-28 ${className}`}
      aria-labelledby="feature-glow-card-grid-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-brand mb-3 text-xs font-semibold tracking-[0.14em] uppercase">
              {eyebrow}
            </p>
            <h2
              id="feature-glow-card-grid-heading"
              className="text-foreground text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              {title}
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-sm leading-relaxed sm:text-base">
            {description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <GlowCard
              key={item.id}
              item={item}
              index={index}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureGlowCardGrid;
