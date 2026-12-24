"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Mail } from "lucide-react";

export interface FooterWordmarkColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface FooterWordmarkNewsletterProps {
  wordmark?: string;
  newsletterTitle?: string;
  newsletterDescription?: string;
  placeholder?: string;
  submitLabel?: string;
  columns?: FooterWordmarkColumn[];
  copyrightText?: string;
  className?: string;
}

const DEFAULT_COLUMNS: FooterWordmarkColumn[] = [
  {
    title: "Library",
    links: [
      { label: "Components", href: "#components" },
      { label: "Design Tokens", href: "#tokens" },
      { label: "Templates", href: "#templates" },
      { label: "Icons", href: "#icons" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#docs" },
      { label: "Changelog", href: "#changelog" },
      { label: "Showcase", href: "#showcase" },
      { label: "Figma Kit", href: "#figma" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "GitHub", href: "#github" },
      { label: "X / Twitter", href: "#twitter" },
      { label: "Discord", href: "#discord" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function FooterWordmarkNewsletter({
  wordmark = "GRIDLINE",
  newsletterTitle = "Stay in the loop",
  newsletterDescription = "Monthly notes on UI craft, Tailwind v4 patterns, and newly released primitives. Zero spam.",
  placeholder = "you@company.com",
  submitLabel = "Subscribe",
  columns = DEFAULT_COLUMNS,
  copyrightText = "© 2026 Gridline Studio",
  className = "",
}: FooterWordmarkNewsletterProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "subscribed">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setStatus("error");
      setErrorMessage("Please enter your email address.");
      return;
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus("error");
      setErrorMessage("Enter a valid email address like name@domain.com.");
      return;
    }
    setErrorMessage("");
    setStatus("subscribed");
  }

  return (
    <footer
      className={[
        "relative w-full overflow-hidden border-t border-border bg-card text-card-foreground",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Newsletter Block */}
          <div className="lg:col-span-5">
            <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {newsletterTitle}
            </h2>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {newsletterDescription}
            </p>

            {status === "subscribed" ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-foreground"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-medium">You&apos;re subscribed.</p>
                  <p className="text-xs text-muted-foreground">
                    We&apos;ll send the next issue to {email.trim()}.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 max-w-md">
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <label htmlFor="wordmark-footer-email" className="sr-only">
                    Email address
                  </label>
                  <div className="relative flex-1">
                    <Mail
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <input
                      id="wordmark-footer-email"
                      type="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (status === "error") {
                          setStatus("idle");
                          setErrorMessage("");
                        }
                      }}
                      placeholder={placeholder}
                      aria-invalid={status === "error"}
                      className={[
                        "h-10 w-full rounded-lg border bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        status === "error"
                          ? "border-destructive"
                          : "border-input",
                      ].join(" ")}
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>{submitLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                {status === "error" && (
                  <p role="alert" className="mt-2 text-xs text-destructive">
                    {errorMessage}
                  </p>
                )}
              </form>
            )}
          </div>

          {/* Sitemap Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-12">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Metadata Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>{copyrightText}</p>
          <div className="flex items-center gap-5">
            <a href="#privacy" className="transition-colors hover:text-foreground">
              Privacy
            </a>
            <a href="#terms" className="transition-colors hover:text-foreground">
              Terms
            </a>
            <a href="#security" className="transition-colors hover:text-foreground">
              Security
            </a>
          </div>
        </div>
      </div>

      {/* Monumental Oversized Cropped Display Wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none mt-4 select-none overflow-hidden px-2 sm:mt-6"
      >
        <p className="-mb-[0.18em] text-center font-sans text-[18vw] font-bold leading-[0.82] tracking-[-0.06em] text-foreground/[0.06] dark:text-foreground/[0.08] sm:text-[15.5vw] lg:text-[14rem]">
          {wordmark}
        </p>
      </div>
    </footer>
  );
}

export default FooterWordmarkNewsletter;
