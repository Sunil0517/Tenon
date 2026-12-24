"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export interface NumberedServiceRow {
  number: string;
  title: string;
  summary: string;
  detail: string;
  href: string;
  meta: string;
}

export interface ServicesNumberedRowsProps {
  heading?: string;
  rows?: NumberedServiceRow[];
}

const DEFAULT_ROWS: NumberedServiceRow[] = [
  {
    number: "01",
    title: "Interface Architecture",
    summary: "Scalable layouts, routing, and modular state patterns.",
    detail: "We audit legacy templates, collapse redundant abstractions, and deliver maintainable component boundaries tailored to your engineering team.",
    href: "#interface-architecture",
    meta: "Systems · Frontend",
  },
  {
    number: "02",
    title: "Visual Identity & Art Direction",
    summary: "Typography, grid rhythm, and dark-mode color systems.",
    detail: "Cohesive digital expression anchored in accessible contrast ratios, custom iconography, and responsive editorial proportions.",
    href: "#visual-identity",
    meta: "Brand · Web",
  },
  {
    number: "03",
    title: "Interactive Prototyping",
    summary: "Production-grade browser prototypes to test real motion.",
    detail: "Validate complex flows, scroll choreography, and responsive ergonomics in code before committing a full sprint.",
    href: "#interactive-prototyping",
    meta: "Motion · UX",
  },
  {
    number: "04",
    title: "Technical SEO & Speed",
    summary: "Static generation, structured data, and asset optimization.",
    detail: "Improve crawl efficiency and Core Web Vitals with clean semantic markup, intrinsic media sizing, and lean client bundles.",
    href: "#technical-seo",
    meta: "Growth · Perf",
  },
];

export function ServicesNumberedRows({
  heading = "What we build together",
  rows = DEFAULT_ROWS,
}: ServicesNumberedRowsProps) {
  const [activeNumber, setActiveNumber] = useState<string>(rows[0]?.number ?? "01");

  return (
    <section className="w-full bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex items-end justify-between gap-4 border-b border-border pb-6">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            {heading}
          </h2>
          <span className="hidden text-xs font-medium tracking-wider text-muted-foreground uppercase sm:inline">
            {rows.length} Core Services
          </span>
        </div>

        <div className="divide-y divide-border border-b border-border">
          {rows.map((row) => {
            const isOpen = activeNumber === row.number;
            return (
              <div
                key={row.number}
                onMouseEnter={() => setActiveNumber(row.number)}
                className={`group transition-colors ${isOpen ? "bg-muted/40" : "bg-transparent"}`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActiveNumber(row.number)}
                  className="grid w-full grid-cols-12 items-start gap-4 px-2 py-7 text-left sm:px-4 md:items-center"
                >
                  <span className="col-span-2 font-mono text-xs font-medium text-brand sm:col-span-1">
                    {row.number}
                  </span>

                  <div className="col-span-8 sm:col-span-5">
                    <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                      {row.title}
                    </h3>
                  </div>

                  <p className="col-span-10 col-start-3 text-sm leading-relaxed text-muted-foreground sm:col-span-4 sm:col-start-auto">
                    {row.summary}
                  </p>

                  <div className="col-span-2 flex justify-end self-start md:self-center">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-muted-foreground group-hover:text-foreground"
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>

                {isOpen ? (
                  <div className="grid grid-cols-12 gap-4 px-2 pb-7 sm:px-4">
                    <div className="col-span-10 col-start-3 flex flex-col justify-between gap-4 sm:col-span-11 sm:col-start-2 md:flex-row md:items-end">
                      <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                        {row.detail}
                      </p>
                      <div className="flex shrink-0 items-center gap-4 text-xs">
                        <span className="rounded-full border border-border bg-background px-3 py-1 font-medium text-muted-foreground">
                          {row.meta}
                        </span>
                        <a
                          href={row.href}
                          className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-brand"
                        >
                          See examples
                        </a>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServicesNumberedRows;
