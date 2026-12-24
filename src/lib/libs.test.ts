import { describe, expect, it } from "bun:test";
import type { CategoryDef, ComponentMeta, RegistryIndexEntry } from "@/registry/types";
import { cn } from "./utils";
import { TENON_GLOBALS_CSS_SNIPPET, TENON_UTILS_SNIPPET } from "./theme-tokens";
import {
  DEFAULT_PROMPT_OPTIONS,
  PROMPT_PRESETS,
  buildComponentPrompt,
  buildPagePrompt,
} from "./prompt-builder";
import { filterAndSortComponents } from "./search";
import {
  GITHUB_URL,
  SITE_ALTERNATE_NAMES,
  SITE_NAME,
  SITE_URL,
  buildCategoryJsonLd,
  buildCategoryMetadata,
  buildCollectionJsonLd,
  buildComponentJsonLd,
  buildComponentMetadata,
  buildRootMetadata,
  buildWebsiteJsonLd,
  getSiteHost,
  resolveSiteUrl,
  stripBrandSuffix,
} from "./seo";
import {
  clearSavedSlugs,
  getSavedSlugs,
  isSavedSlug,
  reorderSavedSlugs,
  toggleSavedSlug,
} from "./bookmarks";

const SAMPLE_HERO: RegistryIndexEntry = {
  slug: "kinetic-split-hero",
  title: "Kinetic Split Hero",
  exportName: "KineticSplitHero",
  description: "Split-screen editorial hero with bold headline hierarchy and parallax media frame.",
  category: "hero-sections",
  family: "Marketing & Narrative",
  tags: ["hero", "split", "editorial", "saas"],
  featured: true,
  trending: true,
  wave: 1,
  addedAt: "2026-03-10",
  isAnimated: true,
  motionLevel: "animated",
  dependencies: ["framer-motion", "lucide-react"],
  isClientComponent: true,
  supportsDarkMode: true,
  previewHeight: "lg",
  assets: ["/media/heroes/studio.webp"],
  props: [
    {
      name: "headline",
      type: "string",
      defaultValue: '"Ship interfaces with craft"',
      description: "Primary display headline displayed in the left column.",
    },
  ],
  usageSnippet: `<KineticSplitHero headline="Build faster" />`,
  seo: {
    title: "Kinetic Split Hero — React & Tailwind CSS Component",
    description: "Responsive split-screen hero component built with Next.js and Tailwind CSS v4.",
    keywords: ["split hero", "animated hero", "landing page"],
  },
  relatedSlugs: ["calm-pricing-grid"],
  promptSpec: {
    purpose: "Anchor the top of a product marketing page with a sharp value proposition and framed visual.",
    visualMood: "Crisp architectural studio aesthetic with generous whitespace and sharp hairline dividers.",
    layoutStructure: "Two-column 55/45 desktop grid placing eyebrow, H1, lead copy, and CTAs opposite a framed media column.",
    typographyAndColor: "Display H1 at 56px tight tracking paired with zinc muted body text and high-contrast primary action.",
    motionSpec: "Staggered Framer Motion fade-up on headline and actions with subtle vertical settle on the media frame.",
    responsiveBehavior: "Collapses to a single stacked column below 1024px with media tucked below the CTA row.",
    adaptationNotes: "Swap the media frame for an interactive product screenshot, video preview, or code window.",
    customizationHooks: ["Headline copy and accent span", "Dual CTA button labels and routes", "Right-column aspect ratio"],
  },
  sourcePath: "src/registry/components/hero-sections/kinetic-split-hero.tsx",
  codeSizeBytes: 4200,
  lineCount: 145,
};

const SAMPLE_PRICING: RegistryIndexEntry = {
  slug: "calm-pricing-grid",
  title: "Calm Pricing Grid",
  exportName: "CalmPricingGrid",
  description: "Three-tier SaaS pricing table with accessible monthly and annual billing toggle.",
  category: "pricing-sections",
  family: "Social Proof & Conversion",
  tags: ["pricing", "saas", "toggle"],
  featured: false,
  wave: 2,
  addedAt: "2026-04-01",
  isAnimated: false,
  motionLevel: "static",
  dependencies: ["lucide-react"],
  isClientComponent: true,
  supportsDarkMode: true,
  assets: [],
  props: [],
  usageSnippet: `<CalmPricingGrid />`,
  seo: {
    title: "Calm Pricing Grid — React & Tailwind CSS Component",
    description: "Three-tier pricing section with billing cycle switch.",
    keywords: ["pricing table", "saas plans", "billing toggle"],
  },
  relatedSlugs: ["kinetic-split-hero"],
  promptSpec: {
    purpose: "Present transparent subscription plans with an instant highlight on the recommended tier.",
    visualMood: "Calm, trustworthy ledger feel with crisp borders and tabular numerals.",
    layoutStructure: "Centered header and toggle above a 3-column equal-height card grid.",
    typographyAndColor: "Tabular price figures with subtle muted billing notes and brand ring on the featured tier.",
    motionSpec: "Instant static price swap with subtle border highlight on hover.",
    responsiveBehavior: "Stacks vertically on mobile, shifts to 3 columns at lg breakpoint.",
    adaptationNotes: "Extend with a fourth enterprise row or annual discount badge.",
    customizationHooks: ["Plan tier array", "Annual discount percentage", "Featured tier flag"],
  },
  sourcePath: "src/registry/components/pricing-sections/calm-pricing-grid.tsx",
  codeSizeBytes: 3100,
  lineCount: 112,
};

const SAMPLE_SHADER: RegistryIndexEntry = {
  slug: "prism-mesh-bg",
  title: "Prism Mesh Background",
  exportName: "PrismMeshBackground",
  description: "Lightweight OGL shader mesh producing soft flowing gradients behind hero content.",
  category: "background-effects",
  family: "Effects & Primitives",
  tags: ["webgl", "shader", "background", "ogl"],
  featured: true,
  wave: 3,
  addedAt: "2026-02-15",
  isAnimated: true,
  motionLevel: "webgl",
  dependencies: ["ogl"],
  isClientComponent: true,
  supportsDarkMode: true,
  assets: [],
  props: [],
  usageSnippet: `<PrismMeshBackground />`,
  seo: {
    title: "Prism Mesh Background — WebGL Shader Component",
    description: "OGL ambient shader background for React and Next.js.",
    keywords: ["shader background", "webgl gradient", "ambient effect"],
  },
  relatedSlugs: ["kinetic-split-hero"],
  promptSpec: {
    purpose: "Provide atmospheric visual depth behind headlines without harming text contrast.",
    visualMood: "Luminous, soft-focus ambient light suited for modern developer tools.",
    layoutStructure: "Absolute full-bleed canvas container behind a z-10 content slot.",
    typographyAndColor: "Low-saturation indigo and slate uniform palette respecting light and dark mode.",
    motionSpec: "Slow continuous WebGL uniform drift throttled for GPU efficiency.",
    responsiveBehavior: "Fills parent container fluidly and updates DPR on resize.",
    adaptationNotes: "Adjust shader speed and color stops to align with brand tokens.",
    customizationHooks: ["Color uniform palette", "Drift speed multiplier", "Blur overlay opacity"],
  },
  sourcePath: "src/registry/components/background-effects/prism-mesh-bg.tsx",
  codeSizeBytes: 5100,
  lineCount: 180,
};

const SAMPLE_ALPHA_FAQ: RegistryIndexEntry = {
  slug: "accordion-faq",
  title: "Accordion FAQ",
  exportName: "AccordionFaq",
  description: "Keyboard-accessible expandable FAQ list with crisp divider lines.",
  category: "faq-sections",
  family: "Social Proof & Conversion",
  tags: ["faq", "accordion", "accessible"],
  featured: false,
  wave: 2,
  addedAt: "2026-01-20",
  isAnimated: false,
  motionLevel: "subtle",
  dependencies: ["lucide-react"],
  isClientComponent: true,
  supportsDarkMode: true,
  assets: [],
  props: [],
  usageSnippet: `<AccordionFaq />`,
  seo: {
    title: "Accordion FAQ — React & Tailwind CSS Component",
    description: "Clean expandable FAQ accordion component.",
    keywords: ["faq accordion", "questions", "help section"],
  },
  relatedSlugs: ["calm-pricing-grid"],
  promptSpec: {
    purpose: "Answer common product and billing questions concisely.",
    visualMood: "Editorial simplicity with generous vertical rhythm.",
    layoutStructure: "Two-column split with heading on the left and stacked disclosure items on the right.",
    typographyAndColor: "Medium-weight question labels paired with relaxed muted answer prose.",
    motionSpec: "Subtle height and chevron rotation CSS transition.",
    responsiveBehavior: "Stacks intro above accordion list below 768px.",
    adaptationNotes: "Pass categorized FAQ items or link to documentation.",
    customizationHooks: ["FAQ items array", "Default open index", "Support link CTA"],
  },
  sourcePath: "src/registry/components/faq-sections/accordion-faq.tsx",
  codeSizeBytes: 2400,
  lineCount: 90,
};

const SAMPLE_CATEGORY: CategoryDef = {
  slug: "hero-sections",
  name: "Hero Sections",
  shortName: "Heroes",
  family: "Marketing & Narrative",
  description: "High-impact landing page heroes with clean typography and split layouts.",
  seoTitle: "Free React & Tailwind CSS Hero Sections | Tenon UI",
  seoDescription: "Copy-paste hero sections built with Next.js and Tailwind CSS v4.",
  intro: "Open every page with clarity.",
  faqs: [
    {
      question: "Are hero sections mobile responsive?",
      answer: "Yes, every hero scales across mobile, tablet, and desktop breakpoints.",
    },
  ],
  relatedCategories: ["pricing-sections"],
};

describe("cn utility", () => {
  it("merges conditional classes and resolves Tailwind conflicts", () => {
    expect(cn("px-2 py-1", "px-4", false && "hidden", "text-sm")).toBe("py-1 px-4 text-sm");
  });
});

describe("theme tokens", () => {
  it("contains required Tailwind v4 semantic tokens and dark mode blocks", () => {
    for (const token of [
      '@import "tailwindcss";',
      "@custom-variant dark (&:is(.dark *));",
      "@theme inline",
      "--color-background",
      "--color-foreground",
      "--color-card",
      "--color-primary",
      "--color-secondary",
      "--color-muted",
      "--color-accent",
      "--color-border",
      "--color-brand",
      ":root {",
      ".dark {",
    ]) {
      expect(TENON_GLOBALS_CSS_SNIPPET).toContain(token);
    }
    expect(TENON_UTILS_SNIPPET).toContain("export function cn");
  });
});

describe("prompt builder", () => {
  it("exposes default options and all required presets", () => {
    expect(DEFAULT_PROMPT_OPTIONS.targetStack).toBe("nextjs-tailwind");
    const labels = PROMPT_PRESETS.map((p) => p.label);
    expect(labels).toContain("For Cursor");
    expect(labels).toContain("For Claude");
    expect(labels).toContain("Adapt to SaaS");
    expect(labels).toContain("Minimal Motion");
    expect(labels).toContain("Plain HTML");
  });

  it("interpolates component-specific promptSpec fields", () => {
    const prompt = buildComponentPrompt(
      SAMPLE_HERO,
      `import { motion } from "framer-motion";\nexport function KineticSplitHero() { return <section />; }`,
      { targetStack: "nextjs-tailwind", motionIntensity: "full", includeSourceHint: true }
    );

    expect(prompt).toContain(SAMPLE_HERO.title);
    expect(prompt).toContain(SAMPLE_HERO.promptSpec.purpose);
    expect(prompt).toContain(SAMPLE_HERO.promptSpec.visualMood);
    expect(prompt).toContain(SAMPLE_HERO.promptSpec.layoutStructure);
    expect(prompt).toContain(SAMPLE_HERO.promptSpec.typographyAndColor);
    expect(prompt).toContain(SAMPLE_HERO.promptSpec.motionSpec);
    expect(prompt).toContain(SAMPLE_HERO.promptSpec.responsiveBehavior);
    expect(prompt).toContain(SAMPLE_HERO.promptSpec.adaptationNotes);
    expect(prompt).toContain(SAMPLE_HERO.promptSpec.customizationHooks[0]);
    expect(prompt).toContain("framer-motion");
    expect(prompt).toContain("Reference Implementation Snippet");
  });

  it("omits Framer Motion and React imports in html-tailwind mode", () => {
    const prompt = buildComponentPrompt(
      SAMPLE_HERO,
      `"use client";\nimport React from "react";\nimport { motion } from "framer-motion";\nexport function KineticSplitHero() { return <section>Hero</section>; }`,
      { targetStack: "html-tailwind", motionIntensity: "subtle", includeSourceHint: true }
    );

    expect(prompt).toContain("Semantic HTML5 + Tailwind CSS v4 + Vanilla JavaScript");
    expect(prompt).toContain("IntersectionObserver");
    expect(prompt.toLowerCase()).not.toContain("framer motion");
    expect(prompt.toLowerCase()).not.toContain("framer-motion");
    expect(prompt).not.toContain('import React from "react"');
    expect(prompt).not.toContain('"use client"');
  });

  it("omits motion libraries in static mode", () => {
    const prompt = buildComponentPrompt(SAMPLE_HERO, undefined, {
      targetStack: "nextjs-tailwind",
      motionIntensity: "static",
    });

    expect(prompt).toContain("Static (no scroll-triggered, entrance, or continuous animations)");
    expect(prompt.toLowerCase()).not.toContain("framer-motion");
    expect(prompt.toLowerCase()).not.toContain("framer motion");
  });

  it("supports rebrand mode with brand context and palette mood", () => {
    const prompt = buildComponentPrompt(SAMPLE_HERO, undefined, {
      outputMode: "rebrand",
      paletteMood: "emerald",
      brandContext: "Harborline Logistics — maritime freight telemetry for port operators.",
    });

    expect(prompt).toContain("Rebrand & Adapt");
    expect(prompt).toContain("Signal Emerald");
    expect(prompt).toContain("Harborline Logistics — maritime freight telemetry for port operators.");
  });

  it("builds a cohesive multi-section page prompt in exact order", () => {
    const pagePrompt = buildPagePrompt([SAMPLE_HERO, SAMPLE_PRICING, SAMPLE_ALPHA_FAQ], {
      paletteMood: "indigo",
      brandContext: "Fieldnote Cloud — collaborative product discovery workspace.",
    });

    expect(pagePrompt).toContain("3-Section Page");
    expect(pagePrompt).toContain("1. Kinetic Split Hero");
    expect(pagePrompt).toContain("2. Calm Pricing Grid");
    expect(pagePrompt).toContain("3. Accordion FAQ");
    expect(pagePrompt).toContain("Fieldnote Cloud");
    expect(pagePrompt).toContain("Electric Indigo");
    expect(pagePrompt.indexOf("1. Kinetic Split Hero")).toBeLessThan(
      pagePrompt.indexOf("2. Calm Pricing Grid")
    );
    expect(pagePrompt.indexOf("2. Calm Pricing Grid")).toBeLessThan(
      pagePrompt.indexOf("3. Accordion FAQ")
    );
  });

  it("handles empty page prompt gracefully", () => {
    const emptyPrompt = buildPagePrompt([]);
    expect(emptyPrompt).toContain("No components are currently selected");
  });
});

describe("filterAndSortComponents", () => {
  const dataset: RegistryIndexEntry[] = [
    SAMPLE_HERO,
    SAMPLE_PRICING,
    SAMPLE_SHADER,
    SAMPLE_ALPHA_FAQ,
  ];

  it("returns empty array cleanly for unmatched queries", () => {
    expect(filterAndSortComponents(dataset, { query: "nonexistent-xyz-component" })).toEqual([]);
  });

  it("scores multi-field search across title, tags, category, and keywords", () => {
    const byKeyword = filterAndSortComponents(dataset, { query: "billing toggle" });
    expect(byKeyword.map((i) => i.slug)).toEqual(["calm-pricing-grid"]);

    const byTag = filterAndSortComponents(dataset, { query: "webgl" });
    expect(byTag.map((i) => i.slug)).toEqual(["prism-mesh-bg"]);
  });

  it("combines multiple facet filters accurately", () => {
    const filtered = filterAndSortComponents(dataset, {
      family: "Social Proof & Conversion",
      dependency: "lucide-react",
      motion: "static",
    });
    expect(filtered.map((i) => i.slug)).toEqual(["calm-pricing-grid"]);
  });

  it("supports all 4 sort options without mutating input", () => {
    const featured = filterAndSortComponents(dataset, { sort: "featured" });
    expect(featured[0].slug).toBe("kinetic-split-hero");
    expect(featured[1].slug).toBe("prism-mesh-bg");

    const newest = filterAndSortComponents(dataset, { sort: "newest" });
    expect(newest.map((i) => i.slug)).toEqual([
      "calm-pricing-grid",
      "kinetic-split-hero",
      "prism-mesh-bg",
      "accordion-faq",
    ]);

    const animated = filterAndSortComponents(dataset, { sort: "animated" });
    expect(animated[0].slug).toBe("prism-mesh-bg");
    expect(animated[1].slug).toBe("kinetic-split-hero");
    expect(animated[3].slug).toBe("calm-pricing-grid");

    const az = filterAndSortComponents(dataset, { sort: "az" });
    expect(az.map((i) => i.title)).toEqual([
      "Accordion FAQ",
      "Calm Pricing Grid",
      "Kinetic Split Hero",
      "Prism Mesh Background",
    ]);

    // Verify original dataset order remained untouched
    expect(dataset[0].slug).toBe("kinetic-split-hero");
  });
});

describe("seo helpers", () => {
  it("normalizes site URLs safely without throwing", () => {
    expect(resolveSiteUrl("https://custom.example///")).toBe("https://custom.example");
    expect(resolveSiteUrl("  https://custom.example/docs/  ")).toBe("https://custom.example/docs");
    expect(resolveSiteUrl("")).toBe("https://tenon-ui.vercel.app");
    expect(resolveSiteUrl("   ")).toBe("https://tenon-ui.vercel.app");
    expect(resolveSiteUrl("not-a-url")).toBe("https://tenon-ui.vercel.app");
    expect(resolveSiteUrl("ftp://custom.example")).toBe("https://tenon-ui.vercel.app");
    expect(getSiteHost()).toBe(new URL(SITE_URL).host);
  });

  it("strips trailing brand suffixes cleanly without double-branding", () => {
    expect(stripBrandSuffix("Hero Sections | Tenon UI")).toBe("Hero Sections");
    expect(stripBrandSuffix("Card — Tenon UI")).toBe("Card");
    expect(stripBrandSuffix("Grid - TenonUI")).toBe("Grid");
    expect(stripBrandSuffix("Hero | tenon ui — TenonUI  ")).toBe("Hero");
    expect(stripBrandSuffix("Kinetic Split Hero")).toBe("Kinetic Split Hero");
  });

  it("builds root, component, and category metadata with canonical URLs and googleBot robots", () => {
    const root = buildRootMetadata();
    expect(root.alternates?.canonical).toBe(SITE_URL);
    expect(root.openGraph?.siteName).toBe(SITE_NAME);
    expect(root.applicationName).toBe(SITE_NAME);
    expect(root.robots).toEqual({
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    });

    const comp = buildComponentMetadata(SAMPLE_HERO as ComponentMeta);
    const expectedCompTitle = stripBrandSuffix(SAMPLE_HERO.seo.title);
    expect(comp.title).toBe(expectedCompTitle);
    expect(comp.alternates?.canonical).toBe(`${SITE_URL}/components/${SAMPLE_HERO.slug}`);
    expect(comp.openGraph?.title).toBe(`${expectedCompTitle} | ${SITE_NAME}`);
    expect(comp.twitter?.title).toBe(`${expectedCompTitle} | ${SITE_NAME}`);

    const brandedComp = buildComponentMetadata({
      ...SAMPLE_HERO,
      seo: { ...SAMPLE_HERO.seo, title: "Kinetic Split Hero | Tenon UI" },
    } as ComponentMeta);
    expect(brandedComp.title).toBe("Kinetic Split Hero");
    expect(brandedComp.openGraph?.title).toBe(`Kinetic Split Hero | ${SITE_NAME}`);

    const cat = buildCategoryMetadata(SAMPLE_CATEGORY, 12);
    expect(cat.title).toBe("Free React & Tailwind CSS Hero Sections");
    expect(cat.alternates?.canonical).toBe(`${SITE_URL}/categories/hero-sections`);
    expect(cat.openGraph?.title).toBe(`Free React & Tailwind CSS Hero Sections | ${SITE_NAME}`);
    expect(cat.twitter?.title).toBe(`Free React & Tailwind CSS Hero Sections | ${SITE_NAME}`);
    expect(cat.description).toContain("12");
  });

  it("builds website JSON-LD graph with Organization, WebSite, and SoftwareApplication entity signals", () => {
    const jsonLd = buildWebsiteJsonLd();
    const graph = jsonLd["@graph"] as Array<Record<string, unknown>>;

    const orgNode = graph.find((node) => node["@type"] === "Organization");
    const websiteNode = graph.find((node) => node["@type"] === "WebSite");
    const appNode = graph.find((node) => node["@type"] === "SoftwareApplication");

    expect(orgNode).toBeDefined();
    expect(orgNode?.["@id"]).toBe(`${SITE_URL}/#organization`);
    expect(orgNode?.alternateName).toEqual([...SITE_ALTERNATE_NAMES]);
    expect(orgNode?.sameAs).toEqual([GITHUB_URL, "https://www.npmjs.com/package/tenon-ui"]);

    expect(websiteNode).toBeDefined();
    expect(websiteNode?.["@id"]).toBe(`${SITE_URL}/#website`);
    expect(websiteNode?.alternateName).toEqual([...SITE_ALTERNATE_NAMES]);
    const potentialAction = websiteNode?.potentialAction as Record<string, unknown>;
    expect(potentialAction["@type"]).toBe("SearchAction");

    expect(appNode).toBeDefined();
    expect(appNode?.codeRepository).toBe(GITHUB_URL);
    expect(appNode?.license).toBe("https://opensource.org/licenses/MIT");
  });

  it("builds collection JSON-LD with normalized route paths and breadcrumbs", () => {
    const jsonLd = buildCollectionJsonLd(
      "All Components | Tenon UI",
      "Browse all components.",
      "components/"
    );
    const graph = jsonLd["@graph"] as Array<Record<string, unknown>>;
    const collectionNode = graph.find((node) => node["@type"] === "CollectionPage");
    const breadcrumbNode = graph.find((node) => node["@type"] === "BreadcrumbList");

    expect(collectionNode).toBeDefined();
    expect(collectionNode?.name).toBe("All Components");
    expect(collectionNode?.url).toBe(`${SITE_URL}/components`);

    const crumbs = breadcrumbNode?.itemListElement as Array<Record<string, unknown>>;
    expect(crumbs.length).toBe(2);
    expect(crumbs[0].item).toBe(SITE_URL);
    expect(crumbs[1].name).toBe("All Components");
    expect(crumbs[1].item).toBe(`${SITE_URL}/components`);
  });

  it("builds component JSON-LD with MIT license, repository, author, and BreadcrumbList", () => {
    const jsonLd = buildComponentJsonLd(SAMPLE_HERO);
    const graph = jsonLd["@graph"] as Array<Record<string, unknown>>;
    const sourceNode = graph.find((node) => node["@type"] === "SoftwareSourceCode");
    const breadcrumbNode = graph.find((node) => node["@type"] === "BreadcrumbList");

    expect(sourceNode).toBeDefined();
    expect(sourceNode?.license).toBe("https://opensource.org/licenses/MIT");
    expect(sourceNode?.codeRepository).toBe(GITHUB_URL);
    expect(sourceNode?.author).toEqual({ "@id": `${SITE_URL}/#organization` });
    expect(sourceNode?.programmingLanguage).toBe("TypeScript");
    expect(sourceNode?.runtimePlatform).toBe("React / Next.js");

    expect(breadcrumbNode).toBeDefined();
    const crumbs = breadcrumbNode?.itemListElement as Array<Record<string, unknown>>;
    expect(crumbs.length).toBe(4);
    expect(crumbs[2].name).toBe("Hero Sections");
    expect(crumbs[3].name).toBe(SAMPLE_HERO.title);
  });

  it("builds category JSON-LD with CollectionPage, BreadcrumbList, and FAQPage", () => {
    const jsonLd = buildCategoryJsonLd(SAMPLE_CATEGORY, [SAMPLE_HERO]);
    const types = (jsonLd["@graph"] as Array<Record<string, unknown>>).map((n) => n["@type"]);
    expect(types).toContain("CollectionPage");
    expect(types).toContain("BreadcrumbList");
    expect(types).toContain("FAQPage");

    const noFaqCat: CategoryDef = { ...SAMPLE_CATEGORY, faqs: [] };
    const noFaqJsonLd = buildCategoryJsonLd(noFaqCat, [SAMPLE_HERO]);
    const noFaqTypes = (noFaqJsonLd["@graph"] as Array<Record<string, unknown>>).map(
      (n) => n["@type"]
    );
    expect(noFaqTypes).not.toContain("FAQPage");
  });
});

describe("bookmarks SSR safety", () => {
  it("handles missing window gracefully without throwing", () => {
    expect(getSavedSlugs()).toEqual([]);
    expect(isSavedSlug("kinetic-split-hero")).toBe(false);
    expect(toggleSavedSlug("kinetic-split-hero")).toEqual(["kinetic-split-hero"]);
    expect(reorderSavedSlugs(["a", "b", "a"])).toEqual(["a", "b"]);
    expect(() => clearSavedSlugs()).not.toThrow();
  });
});
