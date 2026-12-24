"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";

export interface CyclingLogo {
  name: string;
  src: string;
}

export interface LogoGroup {
  id: string;
  label: string;
  logos: CyclingLogo[];
}

export interface LogosCyclingWallProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  groups?: LogoGroup[];
  intervalMs?: number;
  className?: string;
}

const DEFAULT_GROUPS: LogoGroup[] = [
  {
    id: "product",
    label: "Product Teams",
    logos: [
      { name: "Kestrel", src: "/media/logos/kestrel.svg" },
      { name: "fieldnote", src: "/media/logos/fieldnote.svg" },
      { name: "Gridline", src: "/media/logos/gridline.svg" },
      { name: "Northwind", src: "/media/logos/northwind.svg" },
      { name: "pebble", src: "/media/logos/pebble.svg" },
      { name: "Halcyon", src: "/media/logos/halcyon.svg" },
    ],
  },
  {
    id: "platform",
    label: "Platform Teams",
    logos: [
      { name: "Bramble", src: "/media/logos/bramble.svg" },
      { name: "cairn", src: "/media/logos/cairn.svg" },
      { name: "Ledgerly", src: "/media/logos/ledgerly.svg" },
      { name: "Meridian", src: "/media/logos/meridian.svg" },
      { name: "Trellis", src: "/media/logos/trellis.svg" },
      { name: "Quarry", src: "/media/logos/quarry.svg" },
    ],
  },
];

export function LogosCyclingWall({
  eyebrow = "Customer wall",
  heading = "Teams standardizing on clean foundations",
  description = "Hover to pause or switch cohorts to browse teams across product and infrastructure.",
  groups = DEFAULT_GROUPS,
  intervalMs = 4200,
  className = "",
}: LogosCyclingWallProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const groupCount = groups.length;
  const safeIndex = groupCount > 0 ? activeIndex % groupCount : 0;
  const activeGroup = groups[safeIndex];
  const isAutoPlaying =
    !shouldReduceMotion && !isPaused && !isHovered && groupCount > 1;

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % groupCount);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, intervalMs, groupCount]);

  if (!activeGroup) return null;

  return (
    <section
      className={`w-full bg-background py-16 text-foreground md:py-24 ${className}`.trim()}
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-lg">
            {eyebrow ? (
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                {eyebrow}
              </p>
            ) : null}
            {heading ? (
              <h2 className="mt-2.5 text-balance text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                {heading}
              </h2>
            ) : null}
            {description ? (
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            ) : null}
          </div>

          {groupCount > 1 ? (
            <div className="flex items-center gap-2 self-start md:self-auto">
              <div
                className="inline-flex items-center gap-1 rounded-lg border border-border bg-muted/60 p-1"
                role="tablist"
                aria-label="Customer logo cohorts"
              >
                {groups.map((group, index) => {
                  const selected = index === safeIndex;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveIndex(index)}
                      className={`relative overflow-hidden rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        selected
                          ? "bg-card text-foreground shadow-xs"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <span className="relative z-10">{group.label}</span>
                      {selected && isAutoPlaying ? (
                        <motion.span
                          key={`progress-${safeIndex}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: intervalMs / 1000,
                            ease: "linear",
                          }}
                          style={{ transformOrigin: "left" }}
                          className="absolute inset-x-0 bottom-0 h-0.5 bg-brand"
                          aria-hidden="true"
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                disabled={shouldReduceMotion}
                aria-label={
                  isPaused ? "Resume logo rotation" : "Pause logo rotation"
                }
                aria-pressed={isPaused}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40"
              >
                {isPaused || shouldReduceMotion ? (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          ) : null}
        </div>

        <div
          className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
        >
          {activeGroup.logos.map((logo, cellIndex) => (
            <div
              key={`slot-${cellIndex}`}
              className="relative flex h-28 items-center justify-center bg-card px-6 sm:h-32"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${activeGroup.id}-${logo.name}`}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 8, filter: "blur(4px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -8, filter: "blur(4px)" }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.35,
                          delay: cellIndex * 0.04,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                  className="flex items-center justify-center"
                >
                  <img
                    src={logo.src}
                    alt={logo.name}
                    width={140}
                    height={36}
                    className="h-7 w-auto opacity-80 transition-opacity duration-200 hover:opacity-100 dark:invert"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LogosCyclingWall;
