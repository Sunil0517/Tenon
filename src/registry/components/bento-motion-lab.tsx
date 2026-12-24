"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import {
  Command,
  Layers,
  Radio,
  RefreshCw,
  ShieldCheck,
  Sliders,
  TrendingUp,
} from "lucide-react";

export interface BentoMotionLabProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  stackCards?: Array<{ tag: string; title: string; meta: string }>;
  toggleItems?: Array<{ id: string; label: string; description: string; defaultOn: boolean }>;
  className?: string;
}

const DEFAULT_STACK = [
  { tag: "Release v4.2", title: "Adaptive edge routing", meta: "Deployed 4m ago" },
  { tag: "Release v4.1", title: "Scoped token preview", meta: "Deployed 2d ago" },
  { tag: "Release v4.0", title: "Zero-downtime snapshots", meta: "Deployed 6d ago" },
];

const DEFAULT_TOGGLES = [
  {
    id: "preview-links",
    label: "Preview links",
    description: "Auto-comment on open PRs",
    defaultOn: true,
  },
  {
    id: "edge-cache",
    label: "Edge caching",
    description: "Stale-while-revalidate 60s",
    defaultOn: true,
  },
  {
    id: "strict-csp",
    label: "Strict CSP",
    description: "Enforce nonce headers",
    defaultOn: false,
  },
];

const METRIC_SERIES: Record<"7D" | "30D" | "90D", { value: string; delta: string; bars: number[] }> = {
  "7D": {
    value: "148.4k",
    delta: "+12.8%",
    bars: [38, 52, 47, 68, 72, 64, 88],
  },
  "30D": {
    value: "612.9k",
    delta: "+24.1%",
    bars: [44, 58, 54, 71, 82, 76, 94],
  },
  "90D": {
    value: "1.84M",
    delta: "+39.5%",
    bars: [28, 39, 51, 63, 74, 86, 98],
  },
};

export function BentoMotionLab({
  eyebrow = "Interactive Bento",
  heading = "Micro-interactions tuned for real utility.",
  description = "Explore each tile directly: fan the release stack, toggle policy flags, inspect live radar pulses, or switch telemetry windows.",
  stackCards = DEFAULT_STACK,
  toggleItems = DEFAULT_TOGGLES,
  className = "",
}: BentoMotionLabProps) {
  const [stackHovered, setStackHovered] = useState(false);
  const [activeCardIdx, setActiveCardIdx] = useState(0);
  const [toggles, setToggles] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(toggleItems.map((item) => [item.id, item.defaultOn]))
  );
  const [radarActive, setRadarActive] = useState(true);
  const [period, setPeriod] = useState<"7D" | "30D" | "90D">("30D");
  const [pressedKey, setPressedKey] = useState<string | null>(null);

  const enabledCount = Object.values(toggles).filter(Boolean).length;
  const activeSeries = METRIC_SERIES[period];

  const handleToggle = (id: string) => {
    setToggles((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const cycleStack = () => {
    setActiveCardIdx((prev) => (prev + 1) % stackCards.length);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="bento-motion-lab-heading"
        className={`w-full bg-background py-16 text-foreground md:py-24 ${className}`}
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
              {eyebrow}
            </p>
            <h2
              id="bento-motion-lab-heading"
              className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
              {description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {/* 1. Spring Card Stack */}
            <article
              onMouseEnter={() => setStackHovered(true)}
              onMouseLeave={() => setStackHovered(false)}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 md:col-span-2"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                    <Layers className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                    Spring Stack
                  </div>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-card-foreground">
                    Layered release history
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Hover to fan the stack or cycle the front snapshot.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={cycleStack}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Cycle
                </button>
              </div>

              <div className="relative mt-8 h-44 w-full">
                {stackCards.map((card, rawIdx) => {
                  const order = (rawIdx - activeCardIdx + stackCards.length) % stackCards.length;
                  const spreadX = stackHovered ? order * 24 : order * 8;
                  const spreadY = stackHovered ? order * -14 : order * 10;
                  const rotate = stackHovered ? (order - 1) * 2.4 : order * 0.8;
                  const scale = 1 - order * 0.045;
                  const zIndex = stackCards.length - order;

                  return (
                    <motion.button
                      key={card.tag}
                      type="button"
                      onClick={cycleStack}
                      animate={{
                        x: spreadX,
                        y: spreadY,
                        rotate,
                        scale,
                        opacity: order === 0 ? 1 : 0.86 - order * 0.14,
                      }}
                      transition={{ type: "spring", stiffness: 280, damping: 24 }}
                      style={{ zIndex }}
                      className="absolute inset-x-0 bottom-0 flex w-[calc(100%-3.5rem)] flex-col justify-between rounded-xl border border-border bg-background p-5 text-left shadow-sm transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-brand/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-brand">
                          {card.tag}
                        </span>
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {card.meta}
                        </span>
                      </div>
                      <p className="mt-5 text-base font-semibold tracking-tight text-foreground">
                        {card.title}
                      </p>
                      <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                        <span>Verified across all routing zones</span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </article>

            {/* 2. Live Toggle Switches */}
            <article className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                    <Sliders className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                    Policy Flags
                  </div>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-card-foreground">
                    Runtime controls
                  </h3>
                </div>
                <span className="rounded-full bg-muted px-2.5 py-1 font-mono text-[11px] font-medium tabular-nums text-foreground">
                  {enabledCount}/{toggleItems.length} on
                </span>
              </div>

              <div className="mt-6 space-y-3">
                {toggleItems.map((item) => {
                  const isOn = Boolean(toggles[item.id]);
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/40 px-3.5 py-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-card-foreground">{item.label}</p>
                        <p className="truncate text-xs text-muted-foreground">{item.description}</p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={isOn}
                        aria-label={`Toggle ${item.label}`}
                        onClick={() => handleToggle(item.id)}
                        className={`relative flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                          isOn ? "bg-brand" : "bg-border"
                        }`}
                      >
                        <motion.span
                          layout
                          transition={{ type: "spring", stiffness: 520, damping: 32 }}
                          className={`h-5 w-5 rounded-full bg-card shadow-xs ${
                            isOn ? "ml-auto" : "mr-auto"
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>
            </article>

            {/* 3. Pulsing Status Radar */}
            <article className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                    <Radio className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                    Edge Radar
                  </div>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-card-foreground">
                    Health telemetry
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setRadarActive((v) => !v)}
                  className="rounded-full border border-border bg-muted/60 px-2.5 py-1 font-mono text-[11px] font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {radarActive ? "Pause" : "Resume"}
                </button>
              </div>

              <div className="relative my-6 flex h-36 items-center justify-center overflow-hidden rounded-xl border border-border bg-muted/35">
                <div className="absolute h-28 w-28 rounded-full border border-border/80" />
                <div className="absolute h-16 w-16 rounded-full border border-border/80" />
                {radarActive && (
                  <>
                    <motion.span
                      aria-hidden="true"
                      className="absolute h-6 w-6 rounded-full border border-brand/70"
                      initial={{ scale: 0.9, opacity: 0.8 }}
                      animate={{ scale: 4.5, opacity: 0 }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
                    />
                    <motion.span
                      aria-hidden="true"
                      className="absolute h-6 w-6 rounded-full border border-brand/50"
                      initial={{ scale: 0.9, opacity: 0.7 }}
                      animate={{ scale: 4.5, opacity: 0 }}
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        delay: 1.3,
                        ease: "easeOut",
                      }}
                    />
                  </>
                )}
                <span className="relative flex h-3.5 w-3.5 items-center justify-center rounded-full bg-brand shadow-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-foreground" />
                </span>
              </div>

              <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                <span>{radarActive ? "Scanning 38 regions" : "Radar paused"}</span>
                <span className="tabular-nums text-foreground">24 ms avg</span>
              </div>
            </article>

            {/* 4. Subtle Metric Sweep */}
            <article className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                    <TrendingUp className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                    Metric Sweep
                  </div>
                  <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums text-card-foreground">
                    {activeSeries.value}
                  </p>
                </div>
                <div
                  role="tablist"
                  aria-label="Metric time range"
                  className="inline-flex rounded-lg border border-border bg-muted/50 p-0.5"
                >
                  {(["7D", "30D", "90D"] as const).map((windowKey) => {
                    const selected = period === windowKey;
                    return (
                      <button
                        key={windowKey}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setPeriod(windowKey)}
                        className={`rounded-md px-2 py-1 font-mono text-[10px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                          selected
                            ? "bg-card text-foreground shadow-xs"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {windowKey}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex h-28 items-end gap-2">
                {activeSeries.bars.map((heightPct, idx) => (
                  <div key={idx} className="flex h-full flex-1 items-end">
                    <motion.div
                      initial={false}
                      animate={{ height: `${heightPct}%` }}
                      transition={{
                        type: "spring",
                        stiffness: 240,
                        damping: 26,
                        delay: idx * 0.025,
                      }}
                      className={`w-full rounded-t-md ${
                        idx === activeSeries.bars.length - 1 ? "bg-brand" : "bg-foreground/20"
                      }`}
                    />
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span>Requests served</span>
                <span className="font-mono font-medium tabular-nums text-brand">
                  {activeSeries.delta}
                </span>
              </div>
            </article>

            {/* 5. Tactile Keycap Chord */}
            <article className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6">
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                  <Command className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  Tactile Input
                </div>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-card-foreground">
                  Quick palette keys
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Press any cap to preview its command target.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2.5">
                {[
                  { key: "⌘K", action: "Open command bar" },
                  { key: "G D", action: "Jump to deploys" },
                  { key: "⇧L", action: "Filter live logs" },
                ].map((item) => {
                  const active = pressedKey === item.key;
                  return (
                    <motion.button
                      key={item.key}
                      type="button"
                      whileTap={{ scale: 0.94, y: 2 }}
                      onClick={() => setPressedKey(item.key)}
                      className={`flex h-14 items-center justify-center rounded-xl border font-mono text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        active
                          ? "border-brand bg-brand/10 text-brand"
                          : "border-border bg-muted/50 text-foreground hover:bg-accent"
                      }`}
                    >
                      {item.key}
                    </motion.button>
                  );
                })}
              </div>

              <p className="mt-4 min-h-5 font-mono text-[11px] text-muted-foreground">
                {pressedKey
                  ? `Selected: ${
                      pressedKey === "⌘K"
                        ? "Open command bar"
                        : pressedKey === "G D"
                          ? "Jump to deploys"
                          : "Filter live logs"
                    }`
                  : "Tap a shortcut key above."}
              </p>
            </article>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default BentoMotionLab;
