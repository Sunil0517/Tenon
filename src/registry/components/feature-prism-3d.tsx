"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Box, Cpu, Layers, ShieldCheck } from "lucide-react";

export interface PrismFeatureFace {
  id: string;
  label: string;
  title: string;
  description: string;
  stat: string;
  angle: number;
}

export interface FeaturePrism3DProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  faces?: PrismFeatureFace[];
  className?: string;
}

const DEFAULT_FACES: PrismFeatureFace[] = [
  {
    id: "compile",
    label: "Compile",
    title: "Deterministic single-file builds",
    description:
      "Every module compiles cleanly into standalone TypeScript with zero hidden runtime dependencies or surprise peer conflicts.",
    stat: "0 runtime lock-in",
    angle: 0,
  },
  {
    id: "render",
    label: "Render",
    title: "Server-first HTML by default",
    description:
      "Static sections hydrate zero client JavaScript while interactive modules isolate motion strictly where users click or scroll.",
    stat: "100 / 100 CWV ready",
    angle: -90,
  },
  {
    id: "scale",
    label: "Scale",
    title: "Shared tokens across every brand",
    description:
      "Semantic CSS variables unify typography, border hairlines, and surface contrast across light, dark, and white-label deployments.",
    stat: "16 core variables",
    angle: -180,
  },
  {
    id: "secure",
    label: "Secure",
    title: "Strict clean-room validation",
    description:
      "Automated checks enforce valid local assets, semantic accessibility markup, and zero unvetted third-party hotlinks on every commit.",
    stat: "MIT Open Source",
    angle: -270,
  },
];

export function FeaturePrism3D({
  eyebrow = "3D Architecture",
  heading = "Four sides of one reliable core",
  description = "Rotate the interactive CSS 3D prism to inspect how compilation, rendering, theming, and validation fit together.",
  faces = DEFAULT_FACES,
  className = "",
}: FeaturePrism3DProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion() ?? false;
  const active = faces[activeIndex] ?? faces[0];
  const rotateY = active?.angle ?? 0;

  return (
    <section className={`w-full overflow-hidden bg-background py-20 text-foreground sm:py-28 ${className}`}>
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-2.5" role="tablist" aria-label="Prism faces">
            {faces.map((face, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={face.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    selected
                      ? "border-brand bg-accent text-foreground"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span>{face.label}</span>
                  <span className="font-mono text-[11px] tabular-nums opacity-70">
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center lg:col-span-7">
          <div className="relative flex h-[320px] w-full max-w-[340px] items-center justify-center [perspective:1100px] sm:h-[340px] sm:max-w-[360px]">
            <motion.div
              animate={{ rotateY: prefersReduced ? 0 : rotateY }}
              transition={
                prefersReduced
                  ? { duration: 0.01 }
                  : { type: "spring", stiffness: 120, damping: 20, mass: 0.9 }
              }
              style={{ transformStyle: "preserve-3d" }}
              className="relative h-[260px] w-[260px] sm:h-[280px] sm:w-[280px]"
            >
              {faces.slice(0, 4).map((face, idx) => {
                const isVisibleStatic = !prefersReduced || idx === activeIndex;
                const Icon =
                  idx === 0 ? Box : idx === 1 ? Cpu : idx === 2 ? Layers : ShieldCheck;
                const faceTransform = prefersReduced
                  ? "none"
                  : `rotateY(${idx * 90}deg) translateZ(140px)`;
                return (
                  <div
                    key={face.id}
                    style={{
                      transform: faceTransform,
                      backfaceVisibility: "hidden",
                      display: isVisibleStatic ? "flex" : "none",
                    }}
                    className="absolute inset-0 flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xl"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 text-brand">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        0{idx + 1} / 04
                      </span>
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand">
                        {face.label}
                      </p>
                      <h3 className="mt-1.5 text-lg font-semibold leading-snug text-card-foreground">
                        {face.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        {face.description}
                      </p>
                    </div>
                    <div className="border-t border-border pt-3 font-mono text-[11px] text-foreground">
                      {face.stat}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturePrism3D;
