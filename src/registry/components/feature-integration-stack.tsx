"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Code2, Globe, Server, Webhook } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface IntegrationStackLayer {
  id: string;
  tier: string;
  title: string;
  subtitle: string;
  description: string;
  codeHint: string;
  capabilities: string[];
  icon: LucideIcon;
}

export interface FeatureIntegrationStackProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  layers?: IntegrationStackLayer[];
  className?: string;
}

const DEFAULT_LAYERS: IntegrationStackLayer[] = [
  {
    id: "edge-sync",
    tier: "Layer 04",
    title: "Edge Sync",
    subtitle: "Global state replication",
    description:
      "Distribute verified config snapshots and read caches across regional PoPs so client experiences respond in single-digit milliseconds.",
    codeHint: "sync.replicate({ regions: 'auto', ttl: '60s' })",
    capabilities: [
      "Instant surrogate-key cache invalidation",
      "Conflict-free snapshot rollouts",
      "Automatic regional health failover",
    ],
    icon: Globe,
  },
  {
    id: "webhooks",
    tier: "Layer 03",
    title: "Webhooks",
    subtitle: "Signed event delivery",
    description:
      "Stream real-time lifecycle triggers to Slack, billing systems, or internal workers with cryptographic signatures and replayable queues.",
    codeHint: "hooks.verify(payload, sig, secret)",
    capabilities: [
      "HMAC-SHA256 verification headers",
      "Exponential backoff with dead-letter recovery",
      "Per-endpoint payload filtering",
    ],
    icon: Webhook,
  },
  {
    id: "api",
    tier: "Layer 02",
    title: "Unified API",
    subtitle: "REST & GraphQL endpoints",
    description:
      "Query, mutate, and batch operational resources through predictable versioned endpoints backed by strict schema validation.",
    codeHint: "GET /v2/workspaces/{id}/events",
    capabilities: [
      "Cursor pagination with consistent ordering",
      "Idempotency keys on all write routes",
      "Scoped rate limits per workspace token",
    ],
    icon: Server,
  },
  {
    id: "sdk",
    tier: "Layer 01",
    title: "Typed SDK",
    subtitle: "Native runtime helpers",
    description:
      "Drop zero-boilerplate clients into TypeScript, Python, or Go apps with full autocomplete, retries, and edge runtime compatibility.",
    codeHint: "import { createClient } from 'platform-sdk'",
    capabilities: [
      "Strict end-to-end TypeScript inference",
      "Lightweight tree-shakeable core bundle",
      "Works across Node, Bun, and edge workers",
    ],
    icon: Code2,
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function FeatureIntegrationStack({
  eyebrow = "Developer Architecture",
  heading = "Four clean layers from SDK to edge",
  subheading = "Hover or select any card in the stack to peel back how requests, events, and replication fit together.",
  layers = DEFAULT_LAYERS,
  className = "",
}: FeatureIntegrationStackProps) {
  const prefersReducedMotion = useReducedMotion();
  const safeLayers = layers.length > 0 ? layers : DEFAULT_LAYERS;
  const [activeId, setActiveId] = React.useState<string>(safeLayers[0]?.id ?? "");
  const [isPeeling, setIsPeeling] = React.useState(false);

  const activeIndex = Math.max(
    0,
    safeLayers.findIndex((layer) => layer.id === activeId)
  );
  const activeLayer = safeLayers[activeIndex] ?? DEFAULT_LAYERS[0];
  const ActiveIcon = activeLayer.icon;

  return (
    <section
      className={`w-full bg-background py-20 text-foreground md:py-28 ${className}`.trim()}
      aria-label={heading}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 font-mono text-xs font-medium tracking-wider text-brand uppercase">
            {eyebrow}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {subheading}
          </p>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Interactive Layered Stack */}
          <div
            className="flex flex-col gap-3 lg:col-span-6"
            onMouseEnter={() => setIsPeeling(true)}
            onMouseLeave={() => setIsPeeling(false)}
          >
            {safeLayers.map((layer, index) => {
              const Icon = layer.icon;
              const isSelected = layer.id === activeId;
              const depthOffset = isPeeling ? index * 4 : 0;
              const verticalLift = isSelected ? -6 : isPeeling ? (index - activeIndex) * 4 : 0;

              return (
                <motion.button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveId(layer.id)}
                  onFocus={() => setActiveId(layer.id)}
                  aria-pressed={isSelected}
                  initial={false}
                  animate={
                    prefersReducedMotion
                      ? { x: 0, y: 0 }
                      : {
                          x: isSelected ? 12 : depthOffset,
                          y: verticalLift,
                        }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 280, damping: 26 }
                  }
                  className={`group relative flex w-full items-center justify-between gap-4 rounded-2xl border p-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isSelected
                      ? "border-brand bg-card shadow-md"
                      : "border-border bg-card/85 hover:border-foreground/25 hover:bg-card"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        isSelected
                          ? "border-brand/30 bg-accent text-brand"
                          : "border-border bg-secondary text-muted-foreground group-hover:text-foreground"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                        {layer.tier}
                      </p>
                      <h3 className="text-base font-semibold text-foreground">
                        {layer.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">{layer.subtitle}</p>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors ${
                      isSelected
                        ? "bg-brand text-brand-foreground"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {isSelected ? "Active" : `0${safeLayers.length - index}`}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Live Layer Inspector Panel */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-border bg-card p-7 shadow-sm sm:p-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLayer.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.22, ease: EASE_OUT }
                  }
                >
                  <div className="flex items-center gap-3 border-b border-border pb-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-brand">
                      <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] font-medium tracking-wider text-brand uppercase">
                        {activeLayer.tier}
                      </p>
                      <h3 className="text-xl font-semibold tracking-tight text-foreground">
                        {activeLayer.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {activeLayer.description}
                  </p>

                  {/* Code Hint Strip */}
                  <div className="mt-6 overflow-x-auto rounded-xl border border-border bg-muted/60 px-4 py-3">
                    <code className="font-mono text-xs text-foreground whitespace-nowrap">
                      {activeLayer.codeHint}
                    </code>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {activeLayer.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm text-foreground"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeatureIntegrationStack;
