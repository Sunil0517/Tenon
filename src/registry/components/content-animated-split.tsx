"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export interface SplitStat {
  value: string;
  label: string;
}

export interface ContentAnimatedSplitProps {
  eyebrow?: string;
  heading?: string;
  paragraphs?: string[];
  stats?: SplitStat[];
  ctaLabel?: string;
  ctaHref?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageCaption?: string;
  imagePosition?: "left" | "right";
  className?: string;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function ContentAnimatedSplit({
  eyebrow = "Editorial Note",
  heading = "Quiet structure gives bold ideas room to breathe.",
  paragraphs = [
    "Great product stories rarely shout. They sequence information deliberately—anchoring the reader with a strong visual focal point, then unfolding context at a comfortable pace.",
    "This split band balances generous negative space with masked media choreography so imagery settles smoothly alongside staggered copy on both light and dark surfaces.",
  ],
  stats = [
    { value: "42%", label: "Longer median reading time" },
    { value: "0.4s", label: "Perceived entrance cadence" },
  ],
  ctaLabel = "Read the case study",
  ctaHref = "#case-study",
  imageSrc = "/media/features/feature-01.webp",
  imageAlt = "Minimal architectural interior with balanced light and material contrast",
  imageCaption = "Plate 01 — Material & spatial hierarchy study",
  imagePosition = "right",
  className = "",
}: ContentAnimatedSplitProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const isImageLeft = imagePosition === "left";

  return (
    <section
      className={`w-full overflow-x-clip bg-background py-20 text-foreground sm:py-28 ${className}`}
      aria-labelledby="animated-split-heading"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div
          className={`flex flex-col ${
            isImageLeft ? "lg:order-2 lg:col-span-6" : "lg:order-1 lg:col-span-6"
          }`}
        >
          <motion.p
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: prefersReduced ? 0 : 0.45, ease: EASE_OUT }}
            className="font-mono text-xs uppercase tracking-[0.18em] text-brand"
          >
            {eyebrow}
          </motion.p>

          <motion.h2
            id="animated-split-heading"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: prefersReduced ? 0 : 0.55,
              delay: prefersReduced ? 0 : 0.08,
              ease: EASE_OUT,
            }}
            className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]"
          >
            {heading}
          </motion.h2>

          <div className="mt-6 space-y-4">
            {paragraphs.map((paragraph, idx) => (
              <motion.p
                key={idx}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.5,
                  delay: prefersReduced ? 0 : 0.14 + idx * 0.08,
                  ease: EASE_OUT,
                }}
                className="text-base leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {stats.length > 0 && (
            <motion.dl
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: prefersReduced ? 0 : 0.5,
                delay: prefersReduced ? 0 : 0.26,
                ease: EASE_OUT,
              }}
              className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-6"
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-xs text-muted-foreground">{stat.label}</dt>
                  <dd className="mt-1 text-2xl font-semibold tracking-tight tabular-nums text-foreground sm:text-3xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          )}

          {ctaLabel && (
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: prefersReduced ? 0 : 0.45,
                delay: prefersReduced ? 0 : 0.34,
                ease: EASE_OUT,
              }}
              className="mt-8"
            >
              <a
                href={ctaHref}
                className="group inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {ctaLabel}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          )}
        </div>

        <div
          className={
            isImageLeft ? "lg:order-1 lg:col-span-6" : "lg:order-2 lg:col-span-6"
          }
        >
          <figure>
            <motion.div
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, clipPath: "inset(10% 0% 0% 0% round 16px)" }
              }
              whileInView={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 16px)" }
              }
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: prefersReduced ? 0 : 0.8, ease: EASE_OUT }}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-muted"
            >
              <motion.img
                src={imageSrc}
                alt={imageAlt}
                initial={prefersReduced ? { scale: 1 } : { scale: 1.07 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: prefersReduced ? 0 : 0.95, ease: EASE_OUT }}
                className="h-full w-full object-cover"
              />
            </motion.div>
            {imageCaption && (
              <motion.figcaption
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.5,
                  delay: prefersReduced ? 0 : 0.28,
                }}
                className="mt-3 font-mono text-xs text-muted-foreground"
              >
                {imageCaption}
              </motion.figcaption>
            )}
          </figure>
        </div>
      </div>
    </section>
  );
}

export default ContentAnimatedSplit;
