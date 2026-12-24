import type { Metadata } from "next";
import { getCategoryBySlug } from "@/registry/categories";
import type { CategoryDef, ComponentMeta, RegistryIndexEntry } from "@/registry/types";

export const SITE_NAME = "Tenon UI";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://tenon.dev").replace(
  /\/$/,
  ""
);

const DEFAULT_DESCRIPTION =
  "Free, open-source React, Next.js, and Tailwind CSS v4 component library with live previews, light/dark themes, and structured AI prompts.";

export function buildRootMetadata(): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${SITE_NAME} — Open-Source React & Tailwind CSS Component Library`,
      template: `%s | ${SITE_NAME}`,
    },
    description: DEFAULT_DESCRIPTION,
    keywords: [
      "React components",
      "Next.js UI library",
      "Tailwind CSS v4",
      "copy-paste components",
      "open source UI",
      "AI UI prompts",
      "Framer Motion",
    ],
    alternates: {
      canonical: SITE_URL,
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: `${SITE_NAME} — Open-Source React & Tailwind CSS Component Library`,
      description: DEFAULT_DESCRIPTION,
      url: SITE_URL,
    },
    twitter: {
      card: "summary_large_image",
      title: `${SITE_NAME} — Open-Source React & Tailwind CSS Component Library`,
      description: DEFAULT_DESCRIPTION,
    },
  };
}

export function buildComponentMetadata(meta: ComponentMeta): Metadata {
  const canonicalUrl = `${SITE_URL}/components/${meta.slug}`;
  const title = meta.seo.title || `${meta.title} — React & Tailwind CSS Component`;
  const description = meta.seo.description || meta.description;

  return {
    title,
    description,
    keywords: meta.seo.keywords.length > 0 ? meta.seo.keywords : meta.tags,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      title,
      description,
      url: canonicalUrl,
      tags: meta.tags,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function buildCategoryMetadata(category: CategoryDef, count: number): Metadata {
  const canonicalUrl = `${SITE_URL}/categories/${category.slug}`;
  const title = category.seoTitle || `${category.name} — React & Tailwind CSS Components`;
  const baseDesc = category.seoDescription || category.description;
  const description =
    count > 0 && !baseDesc.includes(String(count))
      ? `${count} ${category.name.toLowerCase()} for React, Next.js, and Tailwind CSS v4. ${baseDesc}`
      : baseDesc;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: canonicalUrl,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/components?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildComponentJsonLd(meta: ComponentMeta) {
  const canonicalUrl = `${SITE_URL}/components/${meta.slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        name: meta.title,
        description: meta.seo.description || meta.description,
        url: canonicalUrl,
        codeSampleType: "full (compile ready) solution",
        programmingLanguage: "TypeScript",
        runtimePlatform: "React / Next.js",
        license: "https://opensource.org/licenses/MIT",
        keywords: meta.seo.keywords.join(", "),
        datePublished: meta.addedAt,
        isPartOf: {
          "@type": "WebSite",
          name: SITE_NAME,
          url: SITE_URL,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Components",
            item: `${SITE_URL}/components`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: getCategoryBySlug(meta.category)?.name ?? meta.category,
            item: `${SITE_URL}/categories/${meta.category}`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: meta.title,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };
}

export function buildCategoryJsonLd(category: CategoryDef, items: RegistryIndexEntry[]) {
  const canonicalUrl = `${SITE_URL}/categories/${category.slug}`;

  const graph: Array<Record<string, unknown>> = [
    {
      "@type": "CollectionPage",
      name: category.name,
      description: category.seoDescription || category.description,
      url: canonicalUrl,
      numberOfItems: items.length,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: items.length,
        itemListElement: items.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: item.title,
          url: `${SITE_URL}/components/${item.slug}`,
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Categories",
          item: `${SITE_URL}/categories`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: category.name,
          item: canonicalUrl,
        },
      ],
    },
  ];

  if (category.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: category.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
