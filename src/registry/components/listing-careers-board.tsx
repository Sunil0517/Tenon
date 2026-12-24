"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin, Briefcase, Search } from "lucide-react";

export interface JobOpening {
  id: string;
  title: string;
  department: "Engineering" | "Design" | "Product" | "Operations";
  location: string;
  type: string;
  compensation: string;
  href: string;
}

export interface ListingCareersBoardProps {
  heading?: string;
  subheading?: string;
  openings?: JobOpening[];
}

const DEFAULT_OPENINGS: JobOpening[] = [
  { id: "job-1", title: "Senior Frontend Engineer (Design Systems)", department: "Engineering", location: "Remote · EU/US", type: "Full-time", compensation: "$165k – $195k", href: "#apply-fe" },
  { id: "job-2", title: "Staff Product Designer", department: "Design", location: "New York · Hybrid", type: "Full-time", compensation: "$175k – $205k", href: "#apply-design" },
  { id: "job-3", title: "Developer Experience Engineer", department: "Engineering", location: "Remote · Global", type: "Full-time", compensation: "$150k – $180k", href: "#apply-dx" },
  { id: "job-4", title: "Product Manager, Core Platform", department: "Product", location: "London · Hybrid", type: "Full-time", compensation: "$155k – $185k", href: "#apply-pm" },
  { id: "job-5", title: "Technical Writer & Docs Lead", department: "Product", location: "Remote · US", type: "Full-time", compensation: "$130k – $155k", href: "#apply-docs" },
  { id: "job-6", title: "People & Operations Partner", department: "Operations", location: "Zurich · Hybrid", type: "Full-time", compensation: "$115k – $135k", href: "#apply-ops" },
];

const DEPARTMENTS = ["All", "Engineering", "Design", "Product", "Operations"] as const;

export function ListingCareersBoard({
  heading = "Open roles",
  subheading = "Small senior teams, transparent compensation, and room to ship thoughtful craft every week.",
  openings = DEFAULT_OPENINGS,
}: ListingCareersBoardProps) {
  const [department, setDepartment] = useState<(typeof DEPARTMENTS)[number]>("All");
  const [query, setQuery] = useState("");

  const normalized = query.trim().toLowerCase();
  const visible = openings.filter((role) => {
    const matchesDept = department === "All" || role.department === department;
    const matchesQuery =
      normalized === "" ||
      role.title.toLowerCase().includes(normalized) ||
      role.location.toLowerCase().includes(normalized) ||
      role.department.toLowerCase().includes(normalized);
    return matchesDept && matchesQuery;
  });

  return (
    <section className="w-full bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-medium tracking-wider text-brand uppercase">
              Careers
            </p>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              {heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {subheading}
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium tabular-nums text-foreground">
            {visible.length} open {visible.length === 1 ? "position" : "positions"}
          </span>
        </div>

        {/* Filter toolbar */}
        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by department">
            {DEPARTMENTS.map((dept) => {
              const active = department === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDepartment(dept)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>

          <label className="relative flex w-full items-center lg:w-72">
            <span className="sr-only">Search open roles</span>
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search title or location…"
              className="h-9 w-full rounded-full border border-border bg-background pr-4 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:outline-none"
            />
          </label>
        </div>

        {/* Role rows */}
        <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {visible.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-sm font-medium text-foreground">
                No roles match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setDepartment("All");
                  setQuery("");
                }}
                className="mt-3 text-xs font-medium text-brand underline underline-offset-4"
              >
                Reset filters
              </button>
            </div>
          ) : (
            visible.map((role) => (
              <a
                key={role.id}
                href={role.href}
                className="group grid grid-cols-1 items-center gap-3 px-6 py-5 transition-colors hover:bg-muted/50 md:grid-cols-12"
              >
                <div className="md:col-span-5">
                  <h3 className="text-base font-semibold text-card-foreground transition-colors group-hover:text-brand">
                    {role.title}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground md:hidden">
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                    {role.department} · {role.type}
                  </p>
                </div>

                <div className="hidden md:col-span-2 md:block">
                  <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                    {role.department}
                  </span>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground md:col-span-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{role.location}</span>
                </div>

                <div className="text-xs font-medium tabular-nums text-foreground md:col-span-2 md:text-right">
                  {role.compensation}
                </div>

                <div className="hidden justify-end md:col-span-1 md:flex">
                  <ArrowUpRight
                    className="h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </div>
              </a>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default ListingCareersBoard;
