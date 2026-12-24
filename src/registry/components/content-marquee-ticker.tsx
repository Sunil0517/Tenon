"use client";

import { useRef, useState, type ComponentType } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { Asterisk, Compass, Diamond, Hexagon, Plus, Sparkles } from "lucide-react";

export type TickerSeparator =
  | "diamond"
  | "plus"
  | "asterisk"
  | "sparkles"
  | "compass"
  | "hexagon";

export interface MarqueeTickerItem {
  id: string;
  text: string;
  meta?: string;
  separator?: TickerSeparator;
}

export interface ContentMarqueeTickerProps {
  eyebrow?: string;
  items?: MarqueeTickerItem[];
  secondaryItems?: MarqueeTickerItem[];
  showSecondaryRow?: boolean;
  speedPxPerSecond?: number;
  secondarySpeedPxPerSecond?: number;
  pauseOnHover?: boolean;
  variant?: "default" | "surface" | "contrast";
  className?: string;
}

const DEFAULT_PRIMARY_ITEMS: MarqueeTickerItem[] = [
  { id: "craft", text: "Precision Editorial Systems", meta: "01", separator: "diamond" },
  { id: "clarity", text: "Zero Visual Clutter", meta: "02", separator: "plus" },
  { id: "speed", text: "Built For Rapid Iteration", meta: "03", separator: "asterisk" },
  { id: "tokens", text: "Adaptive Semantic Tokens", meta: "04", separator: "compass" },
  { id: "motion", text: "Reduced-Motion Ready", meta: "05", separator: "sparkles" },
  { id: "scale", text: "Designed To Scale Cleanly", meta: "06", separator: "hexagon" },
];

const DEFAULT_SECONDARY_ITEMS: MarqueeTickerItem[] = [
  { id: "grid", text: "12-Column Optical Rhythm", separator: "plus" },
  { id: "contrast", text: "WCAG AA Dark & Light Contrast", separator: "diamond" },
  { id: "composable", text: "Single-File Composable TSX", separator: "asterisk" },
  { id: "type", text: "Disciplined Typographic Hierarchy", separator: "hexagon" },
  { id: "responsive", text: "Fluid Mobile To Widescreen", separator: "compass" },
];

const SEPARATOR_MAP: Record<TickerSeparator, ComponentType<{ className?: string }>> = {
  diamond: Diamond,
  plus: Plus,
  asterisk: Asterisk,
  sparkles: Sparkles,
  compass: Compass,
  hexagon: Hexagon,
};

interface TickerTrackProps {
  items: MarqueeTickerItem[];
  speedPxPerSecond: number;
  direction?: "left" | "right";
  pauseOnHover: boolean;
  accentClass: string;
  metaClass: string;
  textClass: string;
  reducedMotion: boolean;
}

function TickerTrack({
  items,
  speedPxPerSecond,
  direction = "left",
  pauseOnHover,
  accentClass,
  metaClass,
  textClass,
  reducedMotion,
}: TickerTrackProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);
  const progress = useMotionValue(0);
  const [isPaused, setIsPaused] = useState(false);

  const x = useTransform(progress, (value) => {
    const normalized = ((value % 50) + 50) % 50;
    return `-${normalized}%`;
  });

  useAnimationFrame((_, delta) => {
    if (reducedMotion || pausedRef.current) return;
    const width = trackRef.current?.scrollWidth ?? 0;
    const loopDistance = width / 2;
    if (loopDistance <= 0) return;

    const deltaSeconds = Math.min(delta, 64) / 1000;
    const percentStep = ((speedPxPerSecond * deltaSeconds) / loopDistance) * 50;
    const signedStep = direction === "left" ? percentStep : -percentStep;
    progress.set(progress.get() + signedStep);
  });

  const handlePauseChange = (paused: boolean) => {
    if (!pauseOnHover) return;
    pausedRef.current = paused;
    setIsPaused(paused);
  };

  const repeatedItems = [...items, ...items];

  return (
    <div
      className="relative overflow-hidden py-4 md:py-5"
      onMouseEnter={() => handlePauseChange(true)}
      onMouseLeave={() => handlePauseChange(false)}
      onFocus={() => handlePauseChange(true)}
      onBlur={() => handlePauseChange(false)}
      aria-label={isPaused ? "Ticker paused" : "Editorial ticker"}
    >
      <motion.div
        ref={trackRef}
        style={{ x: reducedMotion ? 0 : x }}
        className="flex w-max items-center will-change-transform"
      >
        {repeatedItems.map((item, idx) => {
          const Icon = SEPARATOR_MAP[item.separator ?? "diamond"];
          const isDuplicate = idx >= items.length;
          return (
            <div
              key={`${item.id}-${idx}`}
              aria-hidden={isDuplicate}
              className="flex shrink-0 items-center gap-6 pr-6 md:gap-8 md:pr-8"
            >
              <div className="flex items-baseline gap-3">
                {item.meta ? (
                  <span
                    className={`font-mono text-[11px] font-medium tracking-[0.16em] uppercase ${metaClass}`}
                  >
                    {item.meta}
                  </span>
                ) : null}
                <span
                  className={`whitespace-nowrap text-2xl font-medium tracking-[-0.03em] sm:text-3xl md:text-4xl lg:text-[2.6rem] ${textClass}`}
                >
                  {item.text}
                </span>
              </div>
              <span
                aria-hidden="true"
                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${accentClass}`}
              >
                <Icon className="h-3.5 w-3.5 stroke-[1.75]" />
              </span>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

export function ContentMarqueeTicker({
  eyebrow = "Design Principles",
  items = DEFAULT_PRIMARY_ITEMS,
  secondaryItems = DEFAULT_SECONDARY_ITEMS,
  showSecondaryRow = false,
  speedPxPerSecond = 52,
  secondarySpeedPxPerSecond = 38,
  pauseOnHover = true,
  variant = "default",
  className = "",
}: ContentMarqueeTickerProps) {
  const prefersReducedMotion = useReducedMotion() === true;

  const shellClass =
    variant === "contrast"
      ? "bg-foreground text-background border-y border-foreground/10"
      : variant === "surface"
        ? "bg-muted/60 text-foreground border-y border-border"
        : "bg-background text-foreground border-y border-border";

  const fadeLeftClass =
    variant === "contrast"
      ? "from-foreground"
      : variant === "surface"
        ? "from-muted/60"
        : "from-background";

  const fadeRightClass = fadeLeftClass;

  const dividerClass =
    variant === "contrast" ? "border-background/12" : "border-border/80";

  const eyebrowClass =
    variant === "contrast" ? "text-background/60" : "text-muted-foreground";

  const textClass = variant === "contrast" ? "text-background" : "text-foreground";
  const metaClass =
    variant === "contrast" ? "text-background/50" : "text-muted-foreground";

  const accentClass =
    variant === "contrast"
      ? "border-background/20 bg-background/10 text-background/85"
      : "border-border bg-card text-foreground/80";

  return (
    <section
      className={`relative w-full overflow-x-clip ${shellClass} ${className}`}
      aria-label={eyebrow}
    >
      {eyebrow ? (
        <div className={`border-b ${dividerClass}`}>
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 md:px-10">
            <span
              className={`font-mono text-[11px] font-medium tracking-[0.18em] uppercase ${eyebrowClass}`}
            >
              {eyebrow}
            </span>
            <span
              className={`font-mono text-[11px] tracking-[0.12em] uppercase ${eyebrowClass}`}
            >
              {pauseOnHover ? "Hover to pause" : "Continuous stream"}
            </span>
          </div>
        </div>
      ) : null}

      <div className="relative">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r ${fadeLeftClass} to-transparent sm:w-28 md:w-40`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l ${fadeRightClass} to-transparent sm:w-28 md:w-40`}
        />

        <TickerTrack
          items={items}
          speedPxPerSecond={speedPxPerSecond}
          direction="left"
          pauseOnHover={pauseOnHover}
          accentClass={accentClass}
          metaClass={metaClass}
          textClass={textClass}
          reducedMotion={prefersReducedMotion}
        />

        {showSecondaryRow ? (
          <div className={`border-t ${dividerClass}`}>
            <TickerTrack
              items={secondaryItems}
              speedPxPerSecond={secondarySpeedPxPerSecond}
              direction="right"
              pauseOnHover={pauseOnHover}
              accentClass={accentClass}
              metaClass={metaClass}
              textClass={
                variant === "contrast" ? "text-background/85" : "text-foreground/80"
              }
              reducedMotion={prefersReducedMotion}
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default ContentMarqueeTicker;
