"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

export interface HeroSplitInsetReviewProps {
  badge?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  rating?: string;
  reviewCount?: string;
  quote?: string;
  reviewerName?: string;
  reviewerRole?: string;
  reviewerAvatar?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageLabel?: string;
}

const EASE_CURVE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSplitInsetReview({
  badge = "Spatial Planning Studio",
  headline = "Rooms shaped by daylight, not floorplan templates.",
  description = "Cairn helps residential architects model sun paths, material acoustics, and sightlines inside one calm collaborative canvas.",
  primaryCtaLabel = "Book a walkthrough",
  primaryCtaHref = "#walkthrough",
  secondaryCtaLabel = "View projects",
  secondaryCtaHref = "#projects",
  rating = "4.9",
  reviewCount = "340+ practices",
  quote = "We cut schematic revision cycles in half and finally walk clients through spaces that feel honest from day one.",
  reviewerName = "Hannah Okafor",
  reviewerRole = "Principal, Alder & Birch",
  reviewerAvatar = "/media/avatars/avatar-02.webp",
  imageSrc = "/media/heroes/hero-03.webp",
  imageAlt = "Minimal modern room with tall floor-to-ceiling window overlooking a courtyard tree",
  imageLabel = "Courtyard Pavilion · Autumn Solstice Study",
}: HeroSplitInsetReviewProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="w-full bg-background text-foreground">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-10 sm:px-10 sm:py-14 lg:min-h-[680px] lg:grid-cols-12 lg:items-stretch lg:gap-10 lg:px-12 lg:py-16">
        {/* Left Editorial Column */}
        <div className="flex flex-col justify-between gap-10 lg:col-span-6 lg:py-4">
          <div>
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_CURVE }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              {badge}
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_CURVE }}
              className="mt-6 text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.5rem]"
            >
              {headline}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EASE_CURVE }}
              className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {description}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EASE_CURVE }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href={primaryCtaHref}
                className="group inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                {primaryCtaLabel}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={secondaryCtaHref}
                className="inline-flex items-center rounded-lg border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                {secondaryCtaLabel}
              </a>
            </motion.div>
          </div>

          {/* Grounded Review Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: EASE_CURVE }}
            className="max-w-md rounded-2xl border border-border bg-card p-5 shadow-sm"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-1" aria-label={`Rated ${rating} out of 5 stars`}>
                {[0, 1, 2, 3, 4].map((index) => (
                  <Star
                    key={index}
                    className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-1.5 text-xs font-semibold text-foreground">{rating}</span>
              </div>
              <span className="text-xs text-muted-foreground">{reviewCount}</span>
            </div>

            <blockquote className="mt-3 text-sm leading-relaxed text-card-foreground">
              &ldquo;{quote}&rdquo;
            </blockquote>

            <div className="mt-4 flex items-center gap-3 border-t border-border pt-3.5">
              <img
                src={reviewerAvatar}
                alt={reviewerName}
                className="h-9 w-9 rounded-full border border-border object-cover"
              />
              <div className="text-xs">
                <div className="font-medium text-card-foreground">{reviewerName}</div>
                <div className="text-muted-foreground">{reviewerRole}</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Inset Photography Plate */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.14, ease: EASE_CURVE }}
          className="relative min-h-[380px] overflow-hidden rounded-3xl border border-border bg-muted lg:col-span-6 lg:min-h-0"
        >
          <img
            src={imageSrc}
            alt={imageAlt}
            className="h-full w-full object-cover"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/55 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3">
            <span className="inline-flex items-center rounded-full border border-white/20 bg-black/45 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
              {imageLabel}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSplitInsetReview;
