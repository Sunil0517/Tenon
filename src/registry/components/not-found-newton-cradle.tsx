"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Home, Compass } from "lucide-react";

export interface NotFoundNewtonCradleProps {
  heading?: string;
  description?: string;
  homeHref?: string;
  exploreHref?: string;
}

const SPHERES = [0, 1, 2, 3, 4];

export function NotFoundNewtonCradle({
  heading = "Momentum stalled at 404",
  description = "This link didn't carry through to a real page. Let's bounce you back to somewhere active.",
  homeHref = "/",
  exploreHref = "/components",
}: NotFoundNewtonCradleProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="flex min-h-[540px] w-full flex-col items-center justify-center bg-background px-6 py-16 text-foreground">
      <div className="mx-auto flex w-full max-w-xl flex-col items-center text-center">
        {/* Newton's Cradle assembly */}
        <div className="mb-10 flex flex-col items-center" aria-hidden="true">
          <div className="h-2 w-60 rounded-full bg-foreground/80" />
          <div className="flex items-start justify-center gap-0">
            {SPHERES.map((idx) => {
              const isLeft = idx === 0;
              const isRight = idx === 4;
              const animateObj = prefersReduced
                ? undefined
                : isLeft
                  ? { rotate: [0, 28, 0, 0, 0] }
                  : isRight
                    ? { rotate: [0, 0, 0, -28, 0] }
                    : undefined;

              return (
                <motion.div
                  key={idx}
                  style={{ transformOrigin: "top center" }}
                  animate={animateObj}
                  transition={
                    prefersReduced
                      ? undefined
                      : {
                          repeat: Number.POSITIVE_INFINITY,
                          duration: 2.2,
                          ease: "easeInOut",
                          times: [0, 0.25, 0.5, 0.75, 1],
                        }
                  }
                  className="flex flex-col items-center"
                >
                  <div className="h-24 w-px bg-border" />
                  <div
                    className={`h-10 w-10 rounded-full border shadow-inner ${
                      isLeft || isRight
                        ? "border-brand bg-gradient-to-br from-brand via-brand/80 to-indigo-700"
                        : "border-border bg-gradient-to-br from-card via-muted to-secondary"
                    }`}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        <p className="font-mono text-sm font-semibold tracking-[0.25em] text-brand">
          404
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          {heading}
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={homeHref}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Return home
          </a>
          <a
            href={exploreHref}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Explore catalog
          </a>
        </div>
      </div>
    </section>
  );
}

export default NotFoundNewtonCradle;
