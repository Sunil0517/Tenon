import * as React from "react";
import type { Metadata } from "next";
import { REGISTRY_INDEX } from "@/registry/index.generated";
import { CATEGORIES } from "@/registry/categories";
import { ExplorerClient } from "@/components/explorer/ExplorerClient";
import { buildCollectionJsonLd, SITE_NAME, SITE_URL } from "@/lib/seo";

const TITLE = "All Components — Free React & Tailwind UI Library";
const DESCRIPTION =
  "Browse, filter, and live-preview standalone React, Next.js, and Tailwind CSS v4 components. Copy TSX source code or structured AI prompts.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/components` },
  openGraph: {
    siteName: SITE_NAME,
    title: `${TITLE} | ${SITE_NAME}`,
    description:
      "Search and filter open-source React & Tailwind CSS v4 components with live viewport previews and AI prompt specs.",
    url: `${SITE_URL}/components`,
  },
};

export default function ComponentsPage() {
  const jsonLd = buildCollectionJsonLd(TITLE, DESCRIPTION, "/components");

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="pb-6">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand">
          Component Library
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          All Components
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Explore {REGISTRY_INDEX.length} modular sections across {CATEGORIES.length}{" "}
          categories. Filter by motion level, family, or package dependency.
        </p>
      </div>

      <React.Suspense
        fallback={
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-72 rounded-xl border border-border tenon-skeleton"
              />
            ))}
          </div>
        }
      >
        <ExplorerClient items={REGISTRY_INDEX} />
      </React.Suspense>
    </div>
  );
}
