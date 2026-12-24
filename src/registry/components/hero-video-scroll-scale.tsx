"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";

export interface HeroVideoScrollScaleProps {
  badge?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  posterUrl?: string;
  posterAlt?: string;
  videoSrc?: string;
  caption?: string;
  durationLabel?: string;
}

export function HeroVideoScrollScale({
  badge = "Prism Optics Engine",
  headline = "Color fidelity built to expand with the frame.",
  description = "Real-time HDR grading, spectral lens emulation, and collaborative dailies running natively inside your browser without proxy stalls.",
  primaryCtaLabel = "Try Prism free",
  primaryCtaHref = "#try",
  secondaryCtaLabel = "Watch keynote",
  secondaryCtaHref = "#keynote",
  posterUrl = "/media/heroes/hero-glass-prism.jpg",
  posterAlt = "Refracted glass prism showcase still for Prism Optics launch hero",
  videoSrc,
  caption = "PRISM 4.0 · REAL-TIME SPECTRAL PIPELINE",
  durationLabel = "01:48 PREVIEW",
}: HeroVideoScrollScaleProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 0.7], [0.84, 1]);
  const mediaY = useTransform(scrollYProgress, [0, 0.7], [28, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-background text-foreground"
    >
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-16 sm:px-10 sm:pb-28 sm:pt-24 lg:px-12">
        {/* Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            <span>{badge}</span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-foreground sm:text-5xl lg:text-[4rem]">
            {headline}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={primaryCtaHref}
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {primaryCtaLabel}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={secondaryCtaHref}
              className="inline-flex items-center rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              {secondaryCtaLabel}
            </a>
          </div>
        </div>

        {/* Scroll-Scaling Rounded Media Preview */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  scale: mediaScale,
                  y: mediaY,
                  transformOrigin: "center top",
                }
          }
          className="relative mx-auto mt-14 max-w-5xl overflow-hidden rounded-[2rem] border border-border bg-card shadow-[0_36px_90px_-34px_rgba(15,17,21,0.32)] dark:shadow-[0_36px_90px_-34px_rgba(0,0,0,0.88)] sm:mt-16"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
            {videoSrc ? (
              <video
                src={videoSrc}
                poster={posterUrl}
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={posterUrl}
                alt={posterAlt}
                className="h-full w-full object-cover"
              />
            )}

            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"
              aria-hidden="true"
            />

            {/* Bottom Frame Metadata Strip */}
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-4 p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-zinc-950 shadow-md">
                  <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-medium tracking-[0.14em] text-white/75">
                    {caption}
                  </p>
                  <p className="text-sm font-medium text-white">Launch film preview</p>
                </div>
              </div>

              <span className="rounded-full border border-white/20 bg-black/45 px-3 py-1 font-mono text-[11px] text-white/90 backdrop-blur-sm">
                {durationLabel}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroVideoScrollScale;
