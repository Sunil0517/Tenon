"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";

export interface DotNavigationChapter {
  id: string;
  indexLabel: string;
  title: string;
  eyebrow: string;
  description: string;
  bullets: string[];
  image: string;
  imageAlt: string;
}

export interface FeatureDotNavigationScrollProps {
  eyebrow?: string;
  heading?: string;
  chapters?: DotNavigationChapter[];
  className?: string;
}

const DEFAULT_CHAPTERS: DotNavigationChapter[] = [
  {
    id: "orchestrate",
    indexLabel: "01",
    eyebrow: "Orchestration",
    title: "Map every workflow step in plain sight",
    description:
      "Replace opaque cron scripts with structured visual paths that capture conditions, retries, and human sign-offs in one auditable place.",
    bullets: [
      "Conditional branching with real-time trace inspection",
      "Versioned rollbacks for safe policy changes",
      "Built-in reviewer queues with timeout escalations",
    ],
    image: "/media/features/workflow-canvas.svg",
    imageAlt: "Workflow automation canvas showing connected trigger and approval nodes",
  },
  {
    id: "measure",
    indexLabel: "02",
    eyebrow: "Observability",
    title: "Track tail latency before users feel it",
    description:
      "Monitor p50, p95, and p99 response curves alongside throughput histograms so regressions surface during rollout rather than on support calls.",
    bullets: [
      "Per-endpoint percentile breakdowns over rolling 24h windows",
      "Error-rate annotations pinned to every deploy event",
      "Instant alerts when SLO thresholds tighten",
    ],
    image: "/media/features/api-metrics.svg",
    imageAlt: "API metrics console with percentile sparklines and endpoint table",
  },
  {
    id: "standardize",
    indexLabel: "03",
    eyebrow: "Design Systems",
    title: "Keep typography and tokens in lockstep",
    description:
      "Distribute semantic color, spacing, and type scales from a single contract so light and dark interfaces stay consistent across every team.",
    bullets: [
      "Contrast-verified neutral and accent palettes",
      "Four-point spacing rhythm shared across packages",
      "Zero-drift exports for CSS variables and code editors",
    ],
    image: "/media/features/design-tokens.svg",
    imageAlt: "Design token reference showing typography scale, swatches, and primitives",
  },
  {
    id: "distribute",
    indexLabel: "04",
    eyebrow: "Edge Network",
    title: "Serve responses close to every customer",
    description:
      "Anycast routing pairs regional compute with smart caching so global teams experience crisp responsiveness without tuning infrastructure.",
    bullets: [
      "Automatic failover across seven regional clusters",
      "Cache invalidation propagated in milliseconds",
      "Median global response times under 25 ms",
    ],
    image: "/media/features/global-latency.svg",
    imageAlt: "Isometric global edge network lattice with latency routing arcs",
  },
];

export function FeatureDotNavigationScroll({
  eyebrow = "Deep Dive",
  heading = "Follow the architecture chapter by chapter",
  chapters = DEFAULT_CHAPTERS,
  className = "",
}: FeatureDotNavigationScrollProps) {
  const prefersReducedMotion = useReducedMotion();
  const safeChapters = chapters.length > 0 ? chapters : DEFAULT_CHAPTERS;
  const [activeId, setActiveId] = React.useState<string>(safeChapters[0]?.id ?? "");
  const sectionRefs = React.useRef<Record<string, HTMLElement | null>>({});

  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0]?.target;
        if (top instanceof HTMLElement && top.dataset.chapterId) {
          setActiveId(top.dataset.chapterId);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.15, 0.35, 0.6],
      }
    );

    safeChapters.forEach((chapter) => {
      const node = sectionRefs.current[chapter.id];
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, [safeChapters]);

  const scrollToChapter = (id: string) => {
    setActiveId(id);
    const node = sectionRefs.current[id];
    if (!node) return;
    node.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center",
    });
  };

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
        </div>

        <div className="relative grid gap-10 lg:grid-cols-12">
          {/* Sticky Dot-Index Navigation Rail */}
          <aside className="lg:col-span-3" aria-label="Chapter navigation">
            <div className="sticky top-24">
              <div className="relative flex flex-row gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible lg:border-l lg:border-border lg:pl-5 lg:pb-0">
                {safeChapters.map((chapter) => {
                  const isActive = chapter.id === activeId;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => scrollToChapter(chapter.id)}
                      aria-current={isActive ? "step" : undefined}
                      className={`group relative flex shrink-0 items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:px-2 lg:py-2.5 ${
                        isActive
                          ? "bg-accent text-foreground lg:bg-transparent"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {/* Desktop Active Rail Indicator */}
                      {isActive && (
                        <motion.span
                          layoutId="dot-nav-active-rail"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 320, damping: 28 }
                          }
                          className="hidden lg:block lg:absolute lg:top-2 lg:bottom-2 lg:-left-[21px] lg:w-0.5 lg:rounded-full lg:bg-brand"
                          aria-hidden="true"
                        />
                      )}

                      <span
                        className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
                          isActive
                            ? "bg-brand"
                            : "bg-border group-hover:bg-muted-foreground"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[11px] font-medium tabular-nums">
                        {chapter.indexLabel}
                      </span>
                      <span
                        className={`text-sm font-medium whitespace-nowrap ${
                          isActive ? "text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {chapter.eyebrow}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Vertical Chapter Stack */}
          <div className="space-y-16 lg:col-span-9 lg:space-y-24">
            {safeChapters.map((chapter) => {
              const isActive = chapter.id === activeId;
              return (
                <article
                  key={chapter.id}
                  data-chapter-id={chapter.id}
                  ref={(el) => {
                    sectionRefs.current[chapter.id] = el;
                  }}
                  className={`scroll-mt-28 overflow-hidden rounded-2xl border bg-card transition-colors ${
                    isActive ? "border-brand/40 shadow-sm" : "border-border"
                  }`}
                >
                  <div className="p-7 sm:p-9">
                    <div className="flex items-center gap-3">
                      <span className="rounded-md bg-accent px-2 py-0.5 font-mono text-xs font-semibold text-brand tabular-nums">
                        {chapter.indexLabel}
                      </span>
                      <span className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
                        {chapter.eyebrow}
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-[28px]">
                      {chapter.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {chapter.description}
                    </p>

                    <ul className="mt-6 grid gap-2.5 sm:grid-cols-1">
                      {chapter.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm text-foreground"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-border bg-muted/40 p-3 sm:p-5">
                    <div className="overflow-hidden rounded-xl border border-border bg-background">
                      <img
                        src={chapter.image}
                        alt={chapter.imageAlt}
                        className="aspect-[3/2] w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeatureDotNavigationScroll;
