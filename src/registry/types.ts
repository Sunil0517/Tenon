export type ComponentFamily =
  | "Navigation"
  | "Marketing & Narrative"
  | "Social Proof & Conversion"
  | "Dynamic & Media"
  | "Effects & Primitives";

export type ComponentCategorySlug =
  | "hero-sections"
  | "navigation-headers"
  | "footers"
  | "bento-grids"
  | "background-effects"
  | "feature-sections"
  | "pricing-sections"
  | "cta-sections"
  | "interactive-ui"
  | "testimonials"
  | "stats-metrics"
  | "logo-clouds"
  | "content-sections"
  | "portfolios-galleries"
  | "process-timelines"
  | "faq-sections"
  | "team-sections"
  | "forms-newsletters"
  | "articles-case-studies"
  | "utility-pages";

export type MotionLevel = "static" | "subtle" | "animated" | "interactive" | "webgl";

export type ComponentDependency =
  | "framer-motion"
  | "lucide-react"
  | "ogl"
  | "matter-js"
  | "clsx"
  | "tailwind-merge";

export interface PropDoc {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}

export interface PromptSpec {
  purpose: string;
  visualMood: string;
  layoutStructure: string;
  typographyAndColor: string;
  motionSpec: string;
  responsiveBehavior: string;
  adaptationNotes: string;
  customizationHooks: string[];
}

export interface ComponentMeta {
  slug: string;
  title: string;
  exportName: string;
  description: string;
  category: ComponentCategorySlug;
  family: ComponentFamily;
  tags: string[];
  featured: boolean;
  trending?: boolean;
  wave: 1 | 2 | 3 | 4;
  addedAt: string;
  isAnimated: boolean;
  motionLevel: MotionLevel;
  dependencies: ComponentDependency[];
  isClientComponent: boolean;
  supportsDarkMode: boolean;
  previewHeight?: "sm" | "md" | "lg" | "full";
  assets: string[];
  props: PropDoc[];
  usageSnippet: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  relatedSlugs: string[];
  promptSpec: PromptSpec;
}

export interface RegistryIndexEntry extends ComponentMeta {
  sourcePath: string;
  codeSizeBytes: number;
  lineCount: number;
}

export interface CategoryFaq {
  question: string;
  answer: string;
}

export interface CategoryDef {
  slug: ComponentCategorySlug;
  name: string;
  shortName: string;
  family: ComponentFamily;
  description: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  faqs: CategoryFaq[];
  relatedCategories: ComponentCategorySlug[];
}

export interface MediaAssetEntry {
  localPath: string;
  category: "heroes" | "features" | "portfolios" | "avatars" | "articles" | "logos";
  altHint: string;
  license: string;
  attribution: string;
  semanticTags: string[];
}

export interface ShadcnRegistryFile {
  path: string;
  target: string;
  type: "registry:component";
  content: string;
}

export interface CompiledRegistryPayload extends ComponentMeta {
  $schema: string;
  name: string;
  type: "registry:block";
  files: ShadcnRegistryFile[];
  sourceCode: string;
  installDependencies: string[];
}
