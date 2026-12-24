import React from "react";
import { Activity, CheckCircle2, Globe } from "lucide-react";

export type ServiceStatus = "operational" | "degraded" | "maintenance";

export interface SignalServiceRow {
  id: string;
  name: string;
  region: string;
  status: ServiceStatus;
  p95Latency: string;
  uptime: string;
  sparkline: number[];
}

export interface LatencyPercentile {
  label: string;
  value: string;
  delta: string;
}

export interface UptimeDaySegment {
  day: string;
  status: ServiceStatus;
}

export interface StatsSignalBoardProps {
  eyebrow?: string;
  title?: string;
  statusLabel?: string;
  regionLabel?: string;
  lastUpdated?: string;
  percentiles?: LatencyPercentile[];
  services?: SignalServiceRow[];
  uptimeHistory?: UptimeDaySegment[];
  className?: string;
}

const DEFAULT_PERCENTILES: LatencyPercentile[] = [
  { label: "p50 latency", value: "14.2ms", delta: "-1.8ms" },
  { label: "p95 latency", value: "42.6ms", delta: "-4.1ms" },
  { label: "p99 latency", value: "88.4ms", delta: "+2.3ms" },
  { label: "Error rate", value: "0.02%", delta: "-0.01%" },
];

const DEFAULT_SERVICES: SignalServiceRow[] = [
  {
    id: "gateway",
    name: "API Gateway",
    region: "global-anycast",
    status: "operational",
    p95Latency: "29ms",
    uptime: "99.99%",
    sparkline: [28, 32, 30, 35, 31, 29, 27, 30, 26, 28, 25, 29],
  },
  {
    id: "edge-workers",
    name: "Edge Compute",
    region: "38 PoPs",
    status: "operational",
    p95Latency: "19ms",
    uptime: "99.98%",
    sparkline: [24, 22, 23, 21, 20, 22, 19, 21, 18, 20, 19, 19],
  },
  {
    id: "event-stream",
    name: "Event Pipeline",
    region: "us-east / eu-west",
    status: "degraded",
    p95Latency: "74ms",
    uptime: "99.89%",
    sparkline: [36, 39, 44, 52, 68, 79, 86, 75, 72, 78, 76, 74],
  },
  {
    id: "ledger-db",
    name: "Core Database",
    region: "multi-az",
    status: "operational",
    p95Latency: "11ms",
    uptime: "100.0%",
    sparkline: [12, 11, 13, 12, 11, 10, 11, 12, 11, 10, 11, 11],
  },
  {
    id: "auth-sso",
    name: "Auth & SSO",
    region: "global-replica",
    status: "operational",
    p95Latency: "34ms",
    uptime: "99.99%",
    sparkline: [38, 36, 35, 37, 34, 33, 36, 34, 35, 33, 34, 34],
  },
];

const DEFAULT_UPTIME_HISTORY: UptimeDaySegment[] = Array.from({ length: 42 }, (_, idx) => {
  const daysAgo = 42 - idx;
  const status: ServiceStatus = idx === 28 ? "degraded" : "operational";
  return {
    day: `${daysAgo}d ago`,
    status,
  };
});

const STATUS_DOT: Record<ServiceStatus, string> = {
  operational: "bg-emerald-500",
  degraded: "bg-amber-500",
  maintenance: "bg-brand",
};

const STATUS_BAR: Record<ServiceStatus, string> = {
  operational: "bg-emerald-500/85 hover:bg-emerald-500",
  degraded: "bg-amber-500/90 hover:bg-amber-500",
  maintenance: "bg-brand/85 hover:bg-brand",
};

const STATUS_TEXT: Record<ServiceStatus, string> = {
  operational: "Operational",
  degraded: "Elevated latency",
  maintenance: "Maintenance",
};

function Sparkline({ data, status }: { data: number[]; status: ServiceStatus }) {
  const width = 104;
  const height = 28;
  const pad = 2;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = Math.max(max - min, 1);

  const coords = data.map((value, idx) => {
    const x =
      data.length <= 1 ? width / 2 : pad + (idx / (data.length - 1)) * (width - pad * 2);
    const y = pad + (1 - (value - min) / span) * (height - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const linePoints = coords.join(" ");
  const areaPoints = `${pad},${height - pad} ${linePoints} ${width - pad},${height - pad}`;
  const strokeClass =
    status === "degraded"
      ? "stroke-amber-500"
      : status === "maintenance"
        ? "stroke-brand"
        : "stroke-emerald-500";
  const fillClass =
    status === "degraded"
      ? "fill-amber-500/12"
      : status === "maintenance"
        ? "fill-brand/12"
        : "fill-emerald-500/12";

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="h-7 w-[104px] shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <polygon points={areaPoints} className={fillClass} />
      <polyline
        points={linePoints}
        fill="none"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={strokeClass}
      />
    </svg>
  );
}

export function StatsSignalBoard({
  eyebrow = "System Telemetry",
  title = "Real-time operational posture",
  statusLabel = "All core systems operational",
  regionLabel = "38 edge regions",
  lastUpdated = "Snapshot · 12s ago",
  percentiles = DEFAULT_PERCENTILES,
  services = DEFAULT_SERVICES,
  uptimeHistory = DEFAULT_UPTIME_HISTORY,
  className = "",
}: StatsSignalBoardProps) {
  return (
    <section className={`w-full bg-background py-16 text-foreground sm:py-24 ${className}`.trim()}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-brand">
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              {eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {title}
            </h2>
          </div>

          <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500/60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {statusLabel}
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          {/* Meta bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/35 px-5 py-3 text-xs text-muted-foreground sm:px-6">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                {regionLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                {services.length} services monitored
              </span>
            </div>
            <span className="font-mono tabular-nums">{lastUpdated}</span>
          </div>

          {/* Latency percentiles strip */}
          <div className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
            {percentiles.map((metric) => (
              <div key={metric.label} className="bg-card px-5 py-5 sm:px-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  {metric.label}
                </p>
                <div className="mt-2 flex items-baseline gap-2.5">
                  <span className="text-2xl font-semibold tracking-tight text-foreground tabular-nums sm:text-3xl">
                    {metric.value}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {metric.delta}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Service rows */}
          <div className="divide-y divide-border border-t border-border">
            {services.map((service) => (
              <div
                key={service.id}
                className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-muted/30 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    role="img"
                    className={`h-2 w-2 shrink-0 rounded-full ${STATUS_DOT[service.status]}`}
                    title={STATUS_TEXT[service.status]}
                    aria-label={STATUS_TEXT[service.status]}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      {service.name}
                    </p>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      {service.region}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-6 pl-5 sm:justify-end sm:pl-0">
                  <Sparkline data={service.sparkline} status={service.status} />
                  <div className="flex items-center gap-5 font-mono text-xs tabular-nums">
                    <span className="w-12 text-right text-muted-foreground">
                      {service.p95Latency}
                    </span>
                    <span className="w-14 text-right font-medium text-foreground">
                      {service.uptime}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 42-day segmented uptime strip */}
          <div className="border-t border-border bg-muted/25 px-5 py-4 sm:px-6">
            <div className="mb-2.5 flex items-center justify-between text-[11px] text-muted-foreground">
              <span>{uptimeHistory.length} days ago</span>
              <span className="font-mono font-medium text-foreground tabular-nums">
                99.97% composite uptime
              </span>
              <span>Today</span>
            </div>
            <div
              className="flex items-center gap-[3px]"
              role="img"
              aria-label={`Uptime history over the last ${uptimeHistory.length} days`}
            >
              {uptimeHistory.map((segment, idx) => (
                <span
                  key={`${segment.day}-${idx}`}
                  title={`${segment.day}: ${STATUS_TEXT[segment.status]}`}
                  className={`h-6 flex-1 rounded-[2px] transition-colors ${STATUS_BAR[segment.status]}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StatsSignalBoard;
