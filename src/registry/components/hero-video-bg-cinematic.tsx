"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Film, Play, X } from "lucide-react";

export interface HeroVideoBgCinematicProps {
  badge?: string;
  headline?: string;
  description?: string;
  posterSrc?: string;
  posterAlt?: string;
  videoSrc?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  playButtonLabel?: string;
  reelDuration?: string;
  modalTitle?: string;
}

export function HeroVideoBgCinematic({
  badge = "Nocturne Film · Reel 2026",
  headline = "Stories graded for the dark room and the big frame.",
  description = "Boutique cinematography, color science, and sound design crafted for product films, architectural documentaries, and global brand launches.",
  posterSrc = "/media/heroes/hero-dark-01.webp",
  posterAlt = "Atmospheric cinematic still backdrop for Nocturne Film hero reel",
  videoSrc,
  primaryCtaLabel = "Commission a film",
  primaryCtaHref = "#commission",
  playButtonLabel = "Watch showreel",
  reelDuration = "02:14",
  modalTitle = "Nocturne Film — Director's Reel 2026",
}: HeroVideoBgCinematicProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  return (
    <section className="relative min-h-[600px] w-full overflow-hidden bg-zinc-950 text-zinc-50 sm:min-h-[680px]">
      {/* Background Poster / Optional Video with Ken Burns Motion */}
      <motion.div
        className="absolute inset-0 h-full w-full"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.07, 1], x: [0, -10, 0] }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        aria-hidden="true"
      >
        {videoSrc ? (
          <video
            src={videoSrc}
            poster={posterSrc}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover opacity-75"
          />
        ) : (
          <img
            src={posterSrc}
            alt={posterAlt}
            className="h-full w-full object-cover opacity-75"
          />
        )}
      </motion.div>

      {/* High-Contrast Cinematic Scrims */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/55 to-zinc-950/45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-zinc-950/85 via-zinc-950/35 to-transparent"
        aria-hidden="true"
      />

      {/* Foreground Content */}
      <div className="relative mx-auto flex min-h-[600px] max-w-6xl flex-col justify-end px-6 pb-16 pt-28 sm:min-h-[680px] sm:px-10 sm:pb-24 lg:px-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-zinc-100 backdrop-blur-md"
        >
          <Film className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
          <span>{badge}</span>
        </motion.div>

        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.58, delay: 0.08 }}
          className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.25rem]"
        >
          {headline}
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.58, delay: 0.14 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg"
        >
          {description}
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.22 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-950 text-white transition-transform group-hover:scale-105">
              <Play className="ml-0.5 h-3 w-3 fill-current" aria-hidden="true" />
            </span>
            <span>{playButtonLabel}</span>
            <span className="font-mono text-xs text-zinc-500">{reelDuration}</span>
          </button>

          <a
            href={primaryCtaHref}
            className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20"
          >
            {primaryCtaLabel}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </div>

      {/* Preview Reel Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={modalTitle}
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24 }}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-zinc-950 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <span className="text-sm font-medium text-zinc-100">{modalTitle}</span>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close showreel modal"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative aspect-video w-full bg-black">
                {videoSrc ? (
                  <video
                    src={videoSrc}
                    poster={posterSrc}
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="relative flex h-full w-full items-center justify-center">
                    <img
                      src={posterSrc}
                      alt={posterAlt}
                      className="h-full w-full object-cover opacity-70"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 p-6 text-center">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-4 py-1.5 font-mono text-xs text-zinc-200 backdrop-blur-sm">
                        Pass videoSrc prop to stream MP4 or WebM playback
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default HeroVideoBgCinematic;
