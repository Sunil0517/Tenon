"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Activity, Bell, CheckCircle2, GitPullRequest, ShieldAlert } from "lucide-react";

export interface SignalNode {
  id: string;
  stage: string;
  title: string;
  latency: string;
  detail: string;
}

export interface FeatureSignalFlowProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  nodes?: SignalNode[];
  className?: string;
}

const DEFAULT_NODES: SignalNode[] = [
  { id: "ingest", stage: "01 · Ingest", title: "Event Captured", latency: "4 ms", detail: "Structured payload verified at edge POP." },
  { id: "analyze", stage: "02 · Analyze", title: "Anomaly Check", latency: "11 ms", detail: "Rolling p95 thresholds evaluated inline." },
  { id: "route", stage: "03 · Route", title: "Smart Dispatch", latency: "6 ms", detail: "Escalated only to impacted service owners." },
  { id: "resolve", stage: "04 · Resolve", title: "Audit Logged", latency: "3 ms", detail: "Timeline sealed with replay metadata." },
];

export function FeatureSignalFlow({
  eyebrow = "Real-Time Signal Flow",
  heading = "From raw event to routed action in under 25ms",
  description = "Watch every telemetry signal move cleanly through ingestion, threshold analysis, smart dispatch, and immutable audit logging.",
  nodes = DEFAULT_NODES,
  className = "",
}: FeatureSignalFlowProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const icons = [Activity, ShieldAlert, Bell, CheckCircle2];

  return (
    <section className={`w-full bg-background py-20 text-foreground sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {description}
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
            <GitPullRequest className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            End-to-end: 24 ms p50
          </span>
        </div>

        <div className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-8 right-8 top-12 hidden h-px bg-border lg:block"
          />
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute top-[47px] hidden h-0.5 w-16 rounded-full bg-gradient-to-r from-transparent via-brand to-transparent lg:block"
              initial={{ left: "6%" }}
              animate={{ left: "88%" }}
              transition={{ repeat: Infinity, duration: 2.8, ease: "linear" }}
            />
          )}

          {nodes.map((node, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.article
                key={node.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={
                  prefersReduced ? { duration: 0.01 } : { duration: 0.45, delay: idx * 0.08 }
                }
                className="relative z-10 rounded-2xl border border-border bg-card p-6 shadow-xs transition-colors hover:border-brand/40"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] tabular-nums text-foreground">
                    {node.latency}
                  </span>
                </div>
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  {node.stage}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-card-foreground">{node.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {node.detail}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeatureSignalFlow;
