import type { CategoryDef, ComponentCategorySlug, ComponentFamily } from "./types";

export const FAMILIES: ComponentFamily[] = [
  "Marketing & Narrative",
  "Navigation",
  "Social Proof & Conversion",
  "Dynamic & Media",
  "Effects & Primitives",
];

export const CATEGORIES: CategoryDef[] = [
  {
    slug: "hero-sections",
    name: "Hero Sections",
    shortName: "Heroes",
    family: "Marketing & Narrative",
    description: "High-impact landing page heroes with clean typography, split layouts, carousels, and scroll motion.",
    seoTitle: "Free React & Tailwind CSS Hero Sections | Tenon UI",
    seoDescription: "Copy-paste animated and minimal hero sections built with Next.js, React, and Tailwind CSS v4. Includes light/dark themes and AI prompts.",
    intro: "Open every page with clarity. Tenon hero sections pair expressive layouts, crisp responsive typography, and optional Framer Motion choreography—all extracted as standalone TSX you can paste straight into Next.js.",
    faqs: [
      {
        question: "Are these hero sections responsive on mobile and tablet?",
        answer: "Yes. Every hero adapts cleanly across 375px mobile, 768px tablet, and wide desktop viewports with fluid typography and stacked action buttons.",
      },
      {
        question: "Do I need Framer Motion for every hero?",
        answer: "No. Static heroes ship zero animation dependencies, while animated heroes note Framer Motion clearly in their installation panel.",
      },
    ],
    relatedCategories: ["navigation-headers", "feature-sections", "cta-sections", "background-effects"],
  },
  {
    slug: "navigation-headers",
    name: "Navigation Headers",
    shortName: "Headers",
    family: "Navigation",
    description: "Responsive navbars, floating glass pills, mega-menus, and mobile drawers built for modern apps.",
    seoTitle: "Free React & Tailwind Navbar & Header Components | Tenon UI",
    seoDescription: "Modern copy-paste navigation bars, floating capsule headers, and responsive mobile menus for React, Next.js, and Tailwind CSS v4.",
    intro: "From ultra-minimal single-row bars to frosted floating capsules and full-screen editorial menus, every header handles desktop and mobile navigation cleanly with semantic Tailwind tokens.",
    faqs: [
      {
        question: "Do the navigation headers include mobile menus?",
        answer: "Yes. Headers include responsive mobile triggers and accessible drawer or panel transitions for smaller screens.",
      },
    ],
    relatedCategories: ["footers", "hero-sections", "utility-pages"],
  },
  {
    slug: "footers",
    name: "Footers",
    shortName: "Footers",
    family: "Navigation",
    description: "Multi-column SaaS footers, display CTA footers, curtain reveals, and minimal brand wordmarks.",
    seoTitle: "Free React & Tailwind Footer Components | Tenon UI",
    seoDescription: "Clean multi-column, newsletter, and animated reveal footers built for Next.js and Tailwind CSS v4 with full dark mode support.",
    intro: "Finish pages with structure instead of an afterthought. Browse multi-column sitemap footers, dramatic oversized wordmarks, and integrated newsletter strips.",
    faqs: [
      {
        question: "Can I customize the sitemap columns and social links?",
        answer: "Yes. Every footer exposes typed props with realistic defaults so you can pass your own link groups, copyright line, and brand mark.",
      },
    ],
    relatedCategories: ["navigation-headers", "cta-sections", "forms-newsletters"],
  },
  {
    slug: "bento-grids",
    name: "Bento Grids",
    shortName: "Bento Grids",
    family: "Marketing & Narrative",
    description: "Asymmetric showcase grids for product highlights, interactive tiles, and visual storytelling.",
    seoTitle: "Free React & Tailwind Bento Grid Components | Tenon UI",
    seoDescription: "Copy-paste asymmetric Bento Grid layouts for React, Next.js, and Tailwind CSS v4 with crisp spacing, dark mode, and AI prompts.",
    intro: "Pack rich product narratives into balanced asymmetric grids. Each bento layout collapses gracefully on mobile while keeping clear visual rhythm on desktop.",
    faqs: [
      {
        question: "How do Bento Grids adapt to smaller viewports?",
        answer: "Span rules activate at md/lg breakpoints so mobile displays a clean, legible single-column or compact two-column flow.",
      },
    ],
    relatedCategories: ["feature-sections", "portfolios-galleries", "stats-metrics"],
  },
  {
    slug: "background-effects",
    name: "Background Effects",
    shortName: "Backgrounds",
    family: "Effects & Primitives",
    description: "Lightweight WebGL shaders and GPU-composited ambient backgrounds powered by OGL and Canvas.",
    seoTitle: "Free WebGL & Animated Tailwind Background Effects | Tenon UI",
    seoDescription: "Copy-paste beams, auroras, flowing lines, ripples, molten metal, and sparkle backgrounds built for React and Next.js.",
    intro: "Add subtle depth without dragging down frame rates. These ambient shader and canvas backgrounds use OGL and clean CSS/Canvas loops with reduced-motion respect.",
    faqs: [
      {
        question: "Are WebGL backgrounds heavy on performance?",
        answer: "These effects use OGL—a tiny WebGL library much lighter than Three.js—and throttle cleanly on resize and unmount.",
      },
    ],
    relatedCategories: ["hero-sections", "cta-sections", "interactive-ui"],
  },
  {
    slug: "feature-sections",
    name: "Feature Sections",
    shortName: "Features",
    family: "Marketing & Narrative",
    description: "Sticky showcases, interactive tabs, comparison splits, icon grids, and capability matrices.",
    seoTitle: "Free React & Tailwind Feature Section Components | Tenon UI",
    seoDescription: "36 copy-paste feature sections including sticky scrolls, tabbed showcases, card grids, and interactive comparisons for Tailwind CSS v4.",
    intro: "Explain complex products simply. Explore alternating splits, sticky scroll chapters, interactive dials, tab rails, and high-signal feature matrices.",
    faqs: [
      {
        question: "Can I use these feature sections in Server Components?",
        answer: "Static feature grids have zero 'use client' directives and render straight on the server in Next.js App Router.",
      },
    ],
    relatedCategories: ["bento-grids", "process-timelines", "pricing-sections", "cta-sections"],
  },
  {
    slug: "pricing-sections",
    name: "Pricing Sections",
    shortName: "Pricing",
    family: "Social Proof & Conversion",
    description: "Billing toggles, three-tier SaaS cards, comparison matrices, and usage-based pricing blocks.",
    seoTitle: "Free React & Tailwind Pricing Table Components | Tenon UI",
    seoDescription: "Copy-paste SaaS pricing tables with monthly/annual toggles, feature comparison matrices, and dark mode for Next.js and Tailwind CSS v4.",
    intro: "Present pricing clearly with scannable tiers, highlighted recommended plans, accessible billing toggles, and full comparison matrices.",
    faqs: [
      {
        question: "Do the pricing toggles actually recalculate prices?",
        answer: "Yes. Interactive billing toggles switch between monthly and annual pricing states cleanly with accessible controls.",
      },
    ],
    relatedCategories: ["faq-sections", "cta-sections", "testimonials", "feature-sections"],
  },
  {
    slug: "cta-sections",
    name: "CTA Sections",
    shortName: "CTAs",
    family: "Social Proof & Conversion",
    description: "Focused conversion bands, aurora beam banners, countdown strips, and split image CTAs.",
    seoTitle: "Free React & Tailwind Call-to-Action Components | Tenon UI",
    seoDescription: "High-converting call-to-action sections built for React, Next.js, and Tailwind CSS v4 with clean semantic tokens and AI prompts.",
    intro: "Close pages with decisive, uncluttered calls to action. Pick from quiet editorial strips, visual split banners, and animated beam spotlights.",
    faqs: [
      {
        question: "How do I change the primary button accent?",
        answer: "All CTA sections use Tailwind v4 semantic tokens (`bg-primary`, `text-primary-foreground`, `bg-brand`), so changing one CSS variable updates them globally.",
      },
    ],
    relatedCategories: ["hero-sections", "pricing-sections", "footers", "forms-newsletters"],
  },
  {
    slug: "interactive-ui",
    name: "Interactive UI",
    shortName: "Interactive",
    family: "Effects & Primitives",
    description: "Expressive globes, dotted world maps, curved integration diagrams, and scroll-linked reveals.",
    seoTitle: "Free Interactive React UI Components | Tenon UI",
    seoDescription: "Copy-paste interactive globes, world maps, curved integration flows, and scroll reveal primitives for React and Tailwind CSS v4.",
    intro: "Purpose-built interactive visual pieces that turn technical architecture, global reach, and integrations into memorable UI moments.",
    faqs: [
      {
        question: "Are the interactive diagrams responsive?",
        answer: "Yes. Containers scale fluidly and gracefully adapt coordinates and strokes across viewport sizes.",
      },
    ],
    relatedCategories: ["background-effects", "feature-sections", "stats-metrics"],
  },
  {
    slug: "testimonials",
    name: "Testimonials",
    shortName: "Testimonials",
    family: "Social Proof & Conversion",
    description: "3D marquee walls, editorial quote sliders, masonry reviews, and community bento walls.",
    seoTitle: "Free React & Tailwind Testimonial Components | Tenon UI",
    seoDescription: "Social proof walls, quote carousels, and animated testimonial marquees for React, Next.js, and Tailwind CSS v4.",
    intro: "Showcase authentic customer proof using crisp typography, balanced avatars, and smooth optional marquee or slider interactions.",
    faqs: [
      {
        question: "Do these testimonial layouts support avatars and dark mode?",
        answer: "Yes. Every testimonial section includes responsive avatar framing, balanced quote hierarchy, and full Tailwind v4 light/dark theme tokens.",
      },
      {
        question: "Can animated marquee walls respect reduced motion?",
        answer: "Yes. Framer Motion marquee testimonials honor prefers-reduced-motion automatically so quotes stay readable for every visitor.",
      },
    ],
    relatedCategories: ["logo-clouds", "stats-metrics", "pricing-sections"],
  },
  {
    slug: "stats-metrics",
    name: "Stats & Metrics",
    shortName: "Stats",
    family: "Social Proof & Conversion",
    description: "KPI rows, odometer counters, animated rings, and kinetic impact narratives.",
    seoTitle: "Free React & Tailwind Stats & Metrics Sections | Tenon UI",
    seoDescription: "Copy-paste KPI grids, animated number counters, and metric showcases built with React, Next.js, and Tailwind CSS v4.",
    intro: "Make outcomes unmistakable with tabular numerals, crisp hierarchy, and restrained counter animations.",
    faqs: [
      {
        question: "Do stats sections prevent numbers from shifting horizontally?",
        answer: "Yes. Metrics use tabular-nums styling so counters and KPI rows stay rigidly aligned across mobile and desktop screens.",
      },
      {
        question: "Are the chart and metric visualizations dependency-free?",
        answer: "Yes. Metrics and progress rings use clean semantic HTML, CSS, SVG, or optional Framer Motion without heavy charting libraries.",
      },
    ],
    relatedCategories: ["testimonials", "logo-clouds", "bento-grids"],
  },
  {
    slug: "logo-clouds",
    name: "Logo Clouds & Integrations",
    shortName: "Logos",
    family: "Social Proof & Conversion",
    description: "Monochrome partner strips, integration grids, award cabinets, and smooth marquees.",
    seoTitle: "Free React & Tailwind Logo Cloud Components | Tenon UI",
    seoDescription: "Clean partner logo grids, award strips, and integration showcases for React, Next.js, and Tailwind CSS v4.",
    intro: "Build instant credibility with balanced, theme-aware monochrome logo grids, marquee tickers, and integration directories.",
    faqs: [
      {
        question: "How do monochrome partner logos adapt to dark mode?",
        answer: "Logo strips pair local monochrome SVGs with dark:invert utility styling so marks stay sharp on both light and dark surfaces.",
      },
      {
        question: "Can I swap in my own customer or integration SVGs?",
        answer: "Yes. Every logo cloud accepts typed arrays of name, logo path, and optional link props for quick replacement.",
      },
    ],
    relatedCategories: ["testimonials", "stats-metrics", "hero-sections"],
  },
  {
    slug: "content-sections",
    name: "Content Sections",
    shortName: "Content",
    family: "Marketing & Narrative",
    description: "Scroll stories, agenda tabs, changelogs, legal TOCs, marquees, and editorial splits.",
    seoTitle: "Free React & Tailwind Content Layout Sections | Tenon UI",
    seoDescription: "Versatile editorial layouts, scroll-linked stories, changelogs, and tabbed content sections for Next.js and Tailwind CSS v4.",
    intro: "Flexible long-form and storytelling blocks for product docs, launches, culture pages, roadmaps, and editorial websites.",
    faqs: [
      {
        question: "Are Tenon content sections friendly for SEO and long-form reading?",
        answer: "Yes. Content blocks use semantic headings, readable line lengths, and Server Component rendering wherever interactivity is unnecessary.",
      },
      {
        question: "Can I mix static and scroll-linked content sections on one page?",
        answer: "Yes. Each component is self-contained standalone TSX using shared CSS variables, so sections compose consistently across pages.",
      },
    ],
    relatedCategories: ["feature-sections", "articles-case-studies", "process-timelines"],
  },
  {
    slug: "portfolios-galleries",
    name: "Portfolios & Galleries",
    shortName: "Portfolios",
    family: "Dynamic & Media",
    description: "Before/after sliders, masonry lightboxes, staggered works, drag canvases, and carousels.",
    seoTitle: "Free React & Tailwind Portfolio & Gallery Components | Tenon UI",
    seoDescription: "Interactive project galleries, before/after comparisons, and masonry lightboxes for React, Next.js, and Tailwind CSS v4.",
    intro: "Frame visual work with crisp aspect ratios, fluid hover choreography, and interactive gallery exploration.",
    faqs: [
      {
        question: "Do portfolio galleries prevent cumulative layout shift?",
        answer: "Yes. Image containers use explicit aspect ratios so grids stay anchored while assets load across all viewport sizes.",
      },
      {
        question: "Do interactive carousels and lightboxes support keyboard navigation?",
        answer: "Yes. Controls expose clear button labels, focus states, and accessible attributes for seamless keyboard browsing.",
      },
    ],
    relatedCategories: ["bento-grids", "articles-case-studies", "content-sections"],
  },
  {
    slug: "process-timelines",
    name: "Process & Timelines",
    shortName: "Process",
    family: "Marketing & Narrative",
    description: "Step-by-step workflows, sticky progress rails, rising steps, and accordion journeys.",
    seoTitle: "Free React & Tailwind Process & Timeline Sections | Tenon UI",
    seoDescription: "Copy-paste onboarding steps, project roadmaps, and animated timeline sections for Next.js and Tailwind CSS v4.",
    intro: "Turn multi-step workflows and histories into clear visual sequences with active progress indicators.",
    faqs: [
      {
        question: "Can I customize the number of steps or phases?",
        answer: "Yes. Pass any typed array of step titles, descriptions, durations, and optional icons or imagery via props.",
      },
      {
        question: "How do multi-column timelines behave on mobile?",
        answer: "Horizontal rails and sticky progress layouts collapse cleanly into a single scannable vertical stack below desktop breakpoints.",
      },
    ],
    relatedCategories: ["feature-sections", "content-sections", "faq-sections"],
  },
  {
    slug: "faq-sections",
    name: "FAQ Sections",
    shortName: "FAQs",
    family: "Social Proof & Conversion",
    description: "Accessible accordions, two-column question grids, and editorial expandable lists.",
    seoTitle: "Free React & Tailwind FAQ Accordion Components | Tenon UI",
    seoDescription: "Keyboard-accessible FAQ accordions and split help sections built with React, Next.js, and Tailwind CSS v4.",
    intro: "Resolve buyer and developer objections fast with crisp expandable accordions and balanced reading width.",
    faqs: [
      {
        question: "Are these FAQ accordions accessible and SEO-friendly?",
        answer: "Yes. Expandable triggers use semantic button or details/summary markup with proper aria-expanded states and clean heading structure.",
      },
      {
        question: "Can I pair FAQ sections with FAQPage structured data?",
        answer: "Yes. Reusing your FAQ items array inside Schema.org FAQPage JSON-LD helps answer engines and search snippets cite your answers directly.",
      },
    ],
    relatedCategories: ["pricing-sections", "cta-sections", "forms-newsletters"],
  },
  {
    slug: "team-sections",
    name: "Team Sections",
    shortName: "Team",
    family: "Social Proof & Conversion",
    description: "Editorial team grids, spotlight portraits, vertical strips, and leadership cards.",
    seoTitle: "Free React & Tailwind Team Section Components | Tenon UI",
    seoDescription: "Modern team grids, leadership cards, and portrait spotlight layouts for React, Next.js, and Tailwind CSS v4.",
    intro: "Introduce the people behind the product with consistent portrait framing, crisp bio hierarchy, and accessible social links.",
    faqs: [
      {
        question: "Are portrait aspect ratios consistent across team cards?",
        answer: "Yes. Team grids enforce intrinsic aspect ratios and object-cover framing so mixed portrait dimensions align cleanly.",
      },
      {
        question: "Can team sections work as Next.js Server Components?",
        answer: "Yes. Static team grids ship zero client JavaScript and hydrate instantaneously inside App Router pages.",
      },
    ],
    relatedCategories: ["testimonials", "content-sections", "articles-case-studies"],
  },
  {
    slug: "forms-newsletters",
    name: "Forms & Newsletters",
    shortName: "Forms",
    family: "Social Proof & Conversion",
    description: "Contact splits, centered inquiry cards, minimal light/dark forms, and newsletter signups.",
    seoTitle: "Free React & Tailwind Contact Form & Newsletter Sections | Tenon UI",
    seoDescription: "Clean contact forms and newsletter signup cards built for React, Next.js, and Tailwind CSS v4 with full accessibility.",
    intro: "Collect leads, feedback, and subscribers with clear validation states, generous input sizing, and zero clutter.",
    faqs: [
      {
        question: "Do form and newsletter components include validation and error feedback?",
        answer: "Yes. Interactive forms provide accessible inline labels, client-side validation states, and confirmation feedback out of the box.",
      },
      {
        question: "Can I connect these forms to Resend, ConvertKit, or a Server Action?",
        answer: "Yes. Every form is self-contained React TSX with clean submit handlers ready to wire into any API route or Server Action.",
      },
    ],
    relatedCategories: ["cta-sections", "footers", "faq-sections"],
  },
  {
    slug: "articles-case-studies",
    name: "Articles, Services & Listings",
    shortName: "Editorial",
    family: "Dynamic & Media",
    description: "Cover stories, author blocks, case study layouts, service grids, and careers boards.",
    seoTitle: "Free React & Tailwind Blog, Case Study & Careers Sections | Tenon UI",
    seoDescription: "Editorial article layouts, case study grids, service modules, and job boards built with Next.js and Tailwind CSS v4.",
    intro: "Ready-made templates for blogs, customer stories, agency service lists, and searchable career or directory listings.",
    faqs: [
      {
        question: "Are editorial article and case study blocks optimized for Core Web Vitals?",
        answer: "Yes. Static layouts render on the server with crisp intrinsic aspect ratios, semantic article landmarks, and zero runtime bloat.",
      },
      {
        question: "Do careers boards and event grids support live filtering?",
        answer: "Yes. Interactive directory components include client-side search, department or format tabs, and empty-state reset controls.",
      },
    ],
    relatedCategories: ["content-sections", "portfolios-galleries", "team-sections"],
  },
  {
    slug: "utility-pages",
    name: "Utility Pages & Widgets",
    shortName: "Utility",
    family: "Navigation",
    description: "Interactive 404 pages, cookie consent banners, location finders, and restaurant/catalog menus.",
    seoTitle: "Free React & Tailwind 404 Pages & Cookie Consent Components | Tenon UI",
    seoDescription: "Creative interactive 404 pages, GDPR cookie banners, location maps, and two-column menus for React and Tailwind CSS v4.",
    intro: "Polish every corner of your app—from memorable 404 recovery screens to clean cookie consent banners, maps, and structured menus.",
    faqs: [
      {
        question: "Are the cookie consent banners preview-safe inside layouts?",
        answer: "Yes. Consent components render inside contained preview frames with guidance in each promptSpec for switching to fixed positioning in production.",
      },
      {
        question: "Do the world map and globe utility components require external API keys?",
        answer: "No. Utility map and globe sections are built with pure inline SVG or Canvas2D so they work offline with zero SDK keys.",
      },
    ],
    relatedCategories: ["navigation-headers", "footers", "interactive-ui"],
  },
];

export const CATEGORY_MAP: Record<ComponentCategorySlug, CategoryDef> = Object.fromEntries(
  CATEGORIES.map((c) => [c.slug, c])
) as Record<ComponentCategorySlug, CategoryDef>;

export function getCategoryBySlug(slug: string): CategoryDef | undefined {
  return CATEGORY_MAP[slug as ComponentCategorySlug];
}
