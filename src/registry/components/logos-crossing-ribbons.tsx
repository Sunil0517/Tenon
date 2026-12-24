"use client";

import { motion, useReducedMotion } from "framer-motion";

export interface RibbonLogo {
  name: string;
  src: string;
}

export interface LogosCrossingRibbonsProps {
  eyebrow?: string;
  heading?: string;
  topLogos?: RibbonLogo[];
  bottomLogos?: RibbonLogo[];
  durationSeconds?: number;
  className?: string;
}

const DEFAULT_TOP_LOGOS: RibbonLogo[] = [
  { name: "Kestrel", src: "/media/logos/kestrel.svg" },
  { name: "fieldnote", src: "/media/logos/fieldnote.svg" },
  { name: "Gridline", src: "/media/logos/gridline.svg" },
  { name: "Northwind", src: "/media/logos/northwind.svg" },
  { name: "pebble", src: "/media/logos/pebble.svg" },
  { name: "Halcyon", src: "/media/logos/halcyon.svg" },
];

const DEFAULT_BOTTOM_LOGOS: RibbonLogo[] = [
  { name: "Bramble", src: "/media/logos/bramble.svg" },
  { name: "cairn", src: "/media/logos/cairn.svg" },
  { name: "Ledgerly", src: "/media/logos/ledgerly.svg" },
  { name: "Meridian", src: "/media/logos/meridian.svg" },
  { name: "Trellis", src: "/media/logos/trellis.svg" },
  { name: "Quarry", src: "/media/logos/quarry.svg" },
];

interface MarqueeTrackProps {
  logos: RibbonLogo[];
  direction: "left" | "right";
  durationSeconds: number;
  reduceMotion: boolean;
}

function MarqueeTrack({
  logos,
  direction,
  durationSeconds,
  reduceMotion,
}: MarqueeTrackProps) {
  if (reduceMotion) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 px-8 py-4">
        {logos.map((logo) => (
          <img
            key={logo.name}
            src={logo.src}
            alt={logo.name}
            width={140}
            height={36}
            className="h-7 w-auto opacity-80 dark:invert"
          />
        ))}
      </div>
    );
  }

  const animateX = direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"];

  return (
    <motion.div
      className="flex w-max items-center will-change-transform"
      animate={{ x: animateX }}
      transition={{
        duration: durationSeconds,
        ease: "linear",
        repeat: Infinity,
      }}
    >
      <div className="flex shrink-0 items-center gap-12 pr-12 md:gap-16 md:pr-16">
        {logos.map((logo) => (
          <img
            key={`a-${logo.name}`}
            src={logo.src}
            alt={logo.name}
            width={140}
            height={36}
            className="h-7 w-auto shrink-0 opacity-80 dark:invert"
          />
        ))}
      </div>
      <div
        className="flex shrink-0 items-center gap-12 pr-12 md:gap-16 md:pr-16"
        aria-hidden="true"
      >
        {logos.map((logo) => (
          <img
            key={`b-${logo.name}`}
            src={logo.src}
            alt=""
            width={140}
            height={36}
            className="h-7 w-auto shrink-0 opacity-80 dark:invert"
          />
        ))}
      </div>
    </motion.div>
  );
}

export function LogosCrossingRibbons({
  eyebrow = "Trusted network",
  heading = "Adopted by fast-moving product teams",
  topLogos = DEFAULT_TOP_LOGOS,
  bottomLogos = DEFAULT_BOTTOM_LOGOS,
  durationSeconds = 26,
  className = "",
}: LogosCrossingRibbonsProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section
      className={`relative w-full overflow-hidden bg-background py-16 text-foreground md:py-24 ${className}`.trim()}
    >
      <div className="mx-auto max-w-4xl px-6 text-center">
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
      </div>

      <div className="relative mt-12 flex min-h-[168px] flex-col items-center justify-center md:min-h-[188px]">
        {/* Edge fade masks */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-20 bg-gradient-to-r from-background to-transparent md:w-36"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-20 bg-gradient-to-l from-background to-transparent md:w-36"
          aria-hidden="true"
        />

        {/* Back ribbon tilted slightly positive */}
        <div
          className={`relative z-0 border-y border-border bg-secondary py-4 shadow-xs ${
            shouldReduceMotion ? "w-full" : "w-[112%] rotate-[2.4deg]"
          }`}
        >
          <MarqueeTrack
            logos={bottomLogos}
            direction="right"
            durationSeconds={durationSeconds + 4}
            reduceMotion={shouldReduceMotion}
          />
        </div>

        {/* Front ribbon tilted slightly negative, crossing center */}
        <div
          className={`relative z-10 border-y border-border bg-card py-4 shadow-sm ${
            shouldReduceMotion
              ? "mt-4 w-full"
              : "-mt-10 w-[112%] -rotate-[2.4deg] md:-mt-12"
          }`}
        >
          <MarqueeTrack
            logos={topLogos}
            direction="left"
            durationSeconds={durationSeconds}
            reduceMotion={shouldReduceMotion}
          />
        </div>
      </div>
    </section>
  );
}

export default LogosCrossingRibbons;
