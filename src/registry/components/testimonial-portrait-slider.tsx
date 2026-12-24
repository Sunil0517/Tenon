"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

export interface PortraitCustomer {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  impactValue: string;
  impactLabel: string;
  avatar: string;
  logo: string;
}

export interface TestimonialPortraitSliderProps {
  eyebrow?: string;
  heading?: string;
  customers?: PortraitCustomer[];
  className?: string;
}

const DEFAULT_CUSTOMERS: PortraitCustomer[] = [
  {
    id: "c1",
    name: "Maren Halvorsen",
    role: "Chief Product Officer",
    company: "Cairn",
    quote:
      "Having a single expressive baseline meant our researchers, designers, and engineers finally reviewed the exact same UI tokens during weekly demos.",
    impactValue: "3.4×",
    impactLabel: "Faster prototype-to-prod cycle",
    avatar: "/media/avatars/avatar-01.webp",
    logo: "/media/logos/cairn.svg",
  },
  {
    id: "c2",
    name: "Julian Park",
    role: "Head of Engineering",
    company: "Pebble",
    quote:
      "We cut custom CSS maintenance down to almost zero. Every screen handles dark mode and mobile spacing gracefully straight out of the box.",
    impactValue: "-61%",
    impactLabel: "Stylesheet maintenance hours",
    avatar: "/media/avatars/avatar-04.webp",
    logo: "/media/logos/pebble.svg",
  },
  {
    id: "c3",
    name: "Zoe Mensah",
    role: "Director of Design Systems",
    company: "Trellis",
    quote:
      "The restraint in typography and border weight made our technical dashboard feel inviting to non-technical executives on day one.",
    impactValue: "96%",
    impactLabel: "Internal team adoption score",
    avatar: "/media/avatars/avatar-06.webp",
    logo: "/media/logos/trellis.svg",
  },
  {
    id: "c4",
    name: "Victor Reyes",
    role: "VP of Platform",
    company: "Quarry",
    quote:
      "Instead of rebuilding modals and sliders for every quarterly launch, our squads compose tested building blocks and ship real features sooner.",
    impactValue: "14 hrs",
    impactLabel: "Saved per engineer each sprint",
    avatar: "/media/avatars/avatar-09.webp",
    logo: "/media/logos/quarry.svg",
  },
  {
    id: "c5",
    name: "Tessa Gallagher",
    role: "Principal Designer",
    company: "Kestrel",
    quote:
      "Subtle motion choreography gave our landing narrative warmth and clarity without ever slowing down first-load metrics or hurting focus states.",
    impactValue: "99",
    impactLabel: "Lighthouse performance score",
    avatar: "/media/avatars/avatar-13.webp",
    logo: "/media/logos/kestrel.svg",
  },
  {
    id: "c6",
    name: "Arjun Mehta",
    role: "Co-founder & CTO",
    company: "Northwind",
    quote:
      "Our marketing and docs sites now feel unmistakably like one cohesive product. Enterprise prospects mention the polish on nearly every intro call.",
    impactValue: "+29%",
    impactLabel: "Increase in qualified inbound",
    avatar: "/media/avatars/avatar-16.webp",
    logo: "/media/logos/northwind.svg",
  },
];

export function TestimonialPortraitSlider({
  eyebrow = "Voices across our customers",
  heading = "Click a leader to read their story",
  customers = DEFAULT_CUSTOMERS,
  className = "",
}: TestimonialPortraitSliderProps) {
  const [selectedId, setSelectedId] = useState(customers[0]?.id ?? "");
  const prefersReducedMotion = useReducedMotion();

  const active =
    customers.find((item) => item.id === selectedId) ?? customers[0];

  if (!active) return null;

  return (
    <section
      className={`bg-background py-20 sm:py-24 ${className}`}
      aria-labelledby="portrait-slider-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand">
              {eyebrow}
            </p>
            <h2
              id="portrait-slider-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              {heading}
            </h2>
          </div>
          <p className="text-sm text-muted-foreground tabular-nums">
            {customers.length} featured leaders
          </p>
        </div>

        {/* Horizontal Portrait Strip */}
        <div
          role="tablist"
          aria-label="Customer portraits"
          className="mt-10 flex gap-3 overflow-x-auto pb-3 snap-x snap-mandatory sm:grid sm:grid-cols-3 md:grid-cols-6 sm:overflow-visible sm:pb-0"
        >
          {customers.map((customer) => {
            const isActive = customer.id === active.id;
            return (
              <button
                key={customer.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(customer.id)}
                className="group relative flex w-28 shrink-0 cursor-pointer flex-col items-start rounded-2xl p-1.5 text-left snap-start focus:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto"
              >
                {isActive && (
                  <motion.span
                    layoutId="portrait-active-ring"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-foreground bg-muted/40"
                    aria-hidden="true"
                  />
                )}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-muted">
                  <img
                    src={customer.avatar}
                    alt={customer.name}
                    className={`h-full w-full object-cover object-top transition-all duration-300 ${
                      isActive
                        ? "scale-100 grayscale-0 opacity-100"
                        : "grayscale opacity-65 group-hover:opacity-90 group-hover:grayscale-0"
                    }`}
                  />
                </div>
                <div className="relative mt-2.5 w-full px-1">
                  <div
                    className={`truncate text-xs font-semibold transition-colors ${
                      isActive ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {customer.name}
                  </div>
                  <div className="truncate text-[11px] text-muted-foreground">
                    {customer.company}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Spotlight Panel */}
        <div
          role="tabpanel"
          className="mt-8 rounded-3xl border border-border bg-card p-8 sm:p-12"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -12 }
              }
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end"
            >
              <div className="lg:col-span-8">
                <img
                  src={active.logo}
                  alt={active.company}
                  className="mb-7 h-6 w-auto opacity-85 dark:invert"
                />
                <blockquote className="text-xl font-medium leading-[1.5] tracking-tight text-card-foreground sm:text-2xl">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>
                <div className="mt-8 flex items-center gap-3.5">
                  <img
                    src={active.avatar}
                    alt={active.name}
                    className="h-10 w-10 rounded-full object-cover ring-1 ring-border"
                  />
                  <div>
                    <div className="text-sm font-semibold text-foreground">
                      {active.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {active.role}, {active.company}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-border bg-muted/40 p-6 lg:col-span-4">
                <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  <span>Measured impact</span>
                  <ArrowUpRight className="h-4 w-4 text-brand" aria-hidden="true" />
                </div>
                <div className="mt-6">
                  <div className="text-4xl font-semibold tracking-tight text-foreground tabular-nums sm:text-5xl">
                    {active.impactValue}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {active.impactLabel}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default TestimonialPortraitSlider;
