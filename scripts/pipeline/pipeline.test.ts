import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "bun:test";
import type { CompiledRegistryPayload, ComponentMeta } from "../../src/registry/types";
import { compileRegistry } from "./compile-registry";
import {
  BLOCKED_HASHES,
  findBlockedHashViolations,
  validateAll,
  validateComponent,
} from "./validate-registry";

const tempDirs: string[] = [];

function makeTempRepo(): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tenon-pipeline-"));
  tempDirs.push(dir);
  fs.mkdirSync(path.join(dir, "src/registry/metadata"), { recursive: true });
  fs.mkdirSync(path.join(dir, "src/registry/components"), { recursive: true });
  fs.mkdirSync(path.join(dir, "public/media/heroes"), { recursive: true });
  return dir;
}

function makeMeta(overrides: Partial<ComponentMeta> = {}): ComponentMeta {
  return {
    slug: "signal-hero",
    title: "Signal Hero",
    exportName: "SignalHero",
    description: "Split hero section with crisp headline hierarchy and local visual preview.",
    category: "hero-sections",
    family: "Marketing & Narrative",
    tags: ["hero", "split", "landing"],
    featured: true,
    wave: 1,
    addedAt: "2026-12-24",
    isAnimated: false,
    motionLevel: "static",
    dependencies: ["lucide-react"],
    isClientComponent: false,
    supportsDarkMode: true,
    previewHeight: "lg",
    assets: ["/media/heroes/sample.png"],
    props: [
      {
        name: "headline",
        type: "string",
        defaultValue: '"Build faster with clarity"',
        description: "Primary hero display heading.",
      },
    ],
    usageSnippet: `import SignalHero from "@/registry/components/signal-hero";\n\nexport default function Page() {\n  return <SignalHero />;\n}`,
    seo: {
      title: "Signal Hero React & Tailwind Section | Tenon UI",
      description: "Responsive split hero built with Next.js and Tailwind CSS v4 semantic tokens.",
      keywords: ["react hero", "tailwind hero section"],
    },
    relatedSlugs: [],
    promptSpec: {
      purpose: "Introduce a product with one decisive headline, concise copy, and visual proof.",
      visualMood: "Crisp architectural minimal with high contrast.",
      layoutStructure: "Two-column grid on desktop collapsing to a single stack on mobile.",
      typographyAndColor: "Tight display heading over semantic background and foreground tokens.",
      motionSpec: "Static layout with subtle button hover transition.",
      responsiveBehavior: "Stacks vertically below lg breakpoint with comfortable vertical spacing.",
      adaptationNotes: "Swap headline, supporting copy, and preview asset to match your product.",
      customizationHooks: ["headline", "ctaLabel", "imageSrc"],
    },
    ...overrides,
  };
}

const VALID_SOURCE = `import { ArrowRight } from "lucide-react";

export interface SignalHeroProps {
  headline?: string;
}

export default function SignalHero({
  headline = "Build faster with clarity",
}: SignalHeroProps) {
  return (
    <section className="bg-background text-foreground py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">{headline}</h1>
          <a href="https://example.com/docs" className="mt-6 inline-flex items-center gap-2">
            Explore docs <ArrowRight className="size-4" />
          </a>
        </div>
        <img src="/media/heroes/sample.png" alt="Product workspace overview" className="rounded-xl" />
      </div>
    </section>
  );
}
`;

function writeComponent(
  repoRoot: string,
  meta: ComponentMeta,
  source: string,
  fileStem = meta.slug
): void {
  fs.writeFileSync(
    path.join(repoRoot, "src/registry/metadata", `${fileStem}.json`),
    JSON.stringify(meta, null, 2),
    "utf8"
  );
  fs.writeFileSync(
    path.join(repoRoot, "src/registry/components", `${fileStem}.tsx`),
    source,
    "utf8"
  );
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop()!;
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

describe("validate-registry", () => {
  it("treats an empty registry as valid", () => {
    const repo = makeTempRepo();
    const res = validateAll(repo);
    expect(res).toEqual({ valid: true, count: 0, errors: [] });
  });

  it("passes a valid minimal component with local media and normal https anchor href", () => {
    const repo = makeTempRepo();
    fs.writeFileSync(path.join(repo, "public/media/heroes/sample.png"), "png-bytes");
    writeComponent(repo, makeMeta(), VALID_SOURCE);

    const res = validateAll(repo);
    expect(res.valid).toBe(true);
    expect(res.count).toBe(1);
    expect(res.errors).toEqual([]);
  });

  it("fails when local media referenced in meta.assets or TSX is missing", () => {
    const repo = makeTempRepo();
    const meta = makeMeta({ assets: ["/media/heroes/missing-meta.png"] });
    const source = VALID_SOURCE.replace(
      "/media/heroes/sample.png",
      "/media/heroes/missing-tsx.png"
    );

    const errors = validateComponent(meta, source, repo);
    expect(errors.some((e) => e.includes("missing-meta.png"))).toBe(true);
    expect(errors.some((e) => e.includes("missing-tsx.png"))).toBe(true);
  });

  it("fails on banned legacy imports and symbols", () => {
    const repo = makeTempRepo();
    fs.writeFileSync(path.join(repo, "public/media/heroes/sample.png"), "png-bytes");

    const bannedSamples = [
      `import { EditorPrimitives } from "@/components/ui/primitives";`,
      `import { resolveColor } from "./themeUtils";`,
      `import { DynamicIcon } from "lucide-react/dynamic";`,
      `import { Foo } from "@/entities/block";`,
      `import { Bar } from "@/components/editor/toolbar";`,
    ];

    for (const snippet of bannedSamples) {
      const errors = validateComponent(makeMeta(), `${snippet}\n${VALID_SOURCE}`, repo);
      expect(errors.some((e) => e.includes("Banned import or symbol"))).toBe(true);
    }
  });

  it("fails on Lorem Ipsum and detects hashed blocklist tokens and hostname substrings", () => {
    const repo = makeTempRepo();
    fs.writeFileSync(path.join(repo, "public/media/heroes/sample.png"), "png-bytes");

    const loremErrors = validateComponent(
      makeMeta(),
      VALID_SOURCE.replace("Build faster with clarity", "Lorem Ipsum dolor sit amet"),
      repo
    );
    expect(loremErrors.some((e) => e.toLowerCase().includes("lorem ipsum"))).toBe(true);

    // Ensure the clean-room blocklist holds the 8 SHA-256 hex digests
    expect(BLOCKED_HASHES.size).toBe(8);
    for (const digest of BLOCKED_HASHES) {
      expect(digest).toMatch(/^[0-9a-f]{64}$/);
    }

    // Verify token & dot-joined hostname substring matching using a synthetic hash
    const syntheticTokenHash = createHash("sha256").update("synthmarker").digest("hex");
    const syntheticHostHash = createHash("sha256").update("cdn.synth-origin.test").digest("hex");
    const syntheticSet = new Set([syntheticTokenHash, syntheticHostHash]);

    expect(findBlockedHashViolations("const label = 'SynthMarker';", syntheticSet)).toEqual([
      syntheticTokenHash,
    ]);
    expect(
      findBlockedHashViolations("visit https://assets.cdn.synth-origin.test/a.png", syntheticSet)
    ).toEqual([syntheticHostHash]);
  });

  it("fails on duplicate slug and duplicate seo.title", () => {
    const repo = makeTempRepo();
    fs.writeFileSync(path.join(repo, "public/media/heroes/sample.png"), "png-bytes");

    const first = makeMeta({ slug: "alpha-hero" });
    const dupSlug = makeMeta({
      slug: "alpha-hero",
      seo: {
        title: "Distinct SEO Title | Tenon UI",
        description: "Another description.",
        keywords: ["hero"],
      },
    });
    writeComponent(repo, first, VALID_SOURCE, "alpha-hero");
    writeComponent(repo, dupSlug, VALID_SOURCE, "beta-hero");

    const slugRes = validateAll(repo);
    expect(slugRes.valid).toBe(false);
    expect(slugRes.errors.some((e) => e.includes('Duplicate slug "alpha-hero"'))).toBe(true);

    const dupTitle = makeMeta({
      slug: "beta-hero",
      seo: { ...first.seo },
    });
    writeComponent(repo, dupTitle, VALID_SOURCE, "beta-hero");

    const titleRes = validateAll(repo);
    expect(titleRes.valid).toBe(false);
    expect(titleRes.errors.some((e) => e.includes("Duplicate seo.title"))).toBe(true);
  });

  it("fails on external https:// hotlink URLs in src= and meta.assets", () => {
    const repo = makeTempRepo();
    const meta = makeMeta({ assets: ["https://images.example.com/photo.jpg"] });
    const source = VALID_SOURCE.replace(
      'src="/media/heroes/sample.png"',
      'src="https://images.example.com/photo.jpg"'
    );

    const errors = validateComponent(meta, source, repo);
    expect(errors.filter((e) => e.includes("external hotlink") || e.includes("External hotlink")).length).toBeGreaterThanOrEqual(2);
  });

  it("fails on 1-to-1 metadata/component mismatch and invalid metadata fields", () => {
    const repo = makeTempRepo();
    fs.writeFileSync(
      path.join(repo, "src/registry/components/orphan.tsx"),
      "export default function Orphan() { return <div />; }\n",
      "utf8"
    );

    const mismatchRes = validateAll(repo);
    expect(mismatchRes.valid).toBe(false);
    expect(mismatchRes.errors.some((e) => e.includes("orphan.tsx"))).toBe(true);

    const badMeta = makeMeta({
      slug: "Not Kebab",
      category: "nonexistent-category" as ComponentMeta["category"],
      tags: [],
      seo: {
        title: "A".repeat(75),
        description: "",
        keywords: [],
      },
      promptSpec: {
        ...makeMeta().promptSpec,
        motionSpec: "",
      },
    });
    const fieldErrors = validateComponent(badMeta, VALID_SOURCE, repo);
    expect(fieldErrors.some((e) => e.includes("slug"))).toBe(true);
    expect(fieldErrors.some((e) => e.includes("category"))).toBe(true);
    expect(fieldErrors.some((e) => e.includes("tags"))).toBe(true);
    expect(fieldErrors.some((e) => e.includes("70 characters"))).toBe(true);
    expect(fieldErrors.some((e) => e.includes("seo.description"))).toBe(true);
    expect(fieldErrors.some((e) => e.includes("promptSpec.motionSpec"))).toBe(true);
  });
});

describe("compile-registry", () => {
  it("compiles an empty registry into valid TypeScript outputs", () => {
    const repo = makeTempRepo();
    const res = compileRegistry(repo);
    expect(res).toEqual({ count: 0 });

    const indexCode = fs.readFileSync(path.join(repo, "src/registry/index.generated.ts"), "utf8");
    const loadersCode = fs.readFileSync(path.join(repo, "src/registry/loaders.ts"), "utf8");

    expect(indexCode).toContain("export const REGISTRY_INDEX: RegistryIndexEntry[] = [];");
    expect(indexCode).toContain("export const REGISTRY_BY_SLUG");
    expect(indexCode).toContain("export function getRegistryEntry");
    expect(indexCode).toContain("export function getAllSlugs");
    expect(loadersCode).toContain("export const COMPONENT_LOADERS");
    expect(loadersCode).toContain("= {};");
  });

  it("compiles a valid component into index.generated.ts, loaders.ts, and public/r/<slug>.json", () => {
    const repo = makeTempRepo();
    fs.writeFileSync(path.join(repo, "public/media/heroes/sample.png"), "png-bytes");
    const meta = makeMeta();
    writeComponent(repo, meta, VALID_SOURCE);

    const res = compileRegistry(repo);
    expect(res).toEqual({ count: 1 });

    const indexCode = fs.readFileSync(path.join(repo, "src/registry/index.generated.ts"), "utf8");
    expect(indexCode).toContain('"slug": "signal-hero"');
    expect(indexCode).toContain('"sourcePath": "src/registry/components/signal-hero.tsx"');
    expect(indexCode).toContain('"codeSizeBytes"');
    expect(indexCode).toContain('"lineCount"');

    const loadersCode = fs.readFileSync(path.join(repo, "src/registry/loaders.ts"), "utf8");
    expect(loadersCode).toContain('"signal-hero": () => import("./components/signal-hero")');

    const payloadPath = path.join(repo, "public/r/signal-hero.json");
    expect(fs.existsSync(payloadPath)).toBe(true);
    const payload = JSON.parse(fs.readFileSync(payloadPath, "utf8")) as CompiledRegistryPayload;
    expect(payload.$schema).toBe("https://ui.shadcn.com/schema/registry-item.json");
    expect(payload.name).toBe("signal-hero");
    expect(payload.slug).toBe("signal-hero");
    expect(payload.type).toBe("registry:block");
    expect(payload.files).toEqual([
      {
        path: "components/tenon/signal-hero.tsx",
        target: "components/tenon/signal-hero.tsx",
        type: "registry:component",
        content: VALID_SOURCE,
      },
    ]);
    expect(payload.sourceCode).toBe(VALID_SOURCE);
    expect(payload.installDependencies).toEqual(["lucide-react"]);

    const registryIndexPath = path.join(repo, "public/r/registry.json");
    expect(fs.existsSync(registryIndexPath)).toBe(true);
    const registryIndex = JSON.parse(fs.readFileSync(registryIndexPath, "utf8")) as {
      $schema: string;
      name: string;
      homepage: string;
      items: Array<{
        name: string;
        slug: string;
        type: string;
      }>;
    };
    expect(registryIndex.$schema).toBe("https://ui.shadcn.com/schema/registry.json");
    expect(registryIndex.name).toBe("tenon-ui");
    expect(registryIndex.items).toHaveLength(1);
    expect(registryIndex.items[0]?.name).toBe("signal-hero");
    expect(registryIndex.items[0]?.slug).toBe("signal-hero");
    expect(registryIndex.items[0]?.type).toBe("registry:block");

    const themePath = path.join(repo, "public/r/theme.json");
    expect(fs.existsSync(themePath)).toBe(true);
    const theme = JSON.parse(fs.readFileSync(themePath, "utf8")) as {
      $schema: string;
      name: string;
      type: string;
      css: string;
      cssVars: {
        light: Record<string, string>;
        dark: Record<string, string>;
      };
    };
    expect(theme.$schema).toBe("https://ui.shadcn.com/schema/registry-item.json");
    expect(theme.name).toBe("tenon-theme");
    expect(theme.type).toBe("registry:style");
    expect(theme.cssVars.light["--background"]).toBeTruthy();
    expect(theme.cssVars.light["--brand"]).toBeTruthy();
    expect(theme.cssVars.light["--primary"]).toBeTruthy();
    expect(theme.cssVars.dark["--background"]).toBeTruthy();
    expect(theme.cssVars.dark["--brand"]).toBeTruthy();
    expect(theme.cssVars.dark["--primary"]).toBeTruthy();
  });

  it("writes sorted items in registry.json, preserves registry.json and theme.json, and removes stale JSON entries", () => {
    const repo = makeTempRepo();
    fs.writeFileSync(path.join(repo, "public/media/heroes/sample.png"), "png-bytes");

    const zeta = makeMeta({
      slug: "zeta-hero",
      seo: {
        title: "Zeta Hero | Tenon UI",
        description: "Zeta hero description.",
        keywords: ["hero"],
      },
    });
    const alpha = makeMeta({
      slug: "alpha-hero",
      seo: {
        title: "Alpha Hero | Tenon UI",
        description: "Alpha hero description.",
        keywords: ["hero"],
      },
    });
    writeComponent(repo, zeta, VALID_SOURCE);
    writeComponent(repo, alpha, VALID_SOURCE);

    const publicRegistryDir = path.join(repo, "public/r");
    fs.mkdirSync(publicRegistryDir, { recursive: true });
    fs.writeFileSync(path.join(publicRegistryDir, "stale-component.json"), "{}\n", "utf8");

    compileRegistry(repo);

    expect(fs.existsSync(path.join(publicRegistryDir, "stale-component.json"))).toBe(false);
    expect(fs.existsSync(path.join(publicRegistryDir, "registry.json"))).toBe(true);
    expect(fs.existsSync(path.join(publicRegistryDir, "theme.json"))).toBe(true);

    const firstRegistry = JSON.parse(
      fs.readFileSync(path.join(publicRegistryDir, "registry.json"), "utf8")
    ) as { items: Array<{ slug: string }> };
    expect(firstRegistry.items.map((item) => item.slug)).toEqual(["alpha-hero", "zeta-hero"]);

    // Remove zeta-hero and re-compile to confirm stale entry removal
    fs.unlinkSync(path.join(repo, "src/registry/metadata/zeta-hero.json"));
    fs.unlinkSync(path.join(repo, "src/registry/components/zeta-hero.tsx"));

    compileRegistry(repo);

    expect(fs.existsSync(path.join(publicRegistryDir, "zeta-hero.json"))).toBe(false);
    expect(fs.existsSync(path.join(publicRegistryDir, "registry.json"))).toBe(true);
    expect(fs.existsSync(path.join(publicRegistryDir, "theme.json"))).toBe(true);

    const secondRegistry = JSON.parse(
      fs.readFileSync(path.join(publicRegistryDir, "registry.json"), "utf8")
    ) as { items: Array<{ slug: string }> };
    expect(secondRegistry.items.map((item) => item.slug)).toEqual(["alpha-hero"]);
  });
});
