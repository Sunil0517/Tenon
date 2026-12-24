"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  Code2,
  Copy,
  FileCode2,
  Terminal,
  Webhook,
  Zap,
} from "lucide-react";

export interface TerminalTabItem {
  id: string;
  label: string;
  filename: string;
  language: string;
  command: string;
  output?: string;
  icon: "cli" | "sdk" | "webhook" | "config";
  summary: string;
}

export interface TerminalHighlightItem {
  title: string;
  description: string;
}

export interface FeatureTerminalMatrixProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  tabs?: TerminalTabItem[];
  highlights?: TerminalHighlightItem[];
  className?: string;
}

const ICON_MAP: Record<TerminalTabItem["icon"], ReactNode> = {
  cli: <Terminal className="h-3.5 w-3.5" aria-hidden="true" />,
  sdk: <Code2 className="h-3.5 w-3.5" aria-hidden="true" />,
  webhook: <Webhook className="h-3.5 w-3.5" aria-hidden="true" />,
  config: <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />,
};

const DEFAULT_TABS: TerminalTabItem[] = [
  {
    id: "cli",
    label: "CLI Deploy",
    filename: "terminal",
    language: "bash",
    icon: "cli",
    summary: "Ship immutable previews or canary rollouts from a single command.",
    command: `npx tenon deploy --env production --canary 10

tenon check --verify-health --timeout 60s`,
    output: `✓ Built bundle in 4.2s (148 kB gzipped)
✓ Provisioned 32 edge regions
✓ Canary 10% healthy (p95: 38ms, errors: 0.00%)
→ Ready: https://app.example.dev`,
  },
  {
    id: "sdk",
    label: "TypeScript SDK",
    filename: "route.ts",
    language: "ts",
    icon: "sdk",
    summary: "Typed client helpers with automatic retries and request tracing.",
    command: `import { createClient } from "@acme/runtime";

const runtime = createClient({
  region: "auto",
  retries: 2,
});

const result = await runtime.flags.evaluate("checkout-v2", {
  workspaceId: "ws_01j8k2m",
  plan: "growth",
});`,
    output: `// Returns strictly typed evaluation object
{ enabled: true, variant: "compact", evaluatedInMs: 4 }`,
  },
  {
    id: "webhook",
    label: "REST Webhook",
    filename: "verify.sh",
    language: "bash",
    icon: "webhook",
    summary: "Signed JSON events delivered with exponential backoff guarantees.",
    command: `curl -X POST https://api.example.dev/v1/webhooks \\
  -H "Authorization: Bearer $API_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "url": "https://hooks.example.dev/deploys",
    "events": ["deploy.ready", "canary.rolled_back"]
  }'`,
    output: `HTTP/2 201 Created
{ "id": "wh_91a4c", "status": "active", "signing": "hmac-sha256" }`,
  },
  {
    id: "config",
    label: "Declarative Spec",
    filename: "runtime.json",
    language: "json",
    icon: "config",
    summary: "Version regions, headers, and alert rules right beside your code.",
    command: `{
  "regions": ["iad", "fra", "sin"],
  "routing": {
    "headers": [{ "key": "X-Frame-Options", "value": "DENY" }]
  },
  "rollback": {
    "maxErrorRate": 0.01,
    "windowSeconds": 60
  }
}`,
    output: `✓ Schema valid against runtime-v2.schema.json`,
  },
];

const DEFAULT_HIGHLIGHTS: TerminalHighlightItem[] = [
  {
    title: "Strict TypeScript contracts",
    description: "Zero hand-written request parsers; schemas stay synced with every release.",
  },
  {
    title: "Deterministic exit codes",
    description: "Script CI gates cleanly with structured JSON logs and explicit failure reasons.",
  },
  {
    title: "Cryptographic signing",
    description: "Every webhook payload carries timestamped HMAC-SHA256 verification headers.",
  },
  {
    title: "Local dry-run parity",
    description: "Test routing headers and rollback rules offline before touching remote clusters.",
  },
];

export function FeatureTerminalMatrix({
  eyebrow = "Developer Ergonomics",
  title = "Script every release cleanly from terminal or code",
  description = "Drop into the CLI, typed SDK, or declarative config—every workflow shares the same predictable contract and readable output.",
  tabs = DEFAULT_TABS,
  highlights = DEFAULT_HIGHLIGHTS,
  className = "",
}: FeatureTerminalMatrixProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeTab = tabs.find((tab) => tab.id === activeId) ?? tabs[0];
  if (!activeTab) return null;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(activeTab.command);
      setCopiedId(activeTab.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  }

  const isCopied = copiedId === activeTab.id;

  return (
    <section
      className={`bg-background text-foreground w-full py-20 sm:py-28 ${className}`}
      aria-labelledby="feature-terminal-matrix-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left copy + highlights */}
          <div className="lg:col-span-5">
            <p className="text-brand mb-3 text-xs font-semibold tracking-[0.14em] uppercase">
              {eyebrow}
            </p>
            <h2
              id="feature-terminal-matrix-heading"
              className="text-foreground text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              {title}
            </h2>
            <p className="text-muted-foreground mt-4 text-base leading-relaxed text-pretty">
              {description}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="border-border bg-card flex items-start gap-3.5 rounded-xl border p-4"
                >
                  <span className="bg-brand/10 text-brand mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg">
                    <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-foreground text-sm font-semibold">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right interactive terminal */}
          <div className="lg:col-span-7">
            <div className="border-border overflow-hidden rounded-2xl border bg-zinc-950 text-zinc-100 shadow-lg">
              {/* Tab strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900/90 px-3 py-2.5">
                <div
                  className="flex flex-wrap items-center gap-1"
                  role="tablist"
                  aria-label="Code examples"
                >
                  {tabs.map((tab) => {
                    const isActive = tab.id === activeTab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveId(tab.id)}
                        className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none ${
                          isActive
                            ? "text-white"
                            : "text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="terminal-tab-pill"
                            aria-hidden="true"
                            className="absolute inset-0 rounded-lg bg-zinc-800"
                            transition={{
                              duration: 0.24,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          />
                        ) : null}
                        <span className="relative z-10 inline-flex items-center gap-1.5">
                          {ICON_MAP[tab.icon]}
                          {tab.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800/80 px-2.5 py-1.5 text-[11px] font-medium text-zinc-200 transition-colors hover:bg-zinc-700"
                  aria-label={`Copy ${activeTab.label} snippet`}
                >
                  {isCopied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Meta bar */}
              <div className="flex items-center justify-between border-b border-zinc-800/70 px-5 py-2.5 text-[11px] text-zinc-400">
                <span className="font-mono">{activeTab.filename}</span>
                <span className="font-mono uppercase">{activeTab.language}</span>
              </div>

              {/* Code & output */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="p-5 sm:p-6"
                >
                  <pre className="overflow-x-auto font-mono text-[13px] leading-relaxed text-zinc-100">
                    <code>{activeTab.command}</code>
                  </pre>

                  {activeTab.output ? (
                    <div className="mt-5 border-t border-zinc-800 pt-4">
                      <p className="mb-2 font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
                        Output
                      </p>
                      <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-emerald-400/95">
                        <code>{activeTab.output}</code>
                      </pre>
                    </div>
                  ) : null}
                </motion.div>
              </AnimatePresence>

              <div className="border-t border-zinc-800 bg-zinc-900/60 px-5 py-3 text-xs text-zinc-400">
                {activeTab.summary}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeatureTerminalMatrix;
