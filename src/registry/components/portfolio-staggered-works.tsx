"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export interface StaggeredWorkItem {
  id: string;
  index: string;
  title: string;
  discipline: string;
  year: string;
  image: string;
  alt: string;
  href?: string;
}

export interface PortfolioStaggeredWorksProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  items?: StaggeredWorkItem[];
  className?: string;
}

const DEFAULT_WORKS: StaggeredWorkItem[] = [
  {
    id: "sw-01",
    index: "01",
    title: "Kanso Optical Pavilion",
    discipline: "Architecture",
    year: "2026",
    image: "/media/portfolios/portfolio-01.webp",
    alt: "Kanso Optical Pavilion architectural plate",
  },
  {
    id: "sw-02",
    index: "02",
    title: "Harborline Reference 04",
    discipline: "Hardware",
    year: "2026",
    image: "/media/portfolios/portfolio-04.webp",
    alt: "Harborline Reference 04 brushed aluminum amplifier plate",
  },
  {
    id: "sw-03",
    index: "03",
    title: "Quarry Basalt Archive",
    discipline: "Material",
    year: "2025",
    image: "/media/portfolios/portfolio-07.webp",
    alt: "Quarry Basalt Archive surface specimen plate",
  },
  {
    id: "sw-04",
    index: "04",
    title: "Dovetail Studio Seating",
    discipline: "Furniture",
    year: "2025",
    image: "/media/portfolios/portfolio-08.webp",
    alt: "Dovetail Studio Seating solid ash furniture plate",
  },
  {
    id: "sw-05",
    index: "05",
    title: "Sable Poly Field",
    discipline: "Industrial",
    year: "2025",
    image: "/media/portfolios/portfolio-11.webp",
    alt: "Sable Poly Field portable audio hardware plate",
  },
  {
    id: "sw-06",
    index: "06",
    title: "Alder Press Anthology",
    discipline: "Editorial",
    year: "2024",
    image: "/media/articles/article-04.webp",
    alt: "Alder Press Anthology print spread plate",
  },
];

export function PortfolioStaggeredWorks({
  eyebrow = "Editorial Selection",
  heading = "Works in quiet counterweight.",
  subheading = "Alternating columns drift gently on scroll to preserve breathing room between architectural, industrial, and print studies.",
  items = DEFAULT_WORKS,
  className = "",
}: PortfolioStaggeredWorksProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const gridRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start end", "end start"],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const rightY = useTransform(scrollYProgress, [0, 1], [-32, 32]);

  const leftColumn = items.filter((_, idx) => idx % 2 === 0);
  const rightColumn = items.filter((_, idx) => idx % 2 === 1);

  const renderCard = (item: StaggeredWorkItem) => (
    <article key={item.id} className="group">
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="aspect-[4/5] w-full overflow-hidden bg-muted">
          <img
            src={item.image}
            alt={item.alt}
            loading="lazy"
            className={`h-full w-full object-cover ${
              shouldReduceMotion
                ? ""
                : "transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            }`}
          />
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4 border-b border-border pb-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground tabular-nums">
            {item.index} / {item.discipline}
          </p>
          <h3 className="mt-1 text-lg sm:text-xl font-semibold tracking-tight text-foreground">
            {item.href ? (
              <a
                href={item.href}
                className="inline-flex items-center gap-1.5 hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              >
                {item.title}
                <ArrowUpRight className="h-4 w-4 opacity-50" aria-hidden="true" />
              </a>
            ) : (
              item.title
            )}
          </h3>
        </div>
        <span className="text-xs font-medium text-muted-foreground tabular-nums pt-0.5">
          {item.year}
        </span>
      </div>
    </article>
  );

  return (
    <section
      className={`w-full overflow-hidden bg-background text-foreground py-16 md:py-24 px-5 sm:px-8 lg:px-12 ${className}`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end border-b border-border pb-8">
          <div className="md:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              {eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-5xl font-semibold tracking-tight text-foreground">
              {heading}
            </h2>
          </div>
          <p className="md:col-span-5 text-sm sm:text-base leading-relaxed text-muted-foreground">
            {subheading}
          </p>
        </div>

        {/* Staggered 2-column parallax grid */}
        <div
          ref={gridRef}
          className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 pb-8 md:pb-16"
        >
          <motion.div
            style={shouldReduceMotion ? undefined : { y: leftY }}
            className="flex flex-col gap-12 lg:gap-16"
          >
            {leftColumn.map(renderCard)}
          </motion.div>

          <motion.div
            style={shouldReduceMotion ? undefined : { y: rightY }}
            className="flex flex-col gap-12 lg:gap-16 md:mt-20"
          >
            {rightColumn.map(renderCard)}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default PortfolioStaggeredWorks;
