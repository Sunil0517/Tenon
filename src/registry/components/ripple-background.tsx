"use client";

import React from "react";

export interface RippleBackgroundProps {
  /** Optional foreground content rendered centered over the concentric rings. */
  children?: React.ReactNode;
  /** Additional class names applied to the outer container. */
  className?: string;
  /** Number of concentric geometric rings to display. */
  ringCount?: number;
  /** Diameter in pixels of the innermost ring. */
  ringSize?: number;
  /** Radial gap in pixels between successive rings. */
  ringSpacing?: number;
  /** Pulse animation duration in seconds. */
  duration?: number;
  /** Show a subtle cobalt radial glow at the center origin. */
  accentCenter?: boolean;
}

export function RippleBackground({
  children,
  className = "",
  ringCount = 7,
  ringSize = 180,
  ringSpacing = 74,
  duration = 4.2,
  accentCenter = true,
}: RippleBackgroundProps) {
  const safeCount = Math.max(3, Math.min(12, Math.round(ringCount)));
  const rings = Array.from({ length: safeCount }, (_, index) => index);

  return (
    <div
      className={`relative isolate flex min-h-[420px] w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-background ${className}`}
    >
      <style>{`
        @keyframes tenon-ripple-pulse {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: var(--tenon-ring-opacity, 0.25);
          }
          50% {
            transform: translate(-50%, -50%) scale(0.935);
            opacity: calc(var(--tenon-ring-opacity, 0.25) * 1.45);
          }
        }
        .tenon-ripple-ring {
          animation: tenon-ripple-pulse var(--tenon-ripple-duration, 4.2s) ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .tenon-ripple-ring {
            animation: none !important;
          }
        }
      `}</style>

      {accentCenter && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--brand) 24%, transparent) 0%, transparent 68%)",
          }}
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          maskImage: "radial-gradient(circle at center, black 35%, transparent 82%)",
          WebkitMaskImage: "radial-gradient(circle at center, black 35%, transparent 82%)",
        }}
      >
        {rings.map((index) => {
          const size = ringSize + index * ringSpacing;
          const opacity = Math.max(0.06, 0.34 - index * 0.036);
          const delay = index * 0.16;
          return (
            <span
              key={index}
              className="tenon-ripple-ring absolute left-1/2 top-1/2 rounded-full border border-foreground/20 bg-foreground/[0.015] shadow-[inset_0_0_24px_color-mix(in_srgb,var(--brand)_6%,transparent)]"
              style={
                {
                  width: `${size}px`,
                  height: `${size}px`,
                  opacity,
                  animationDelay: `${delay}s`,
                  "--tenon-ring-opacity": opacity.toFixed(3),
                  "--tenon-ripple-duration": `${Math.max(1.5, duration)}s`,
                  borderStyle: index % 2 === 1 ? "dashed" : "solid",
                } as React.CSSProperties
              }
            />
          );
        })}
      </div>

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center justify-center px-6 py-12 text-center">
        {children ?? (
          <div className="space-y-3">
            <span className="inline-flex items-center rounded-full border border-border bg-card/85 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground backdrop-blur-sm">
              Pure CSS Geometric Ripple
            </span>
            <h3 className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Zero-dependency concentric pulse rings
            </h3>
            <p className="mx-auto max-w-md text-sm text-muted-foreground">
              Alternating solid and dashed rings with a soft radial mask that respects reduced motion.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default RippleBackground;
