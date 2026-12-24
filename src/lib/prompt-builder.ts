import type { ComponentMeta } from "@/registry/types";

export type TargetStack = "nextjs-tailwind" | "react-vite" | "html-tailwind";
export type MotionIntensity = "full" | "subtle" | "static";
export type OutputMode = "recreate" | "rebrand" | "refactor";
export type PaletteMood = "neutral" | "indigo" | "emerald" | "amber" | "mono";

export interface PromptOptions {
  targetStack: TargetStack;
  motionIntensity: MotionIntensity;
  outputMode: OutputMode;
  paletteMood: PaletteMood;
  brandContext: string;
  includeSourceHint: boolean;
}

export const DEFAULT_PROMPT_OPTIONS: PromptOptions = {
  targetStack: "nextjs-tailwind",
  motionIntensity: "full",
  outputMode: "recreate",
  paletteMood: "neutral",
  brandContext: "",
  includeSourceHint: true,
};

export interface PromptPreset {
  id: string;
  label: string;
  description: string;
  options: Partial<PromptOptions>;
}

export const PROMPT_PRESETS: PromptPreset[] = [
  {
    id: "cursor",
    label: "For Cursor",
    description: "Next.js App Router TSX with full motion and source context for inline edits.",
    options: {
      targetStack: "nextjs-tailwind",
      motionIntensity: "full",
      outputMode: "recreate",
      paletteMood: "neutral",
      includeSourceHint: true,
    },
  },
  {
    id: "claude",
    label: "For Claude",
    description: "Clean architectural spec tuned for refactoring with semantic tokens.",
    options: {
      targetStack: "nextjs-tailwind",
      motionIntensity: "subtle",
      outputMode: "refactor",
      paletteMood: "neutral",
      includeSourceHint: true,
    },
  },
  {
    id: "saas",
    label: "Adapt to SaaS",
    description: "Rebrands copy and accents into a crisp indigo B2B software palette.",
    options: {
      targetStack: "nextjs-tailwind",
      motionIntensity: "subtle",
      outputMode: "rebrand",
      paletteMood: "indigo",
      brandContext: "Modern B2B SaaS platform with clear developer-friendly value propositions and concise conversion CTAs.",
      includeSourceHint: false,
    },
  },
  {
    id: "minimal-motion",
    label: "Minimal Motion",
    description: "Calm, fast-loading layout with static rendering and restrained hover states.",
    options: {
      targetStack: "nextjs-tailwind",
      motionIntensity: "static",
      outputMode: "recreate",
      paletteMood: "mono",
      includeSourceHint: false,
    },
  },
  {
    id: "plain-html",
    label: "Plain HTML",
    description: "Framework-free semantic HTML5, Tailwind CSS, and lightweight CSS/vanilla JS.",
    options: {
      targetStack: "html-tailwind",
      motionIntensity: "subtle",
      outputMode: "recreate",
      paletteMood: "neutral",
      includeSourceHint: false,
    },
  },
];

const STACK_META: Record<
  TargetStack,
  { label: string; architecture: string[]; constraints: string[] }
> = {
  "nextjs-tailwind": {
    label: "Next.js (App Router) + React + TypeScript + Tailwind CSS v4",
    architecture: [
      "Deliver a self-contained TypeScript React component (`.tsx`) ready for Next.js App Router.",
      "Use semantic Tailwind CSS v4 theme tokens (`bg-background`, `text-foreground`, `bg-card`, `border-border`, `bg-primary`, `bg-brand`).",
      "Support both light and dark modes via Tailwind `dark:` variants and CSS custom properties.",
    ],
    constraints: [
      "Use `export function` named export matching the component specification.",
      "Keep all data props typed with sensible, realistic default content.",
    ],
  },
  "react-vite": {
    label: "React + Vite + TypeScript + Tailwind CSS v4",
    architecture: [
      "Deliver a standalone TypeScript React component (`.tsx`) for a Vite SPA setup.",
      "Omit Next.js-specific APIs and `" + "use client" + "` directives; use standard ES module imports and standard `<img>` / `<a>` elements.",
      "Style exclusively with Tailwind CSS v4 utility classes and semantic CSS variable tokens.",
    ],
    constraints: [
      "Avoid server-only imports or router assumptions so the component mounts cleanly in any Vite React tree.",
      "Keep props fully typed with realistic defaults.",
    ],
  },
  "html-tailwind": {
    label: "Semantic HTML5 + Tailwind CSS v4 + Vanilla JavaScript",
    architecture: [
      "Deliver clean, framework-free semantic HTML5 markup styled with Tailwind CSS v4 utility classes.",
      "Use inline SVG markup for UI icons and CSS variables for light/dark theme tokens.",
      "Implement any interactive state (menus, tabs, accordions, reveal triggers) with concise, accessible vanilla JavaScript and `IntersectionObserver`.",
    ],
    constraints: [
      "Do NOT emit React, JSX, TypeScript, module imports, or external animation libraries.",
      "Use pure CSS transitions, `@keyframes`, and native browser APIs for all visual transitions.",
    ],
  },
};

const PALETTE_GUIDANCE: Record<PaletteMood, { label: string; guidance: string }> = {
  neutral: {
    label: "Neutral Graphite",
    guidance: "Keep the balanced light/dark surface system (`#fafafa` / `#090a0c`), subtle zinc borders, and restrained `#3b5bdb` / `#6c8cff` brand accent.",
  },
  indigo: {
    label: "Electric Indigo",
    guidance: "Shift primary emphasis and focus rings toward crisp indigo (`--brand: #4f46e5` light / `#818cf8` dark) while keeping cards and body copy calm and high-contrast.",
  },
  emerald: {
    label: "Signal Emerald",
    guidance: "Anchor primary actions, badges, and key metrics with deep emerald (`--brand: #059669` light / `#34d399` dark) against clean neutral surfaces.",
  },
  amber: {
    label: "Warm Amber",
    guidance: "Introduce warm editorial amber accents (`--brand: #d97706` light / `#fbbf24` dark) paired with stone-tinted neutral borders and soft ivory/charcoal backgrounds.",
  },
  mono: {
    label: "Strict Monochrome",
    guidance: "Use pure black, white, and calibrated neutral grays (`--brand: #18181b` light / `#f4f4f5` dark) with zero chromatic saturation; rely on typography, borders, and spacing for hierarchy.",
  },
};

const OUTPUT_MODE_GUIDANCE: Record<OutputMode, { label: string; instructions: string }> = {
  recreate: {
    label: "Recreate Faithfully",
    instructions: "Preserve the structural geometry, visual rhythm, spacing cadence, and interaction model closely while keeping the implementation clean and maintainable.",
  },
  rebrand: {
    label: "Rebrand & Adapt",
    instructions: "Keep the proven layout skeleton and visual polish, but replace sample headings, microcopy, metrics, visual subjects, and accent tokens so the section feels native to the target brand.",
  },
  refactor: {
    label: "Refactor & Harden",
    instructions: "Rebuild the section with strict accessibility semantics, modular sub-components, minimal re-renders, explicit TypeScript interfaces, and zero dead CSS or hardcoded inline colors.",
  },
};

function sanitizeNonReactCopy(text: string): string {
  return text
    .replace(/\bframer[\s-]motion\b/gi, "CSS transitions and vanilla JS")
    .replace(/\blucide[\s-]react\b/gi, "inline SVG icons")
    .replace(/\bnext\/image\b/gi, "standard <img>")
    .replace(/\bnext\/link\b/gi, "standard <a>")
    .replace(/"use client"\s*;?/g, "")
    .replace(/'use client'\s*;?/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function sanitizeStaticMotionCopy(text: string): string {
  return text
    .replace(/\bframer[\s-]motion\b/gi, "static layout")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function formatMotionSection(
  meta: ComponentMeta,
  targetStack: TargetStack,
  motionIntensity: MotionIntensity
): string {
  const rawSpec = meta.promptSpec.motionSpec;

  if (motionIntensity === "static") {
    return [
      "- **Mode:** Static (no scroll-triggered, entrance, or continuous animations).",
      "- **Implementation:** Omit JavaScript animation libraries and continuous keyframes. Use only subtle CSS color, border, or opacity hover/focus transitions.",
      `- **Original rhythm note:** ${sanitizeStaticMotionCopy(rawSpec)}`,
    ].join("\n");
  }

  if (targetStack === "html-tailwind") {
    const intensityNote =
      motionIntensity === "subtle"
        ? "Keep transitions quiet and fast (150ms-250ms ease-out, small 6px-10px reveals, no looping motion)."
        : "Recreate the full entrance and interaction choreography using CSS `@keyframes`, transitions, and `IntersectionObserver` scroll triggers.";
    return [
      `- **Mode:** ${motionIntensity === "subtle" ? "Subtle" : "Full"} (CSS + vanilla JS only — no external JS motion library).`,
      `- **Direction:** ${intensityNote}`,
      `- **Motion blueprint:** ${sanitizeNonReactCopy(rawSpec)}`,
      "- **Accessibility:** Wrap all animated rules in `@media (prefers-reduced-motion: no-preference)` or disable transitions under `prefers-reduced-motion: reduce`.",
    ].join("\n");
  }

  const intensityNote =
    motionIntensity === "subtle"
      ? "Tone down amplitudes and durations (150ms-300ms, minimal vertical offset, avoid distracting parallax or continuous loops)."
      : "Preserve the full expressive motion choreography with smooth GPU-composited transforms and opacity transitions.";

  const depNote = meta.dependencies.includes("framer-motion")
    ? "Use `framer-motion` with `viewport={{ once: true }}` for scroll reveals and GPU-composited properties (`transform`, `opacity`)."
    : "Implement transitions with CSS utilities and lightweight state changes without adding unnecessary animation packages.";

  return [
    `- **Mode:** ${motionIntensity === "subtle" ? "Subtle" : "Full"} (component baseline: \`${meta.motionLevel}\`).`,
    `- **Direction:** ${intensityNote}`,
    `- **Library guidance:** ${depNote}`,
    `- **Motion blueprint:** ${rawSpec}`,
    "- **Accessibility:** Respect `prefers-reduced-motion` (`useReducedMotion` or CSS media query).",
  ].join("\n");
}

function resolveOptions(options?: Partial<PromptOptions>): PromptOptions {
  return {
    ...DEFAULT_PROMPT_OPTIONS,
    ...options,
  };
}

function formatDependenciesForStack(
  meta: ComponentMeta,
  targetStack: TargetStack,
  motionIntensity: MotionIntensity
): string[] {
  if (targetStack === "html-tailwind") {
    return ["tailwindcss (v4 CSS)"];
  }
  return meta.dependencies.filter((dep) => {
    if (dep === "framer-motion" && motionIntensity === "static") return false;
    return true;
  });
}

function extractCompactSourceHint(sourceCode: string, targetStack: TargetStack): string | null {
  const trimmed = sourceCode.trim();
  if (!trimmed) return null;

  if (targetStack === "html-tailwind") {
    const withoutImports = trimmed
      .split("\n")
      .filter((line) => !line.trimStart().startsWith("import ") && !line.includes("use client"))
      .join("\n")
      .trim();
    const cleaned = sanitizeNonReactCopy(withoutImports.slice(0, 1200));
    return cleaned.length > 0 ? cleaned : null;
  }

  const maxChars = 2200;
  if (trimmed.length <= maxChars) return trimmed;
  return `${trimmed.slice(0, maxChars)}\n// ... (source truncated for prompt brevity)`;
}

export function buildComponentPrompt(
  meta: ComponentMeta,
  sourceCode?: string,
  options?: Partial<PromptOptions>
): string {
  const opts = resolveOptions(options);
  const stack = STACK_META[opts.targetStack];
  const palette = PALETTE_GUIDANCE[opts.paletteMood];
  const mode = OUTPUT_MODE_GUIDANCE[opts.outputMode];
  const deps = formatDependenciesForStack(meta, opts.targetStack, opts.motionIntensity);
  const spec = meta.promptSpec;

  const isHtml = opts.targetStack === "html-tailwind";
  const cleanText = (value: string) => {
    if (isHtml) return sanitizeNonReactCopy(value);
    if (opts.motionIntensity === "static") return sanitizeStaticMotionCopy(value);
    return value;
  };

  const sections: string[] = [];

  sections.push(
    `# Implement "${meta.title}" (\`${meta.slug}\`)`,
    "",
    `> ${cleanText(meta.description)}`,
    "",
    `- **Category / Family:** \`${meta.category}\` (${meta.family})`,
    `- **Mode:** ${mode.label}`,
    `- **Target Stack:** ${stack.label}`,
    `- **Motion Profile:** \`${opts.motionIntensity}\` (registry baseline: \`${meta.motionLevel}\`)`,
    `- **Palette Mood:** ${palette.label}`,
    `- **Dependencies:** ${deps.length > 0 ? deps.map((d) => `\`${d}\``).join(", ") : "None (Tailwind CSS only)"}`,
    `- **Dark Mode:** ${meta.supportsDarkMode ? "Required (light & dark semantic tokens)" : "Optional"}`
  );

  if (opts.brandContext.trim()) {
    sections.push(
      "",
      "## Brand & Product Context",
      opts.brandContext.trim()
    );
  }

  sections.push(
    "",
    "## Intent & Mode",
    `- **Purpose:** ${cleanText(spec.purpose)}`,
    `- **Visual Mood:** ${cleanText(spec.visualMood)}`,
    `- **Execution Goal:** ${mode.instructions}`
  );

  sections.push(
    "",
    "## Layout & Structure",
    cleanText(spec.layoutStructure)
  );

  sections.push(
    "",
    "## Typography, Color & Tokens",
    `- ${cleanText(spec.typographyAndColor)}`,
    `- **Palette Adaptation (${palette.label}):** ${palette.guidance}`
  );

  sections.push(
    "",
    "## Motion & Interaction",
    formatMotionSection(meta, opts.targetStack, opts.motionIntensity)
  );

  sections.push(
    "",
    "## Responsive Behavior",
    cleanText(spec.responsiveBehavior)
  );

  sections.push(
    "",
    "## Adaptation Notes & Customization Hooks",
    cleanText(spec.adaptationNotes)
  );

  if (spec.customizationHooks.length > 0) {
    sections.push(
      "",
      "Key customization hooks:",
      ...spec.customizationHooks.map((hook) => `- ${cleanText(hook)}`)
    );
  }

  if (meta.props.length > 0 && !isHtml) {
    sections.push(
      "",
      "## Expected Component Props",
      `Export name: \`${meta.exportName}\``,
      "",
      ...meta.props.map(
        (prop) => `- \`${prop.name}\` (\`${prop.type}\`, default: \`${prop.defaultValue}\`): ${cleanText(prop.description)}`
      )
    );
  }

  if (meta.assets.length > 0) {
    sections.push(
      "",
      "## Media Slots",
      `Replace the ${meta.assets.length} media slot(s) with real project assets or properly licensed imagery matching each container's aspect ratio and \`object-cover\` framing. Include descriptive \`alt\` attributes.`
    );
  }

  sections.push(
    "",
    "## Implementation Requirements",
    ...stack.architecture.map((line) => `- ${line}`),
    ...stack.constraints.map((line) => `- ${line}`),
    ...(opts.targetStack === "nextjs-tailwind" &&
    (meta.isClientComponent || (meta.isAnimated && opts.motionIntensity !== "static"))
      ? ['- Include `"use client";` at the top of the file for client interactivity.']
      : []),
    "- Maintain keyboard accessibility, visible focus states, and WCAG AA contrast in both light and dark modes."
  );

  if (opts.includeSourceHint && sourceCode) {
    const hint = extractCompactSourceHint(sourceCode, opts.targetStack);
    if (hint) {
      if (isHtml) {
        sections.push(
          "",
          "## Structural Reference (Translate to Semantic HTML + Tailwind CSS)",
          "```text",
          hint,
          "```"
        );
      } else {
        sections.push(
          "",
          "## Reference Implementation Snippet",
          "```tsx",
          hint,
          "```"
        );
      }
    }
  }

  return sections.join("\n").trim();
}

export function buildPagePrompt(
  items: ComponentMeta[],
  options?: Partial<PromptOptions>
): string {
  const opts = resolveOptions(options);
  const stack = STACK_META[opts.targetStack];
  const palette = PALETTE_GUIDANCE[opts.paletteMood];
  const mode = OUTPUT_MODE_GUIDANCE[opts.outputMode];
  const isHtml = opts.targetStack === "html-tailwind";

  if (items.length === 0) {
    return "# Multi-Section Page Prompt\n\nNo components are currently selected. Save one or more components to generate a cohesive full-page build prompt.";
  }

  const cleanText = (value: string) => {
    if (isHtml) return sanitizeNonReactCopy(value);
    if (opts.motionIntensity === "static") return sanitizeStaticMotionCopy(value);
    return value;
  };

  const uniqueDeps = Array.from(
    new Set(
      items.flatMap((item) =>
        formatDependenciesForStack(item, opts.targetStack, opts.motionIntensity)
      )
    )
  );

  const lines: string[] = [
    `# Build a Cohesive ${items.length}-Section Page`,
    "",
    `Assemble the following ${items.length} sections in exact vertical order into one unified, responsive page.`,
    "",
    `- **Target Stack:** ${stack.label}`,
    `- **Mode:** ${mode.label}`,
    `- **Motion Profile:** \`${opts.motionIntensity}\``,
    `- **Palette Mood:** ${palette.label}`,
    `- **Shared Dependencies:** ${uniqueDeps.length > 0 ? uniqueDeps.map((d) => `\`${d}\``).join(", ") : "None (Tailwind CSS only)"}`,
  ];

  if (opts.brandContext.trim()) {
    lines.push("", "## Brand & Product Context", opts.brandContext.trim());
  }

  lines.push(
    "",
    "## Shared Design System & Theme Tokens",
    `- ${palette.guidance}`,
    "- Define a single set of semantic CSS variables (`--background`, `--foreground`, `--card`, `--muted`, `--muted-foreground`, `--border`, `--primary`, `--primary-foreground`, `--brand`, `--brand-foreground`, `--radius`) shared across every section.",
    "- Keep one cohesive sans-serif display/body font pairing and one monospace accent font across all sections.",
    "- Alternate subtle surface tones (`bg-background` vs `bg-muted/30` or `bg-card`) and hairline `border-border` dividers between adjacent sections for clear vertical rhythm."
  );

  lines.push("", "## Section Blueprint (In Order)");

  items.forEach((item, index) => {
    lines.push(
      "",
      `### ${index + 1}. ${item.title} (\`${item.category}\`)`,
      `- **Purpose:** ${cleanText(item.promptSpec.purpose)}`,
      `- **Visual Mood:** ${cleanText(item.promptSpec.visualMood)}`,
      `- **Layout:** ${cleanText(item.promptSpec.layoutStructure)}`,
      `- **Responsive Notes:** ${cleanText(item.promptSpec.responsiveBehavior)}`,
      `- **Motion:** ${
        opts.motionIntensity === "static"
          ? "Static rendering with subtle CSS hover/focus states only."
          : cleanText(item.promptSpec.motionSpec)
      }`
    );

    if (item.promptSpec.customizationHooks.length > 0) {
      lines.push(
        `- **Key Hooks:** ${item.promptSpec.customizationHooks
          .slice(0, 3)
          .map((h) => cleanText(h))
          .join("; ")}`
      );
    }
  });

  lines.push(
    "",
    "## Responsive & Cohesion Rules",
    "- Align all sections to a consistent max-width container (`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`) except intentional full-bleed heroes or ambient backgrounds.",
    "- Use a unified vertical spacing cadence (e.g., `py-20 sm:py-24 lg:py-28` for standard bands) and prevent double top/bottom padding between stacked sections.",
    "- Verify clean stacking at `375px` mobile, balanced grids at `768px` tablet, and generous breathing room at `1280px+` desktop.",
    "- Ensure seamless light/dark mode contrast (WCAG AA), keyboard-accessible controls, and consistent button/radius hierarchy across every section.",
    `- **Execution Goal:** ${mode.instructions}`
  );

  lines.push(
    "",
    "## Stack Implementation Rules",
    ...stack.architecture.map((line) => `- ${line}`),
    ...stack.constraints.map((line) => `- ${line}`)
  );

  return lines.join("\n").trim();
}
