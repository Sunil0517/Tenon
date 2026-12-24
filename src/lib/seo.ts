import type { Metadata } from "next";
import { getCategoryBySlug } from "@/registry/categories";
import type { CategoryDef, ComponentMeta, RegistryIndexEntry } from "@/registry/types";

export const SITE_NAME = "Tenon UI";
export const SITE_ALTERNATE_NAMES = ["TenonUI", "Tenon"] as const;
export const GITHUB_URL = "https://github.com/Sunil0517/Tenon";

const DEFAULT_SITE_URL = "https://tenon-rho.vercel.app";

export function resolveSiteUrl(raw?: string): string {
  const trimmed = raw?.trim();
  if (!trimmed) {
    return DEFAULT_SITE_URL;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return DEFAULT_SITE_URL;
    }
    const cleanPath = parsed.pathname.replace(/\/+$/, "");
    return `${parsed.origin}${cleanPath}`;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const SITE_URL = resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export function getSiteHost(): string {
  return new URL(SITE_URL).host;
}

const BRAND_SUFFIX_PATTERN = /\s*[|—-]\s*(?:Tenon UI|TenonUI)$/i;

export function stripBrandSuffix(title: string): string {
  let result = title.trim();
  while (BRAND_SUFFIX_PATTERN.test(result)) {
    result = result.replace(BRAND_SUFFIX_PATTERN, "").trim();
  }
  return result;
}

const DEFAULT_TITLE = `${SITE_NAME} — Open-Source React & Tailwind CSS Component Library`;
const DEFAULT_DESCRIPTION =
  "Free, open-source React, Next.js, and Tailwind CSS v4 component library with live previews, light/dark themes, and structured AI prompts.";

export function buildRootMetadata(): Metadata {
  const googleVerification =
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() ||
    "d0b4qiSvK42c4FqNV14ZMitGXYVU5cE02iTAjMwfO9U";

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: DEFAULT_TITLE,
      template: `%s | ${SITE_NAME}`,
    },
    description: DEFAULT_DESCRIPTION,
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: GITHUB_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "technology",
    keywords: [
      "Tenon UI",
      "TenonUI",
      "tenon-ui CLI",
      "React components",
      "Next.js UI library",
      "Tailwind CSS v4",
      "copy-paste components",
      "open source UI",
      "AI UI prompts",
      "Framer Motion",
    ],
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    alternates: {
      canonical: SITE_URL,
      types: {
        "text/plain": `${SITE_URL}/llms.txt`,
      },
    },
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/icon", type: "image/png", sizes: "48x48" },
      ],
      shortcut: "/favicon.svg",
      apple: [{ url: "/apple-icon", type: "image/png", sizes: "180x180" }],
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      url: SITE_URL,
    },
    twitter: {
      card: "summary_large_image",
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
    },
    ...(googleVerification ? { verification: { google: googleVerification } } : {}),
  };
}

export function buildComponentMetadata(meta: ComponentMeta): Metadata {
  const canonicalUrl = `${SITE_URL}/components/${meta.slug}`;
  const title = stripBrandSuffix(meta.seo.title || `${meta.title} — React & Tailwind CSS Component`);
  const socialTitle = `${title} | ${SITE_NAME}`;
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
      title: socialTitle,
      description,
      url: canonicalUrl,
      tags: meta.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
    },
  };
}

export function buildCategoryMetadata(category: CategoryDef, count: number): Metadata {
  const canonicalUrl = `${SITE_URL}/categories/${category.slug}`;
  const title = stripBrandSuffix(
    category.seoTitle || `${category.name} — React & Tailwind CSS Components`
  );
  const socialTitle = `${title} | ${SITE_NAME}`;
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
      title: socialTitle,
      description,
      url: canonicalUrl,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
    },
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: [...SITE_ALTERNATE_NAMES],
        url: SITE_URL,
        logo: `${SITE_URL}/icon`,
        sameAs: [GITHUB_URL, "https://www.npmjs.com/package/tenon-ui"],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        alternateName: [...SITE_ALTERNATE_NAMES],
        url: SITE_URL,
        description: DEFAULT_DESCRIPTION,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/components?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "SoftwareApplication",
        name: SITE_NAME,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        codeRepository: GITHUB_URL,
        license: "https://opensource.org/licenses/MIT",
        url: SITE_URL,
      },
    ],
  };
}

export function buildCollectionJsonLd(title: string, description: string, routePath: string) {
  const cleanTitle = stripBrandSuffix(title);
  const cleanPath = routePath.trim().replace(/^\/+/, "").replace(/\/+$/, "");
  const normalizedPath = cleanPath ? `/${cleanPath}` : "";
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: cleanTitle,
        description,
        url: canonicalUrl,
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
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
          ...(normalizedPath
            ? [
                {
                  "@type": "ListItem",
                  position: 2,
                  name: cleanTitle,
                  item: canonicalUrl,
                },
              ]
            : []),
        ],
      },
    ],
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
        codeRepository: GITHUB_URL,
        license: "https://opensource.org/licenses/MIT",
        keywords: meta.seo.keywords.join(", "),
        datePublished: meta.addedAt,
        author: {
          "@id": `${SITE_URL}/#organization`,
        },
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
