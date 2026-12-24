"use client";

import { useId, useState } from "react";
import type { MouseEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export type TileCategory = "Data" | "Security" | "Workflows";

export interface IntegrationTileItem {
  id: string;
  name: string;
  logoSrc: string;
  logoAlt: string;
  category: TileCategory;
  connectionType: string;
  description: string;
  href?: string;
}

export interface LogosIntegrationTilesProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  items?: IntegrationTileItem[];
  className?: string;
}

const FILTER_OPTIONS: ReadonlyArray<"All" | TileCategory> = [
  "All",
  "Workflows",
  "Data",
  "Security",
];

const DEFAULT_ITEMS: IntegrationTileItem[] = [
  {
    id: "kestrel",
    name: "Kestrel",
    logoSrc: "/media/logos/kestrel.svg",
    logoAlt: "Kestrel",
    category: "Workflows",
    connectionType: "Two-way sync",
    description:
      "Trigger automated rollouts and release checks the moment a milestone closes.",
    href: "#integration-kestrel",
  },
  {
    id: "ledgerly",
    name: "Ledgerly",
    logoSrc: "/media/logos/ledgerly.svg",
    logoAlt: "Ledgerly",
    category: "Data",
    connectionType: "Event stream",
    description:
      "Stream metered usage records into invoicing pipelines with idempotent retries.",
    href: "#integration-ledgerly",
  },
  {
    id: "gridline",
    name: "Gridline",
    logoSrc: "/media/logos/gridline.svg",
    logoAlt: "Gridline",
    category: "Workflows",
    connectionType: "Native app",
    description:
      "Attach build previews, bundle diffs, and test summaries directly to pull requests.",
    href: "#integration-gridline",
  },
  {
    id: "quarry",
    name: "Quarry",
    logoSrc: "/media/logos/quarry.svg",
    logoAlt: "Quarry",
    category: "Data",
    connectionType: "Scheduled export",
    description:
      "Mirror structured snapshots into partitioned tables on hourly or daily intervals.",
    href: "#integration-quarry",
  },
  {
    id: "harbor",
    name: "Harbor",
    logoSrc: "/media/logos/harbor.svg",
    logoAlt: "Harbor",
    category: "Security",
    connectionType: "SAML / SCIM",
    description:
      "Keep workspace permissions, team groups, and deprovisioning rules strictly aligned.",
    href: "#integration-harbor",
  },
  {
    id: "anvil",
    name: "Anvil",
    logoSrc: "/media/logos/anvil.svg",
    logoAlt: "Anvil",
    category: "Security",
    connectionType: "Signed vault",
    description:
      "Rotate API credentials and webhook signing secrets without interrupting active jobs.",
    href: "#integration-anvil",
  },
];

function SpotlightTile({
  item,
  reduceMotion,
}: {
  item: IntegrationTileItem;
  reduceMotion: boolean;
}) {
  const pointerX = useMotionValue(-300);
  const pointerY = useMotionValue(-300);

  const borderSpotlight = useMotionTemplate`radial-gradient(240px circle at ${pointerX}px ${pointerY}px, color-mix(in srgb, var(--brand) 65%, transparent), transparent 72%)`;
  const innerSpotlight = useMotionTemplate`radial-gradient(320px circle at ${pointerX}px ${pointerY}px, color-mix(in srgb, var(--brand) 8%, transparent), transparent 72%)`;

  function handleMouseMove(event: MouseEvent<HTMLAnchorElement>) {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(event.clientX - rect.left);
    pointerY.set(event.clientY - rect.top);
  }

  function handleMouseLeave() {
    pointerX.set(-300);
    pointerY.set(-300);
  }

  return (
    <motion.div
      layout={!reduceMotion}
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
      }
      className="h-full"
    >
      <a
        href={item.href ?? `#${item.id}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative flex h-full rounded-xl bg-border p-px transition-shadow duration-200 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {/* Animated spotlight border layer */}
        {!reduceMotion ? (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: borderSpotlight }}
          />
        ) : null}

        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[11px] bg-card p-6">
          {/* Subtle inner glow layer */}
          {!reduceMotion ? (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: innerSpotlight }}
            />
          ) : null}

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-3">
              <img
                src={item.logoSrc}
                alt={item.logoAlt}
                width={140}
                height={36}
                className="h-6 w-auto opacity-85 transition-opacity duration-200 group-hover:opacity-100 dark:invert"
              />
              <span className="rounded-full border border-border bg-muted/70 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                {item.category}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </div>

          <div className="relative z-10 mt-6 flex items-center justify-between border-t border-border/70 pt-3.5 text-xs">
            <span className="font-medium text-foreground/80">
              {item.connectionType}
            </span>
            <span className="inline-flex items-center gap-1 font-medium text-muted-foreground transition-colors group-hover:text-brand">
              Configure
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </a>
    </motion.div>
  );
}

export function LogosIntegrationTiles({
  eyebrow = "Ecosystem",
  heading = "Integrations built for reliability at scale",
  description = "Filter by category and hover any connector tile to inspect its sync pattern.",
  items = DEFAULT_ITEMS,
  className = "",
}: LogosIntegrationTilesProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const tabLayoutId = useId();
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | TileCategory
  >("All");

  const visibleItems =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <section
      className={`w-full bg-background py-16 text-foreground md:py-24 ${className}`.trim()}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            {eyebrow ? (
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                {eyebrow}
              </p>
            ) : null}
            {heading ? (
              <h2 className="mt-2.5 text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                {heading}
              </h2>
            ) : null}
            {description ? (
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground md:text-base">
                {description}
              </p>
            ) : null}
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-lg border border-border bg-muted/60 p-1 md:self-auto"
            role="tablist"
            aria-label="Filter integrations by category"
          >
            {FILTER_OPTIONS.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId={shouldReduceMotion ? undefined : tabLayoutId}
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-md bg-card shadow-xs"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <SpotlightTile
              key={item.id}
              item={item}
              reduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default LogosIntegrationTiles;
