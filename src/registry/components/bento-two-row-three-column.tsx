import {
  Braces,
  Command,
  Globe,
  KeyRound,
  Palette,
  SlidersHorizontal,
} from "lucide-react";

export interface BentoCapabilityMeta {
  index: string;
  label: string;
  title: string;
  description: string;
}

export interface BentoTwoRowThreeColumnProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  items?: BentoCapabilityMeta[];
  className?: string;
}

const DEFAULT_ITEMS: BentoCapabilityMeta[] = [
  {
    index: "01",
    label: "Shortcuts",
    title: "Keyboard-first navigation",
    description: "Every table action, filter, and modal accepts predictable chord shortcuts.",
  },
  {
    index: "02",
    label: "Permissions",
    title: "Granular role matrices",
    description: "Scope read, write, and publish grants per workspace environment in seconds.",
  },
  {
    index: "03",
    label: "Latency",
    title: "Predictable edge budgets",
    description: "Strict regional ceilings surface regressions before users notice a stall.",
  },
  {
    index: "04",
    label: "Webhooks",
    title: "Signed event payloads",
    description: "HMAC-verified deliveries with automatic backoff and dead-letter replay.",
  },
  {
    index: "05",
    label: "Theming",
    title: "Semantic token parity",
    description: "Light and dark palettes stay locked to shared CSS custom properties.",
  },
  {
    index: "06",
    label: "Routing",
    title: "Multi-region failover",
    description: "Automatic health probes drain degraded pops and shift traffic seamlessly.",
  },
];

function MiniDiagram({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <div
          aria-hidden="true"
          className="flex items-center gap-2 rounded-xl border border-border bg-muted/45 p-3.5"
        >
          <span className="inline-flex h-7 items-center gap-1 rounded-md border border-border bg-card px-2 font-mono text-[11px] font-medium text-foreground shadow-xs">
            <Command className="h-3 w-3" />K
          </span>
          <span className="font-mono text-[10px] text-muted-foreground">then</span>
          <span className="inline-flex h-7 items-center rounded-md border border-border bg-card px-2.5 font-mono text-[11px] font-medium text-brand shadow-xs">
            deploy
          </span>
          <span className="ml-auto font-mono text-[10px] text-muted-foreground">12 ms</span>
        </div>
      );
    case 1:
      return (
        <div
          aria-hidden="true"
          className="space-y-2 rounded-xl border border-border bg-muted/45 p-3.5 font-mono text-[10px]"
        >
          {[
            { role: "Admin", read: true, write: true, deploy: true },
            { role: "Editor", read: true, write: true, deploy: false },
            { role: "Viewer", read: true, write: false, deploy: false },
          ].map((row) => (
            <div key={row.role} className="grid grid-cols-4 items-center gap-2">
              <span className="text-muted-foreground">{row.role}</span>
              {[row.read, row.write, row.deploy].map((allowed, idx) => (
                <span
                  key={idx}
                  className={`h-2 rounded-full ${
                    allowed ? "bg-brand" : "bg-border"
                  }`}
                />
              ))}
            </div>
          ))}
        </div>
      );
    case 2:
      return (
        <div
          aria-hidden="true"
          className="space-y-2.5 rounded-xl border border-border bg-muted/45 p-3.5"
        >
          {[
            { region: "fra-1", ms: "14 ms", width: "36%" },
            { region: "iad-1", ms: "21 ms", width: "54%" },
            { region: "hnd-1", ms: "31 ms", width: "76%" },
          ].map((bar) => (
            <div key={bar.region} className="flex items-center gap-2.5">
              <span className="w-10 font-mono text-[10px] text-muted-foreground">
                {bar.region}
              </span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-border">
                <div
                  className="h-full rounded-full bg-foreground/75"
                  style={{ width: bar.width }}
                />
              </div>
              <span className="w-10 text-right font-mono text-[10px] tabular-nums text-foreground">
                {bar.ms}
              </span>
            </div>
          ))}
        </div>
      );
    case 3:
      return (
        <div
          aria-hidden="true"
          className="rounded-xl border border-border bg-muted/45 p-3.5 font-mono text-[10px] leading-relaxed text-muted-foreground"
        >
          <div>
            <span className="text-brand">&quot;event&quot;</span>:{" "}
            <span className="text-foreground">&quot;release.promoted&quot;</span>,
          </div>
          <div>
            <span className="text-brand">&quot;region&quot;</span>:{" "}
            <span className="text-foreground">&quot;us-east-1&quot;</span>,
          </div>
          <div>
            <span className="text-brand">&quot;attempt&quot;</span>:{" "}
            <span className="text-foreground">1</span>
          </div>
        </div>
      );
    case 4:
      return (
        <div
          aria-hidden="true"
          className="grid grid-cols-5 gap-2 rounded-xl border border-border bg-muted/45 p-3.5"
        >
          <span className="h-8 rounded-md border border-border bg-background" />
          <span className="h-8 rounded-md border border-border bg-muted" />
          <span className="h-8 rounded-md border border-border bg-accent" />
          <span className="h-8 rounded-md bg-brand" />
          <span className="h-8 rounded-md bg-primary" />
        </div>
      );
    default:
      return (
        <div
          aria-hidden="true"
          className="flex items-center justify-between rounded-xl border border-border bg-muted/45 p-3.5 font-mono text-[10px]"
        >
          <span className="rounded border border-border bg-card px-2 py-1 text-foreground">
            us-west
          </span>
          <span className="h-px flex-1 bg-brand/60 mx-2" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand" />
          <span className="h-px flex-1 bg-border mx-2" />
          <span className="rounded border border-border bg-card px-2 py-1 text-muted-foreground">
            eu-central
          </span>
        </div>
      );
  }
}

function CapabilityIcon({ index }: { index: number }) {
  const cls = "h-4 w-4 text-muted-foreground";
  const icons = [
    <SlidersHorizontal key="0" className={cls} aria-hidden="true" />,
    <KeyRound key="1" className={cls} aria-hidden="true" />,
    <Globe key="2" className={cls} aria-hidden="true" />,
    <Braces key="3" className={cls} aria-hidden="true" />,
    <Palette key="4" className={cls} aria-hidden="true" />,
    <Globe key="5" className={cls} aria-hidden="true" />,
  ];
  return icons[index % icons.length];
}

export function BentoTwoRowThreeColumn({
  eyebrow = "Core Primitives",
  heading = "Six engineered capabilities on a hairline grid.",
  description = "Built with disciplined spacing, monospace metadata, and compact UI schematics that communicate function at a glance.",
  items = DEFAULT_ITEMS,
  className = "",
}: BentoTwoRowThreeColumnProps) {
  return (
    <section
      aria-labelledby="bento-3x2-heading"
      className={`w-full bg-background py-16 text-foreground md:py-24 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
            {eyebrow}
          </p>
          <h2
            id="bento-3x2-heading"
            className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-border">
          <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-3">
            {items.slice(0, 6).map((item, idx) => (
              <article
                key={item.index}
                className="flex flex-col justify-between gap-6 bg-card p-7 transition-colors duration-200 hover:bg-accent/40 lg:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                      {item.index} / {item.label}
                    </span>
                    <CapabilityIcon index={idx} />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-card-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                <MiniDiagram index={idx} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default BentoTwoRowThreeColumn;
