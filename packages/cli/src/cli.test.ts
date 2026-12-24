import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "bun:test";
import {
  DEFAULT_REGISTRY_URL,
  detectComponentsDir,
  detectPackageManager,
  formatPromptMarkdown,
  getInstallCommand,
  isValidSlug,
  resolveRegistryUrl,
  resolveSafeTarget,
  type RegistryComponentPayload,
} from "./helpers";

function makeTempDir(prefix: string): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

describe("isValidSlug", () => {
  it("accepts valid kebab-case slugs", () => {
    expect(isValidSlug("hero-glass-cube")).toBe(true);
    expect(isValidSlug("not-found-404")).toBe(true);
    expect(isValidSlug("cta")).toBe(true);
  });

  it("rejects traversal, slashes, uppercase, and empty strings", () => {
    expect(isValidSlug("../secret")).toBe(false);
    expect(isValidSlug("/etc/passwd")).toBe(false);
    expect(isValidSlug("HeroSection")).toBe(false);
    expect(isValidSlug("a/b")).toBe(false);
    expect(isValidSlug("foo--bar")).toBe(false);
    expect(isValidSlug("")).toBe(false);
  });
});

describe("resolveSafeTarget", () => {
  it("resolves valid relative paths strictly inside baseDir", () => {
    const base = "/tmp/tenon-project/components";
    expect(resolveSafeTarget(base, "hero.tsx")).toBe(path.join(base, "hero.tsx"));
    expect(resolveSafeTarget(base, "nested/card.tsx")).toBe(path.join(base, "nested", "card.tsx"));
  });

  it("rejects directory traversal, absolute paths, and empty paths", () => {
    const base = "/tmp/tenon-project/components";
    expect(() => resolveSafeTarget(base, "../../escape.tsx")).toThrow();
    expect(() => resolveSafeTarget(base, "/absolute/path.tsx")).toThrow();
    expect(() => resolveSafeTarget(base, "")).toThrow();
    expect(() => resolveSafeTarget(base, ".")).toThrow();
  });
});

describe("detectPackageManager", () => {
  it("detects bun, pnpm, yarn, and defaults to npm", () => {
    const dir = makeTempDir("tenon-pm-");
    try {
      expect(detectPackageManager(dir)).toBe("npm");

      fs.writeFileSync(path.join(dir, "yarn.lock"), "");
      expect(detectPackageManager(dir)).toBe("yarn");

      fs.writeFileSync(path.join(dir, "pnpm-lock.yaml"), "");
      expect(detectPackageManager(dir)).toBe("pnpm");

      fs.writeFileSync(path.join(dir, "bun.lock"), "");
      expect(detectPackageManager(dir)).toBe("bun");
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe("detectComponentsDir", () => {
  it("prefers tenon.json override, then src/ layout, then root components/tenon", () => {
    const dir = makeTempDir("tenon-dir-");
    try {
      expect(detectComponentsDir(dir)).toBe("components/tenon");

      fs.mkdirSync(path.join(dir, "src"), { recursive: true });
      expect(detectComponentsDir(dir)).toBe("src/components/tenon");

      fs.writeFileSync(
        path.join(dir, "tenon.json"),
        JSON.stringify({ componentsDir: "src/ui/tenon" })
      );
      expect(detectComponentsDir(dir)).toBe("src/ui/tenon");

      // Ignores unsafe path traversal inside tenon.json
      fs.writeFileSync(
        path.join(dir, "tenon.json"),
        JSON.stringify({ componentsDir: "../../outside" })
      );
      expect(detectComponentsDir(dir)).toBe("src/components/tenon");
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe("getInstallCommand", () => {
  it("builds exact command arguments for every package manager", () => {
    expect(getInstallCommand("bun", ["lucide-react"])).toEqual({
      cmd: "bun",
      args: ["add", "lucide-react"],
    });
    expect(getInstallCommand("pnpm", ["lucide-react", "clsx"])).toEqual({
      cmd: "pnpm",
      args: ["add", "lucide-react", "clsx"],
    });
    expect(getInstallCommand("yarn", ["framer-motion"])).toEqual({
      cmd: "yarn",
      args: ["add", "framer-motion"],
    });
    expect(getInstallCommand("npm", ["lucide-react"])).toEqual({
      cmd: "npm",
      args: ["install", "lucide-react"],
    });
  });
});

describe("resolveRegistryUrl", () => {
  it("strips trailing slashes and falls back cleanly on invalid input", () => {
    expect(resolveRegistryUrl(undefined)).toBe(DEFAULT_REGISTRY_URL);
    expect(resolveRegistryUrl("   ")).toBe(DEFAULT_REGISTRY_URL);
    expect(resolveRegistryUrl("not-a-url")).toBe(DEFAULT_REGISTRY_URL);
    expect(resolveRegistryUrl("ftp://example.com")).toBe(DEFAULT_REGISTRY_URL);
    expect(resolveRegistryUrl("https://custom.tenon.dev///")).toBe("https://custom.tenon.dev");
    expect(resolveRegistryUrl("http://127.0.0.1:4321/")).toBe("http://127.0.0.1:4321");
  });
});

describe("formatPromptMarkdown", () => {
  it("renders structured prompt sections, hooks, and usage snippet", () => {
    const payload: RegistryComponentPayload = {
      slug: "hero-glass-cube",
      title: "Hero Glass Cube",
      category: "hero-sections",
      description: "Editorial hero with 3D glass prism focal point.",
      dependencies: ["framer-motion", "lucide-react"],
      usageSnippet: '<HeroGlassCube headline="Build faster" />',
      promptSpec: {
        purpose: "Primary landing hero",
        visualMood: "Crisp architectural studio",
        layoutStructure: "Two-column asymmetric split",
        motionSpec: "Spring entrance on scroll",
        responsiveBehavior: "Stacks vertically below md",
        customizationHooks: ["Swap accent gradient token", "Pass custom CTA link"],
      },
    };

    const md = formatPromptMarkdown(payload);
    expect(md).toContain("# Hero Glass Cube");
    expect(md).toContain("`hero-glass-cube`");
    expect(md).toContain("`framer-motion`");
    expect(md).toContain("## Prompt Specification");
    expect(md).toContain("**Layout Structure:** Two-column asymmetric split");
    expect(md).toContain("## Customization Hooks");
    expect(md).toContain("- Swap accent gradient token");
    expect(md).toContain("```tsx\n<HeroGlassCube headline=\"Build faster\" />\n```");
  });
});

async function runCli(
  args: string[],
  cwd: string,
  env: Record<string, string | undefined>
): Promise<{ status: number; stdout: string; stderr: string }> {
  const proc = Bun.spawn(["bun", "run", ...args], {
    cwd,
    env,
    stdout: "pipe",
    stderr: "pipe",
  });
  const [status, stdout, stderr] = await Promise.all([
    proc.exited,
    new Response(proc.stdout).text(),
    new Response(proc.stderr).text(),
  ]);
  return { status, stdout, stderr };
}

describe("CLI integration (add & prompt)", () => {
  it("downloads TSX + /media/ asset, protects existing files, and overwrites only with --overwrite", async () => {
    const fixtureCode = `export function DemoCard() {\n  return <div>Demo Card</div>;\n}\n`;
    const fixtureSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"></svg>\n`;

    const demoPayload: RegistryComponentPayload = {
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: "demo-card",
      slug: "demo-card",
      title: "Demo Card",
      description: "Fixture card component for CLI integration tests.",
      type: "registry:block",
      category: "interactive-ui",
      dependencies: ["lucide-react"],
      assets: ["/media/demo.svg"],
      sourceCode: fixtureCode,
      usageSnippet: "<DemoCard />",
      promptSpec: {
        purpose: "Showcase card layout",
        layoutStructure: "Single padded surface card",
      },
    };

    const server = Bun.serve({
      port: 0,
      fetch(req) {
        const url = new URL(req.url);
        if (url.pathname === "/r/demo-card.json") {
          return Response.json(demoPayload);
        }
        if (url.pathname === "/media/demo.svg") {
          return new Response(fixtureSvg, {
            headers: { "Content-Type": "image/svg+xml" },
          });
        }
        return new Response("Not Found", { status: 404 });
      },
    });

    const tempProject = makeTempDir("tenon-cli-e2e-");
    const cliEntry = path.resolve(import.meta.dir, "index.ts");
    const baseEnv = {
      ...process.env,
      TENON_REGISTRY_URL: `http://127.0.0.1:${server.port}`,
      NO_COLOR: "1",
    };

    try {
      // 1. Fresh install writes component TSX and downloads /media/demo.svg
      const firstRun = await runCli(
        [cliEntry, "add", "demo-card", "--skip-install"],
        tempProject,
        baseEnv
      );
      expect(firstRun.status).toBe(0);

      const compFile = path.join(tempProject, "components", "tenon", "demo-card.tsx");
      const assetFile = path.join(tempProject, "public", "media", "demo.svg");
      expect(fs.existsSync(compFile)).toBe(true);
      expect(fs.readFileSync(compFile, "utf8")).toBe(fixtureCode);
      expect(fs.existsSync(assetFile)).toBe(true);
      expect(fs.readFileSync(assetFile, "utf8")).toBe(fixtureSvg);

      // 2. Second run without --overwrite preserves local user edits
      const userModified = "// user custom edit\n";
      fs.writeFileSync(compFile, userModified, "utf8");
      const secondRun = await runCli(
        [cliEntry, "add", "demo-card", "--skip-install"],
        tempProject,
        baseEnv
      );
      expect(secondRun.status).toBe(0);
      expect(fs.readFileSync(compFile, "utf8")).toBe(userModified);

      // 3. Third run with --overwrite replaces with fresh registry code
      const overwriteRun = await runCli(
        [cliEntry, "add", "demo-card", "--skip-install", "--overwrite"],
        tempProject,
        baseEnv
      );
      expect(overwriteRun.status).toBe(0);
      expect(fs.readFileSync(compFile, "utf8")).toBe(fixtureCode);

      // 4. Missing slug returns exit code 1 cleanly
      const missingRun = await runCli(
        [cliEntry, "add", "does-not-exist", "--skip-install"],
        tempProject,
        baseEnv
      );
      expect(missingRun.status).toBe(1);

      // 5. Prompt subcommand outputs Markdown to stdout
      const promptRun = await runCli(
        [cliEntry, "prompt", "demo-card"],
        tempProject,
        baseEnv
      );
      expect(promptRun.status).toBe(0);
      expect(promptRun.stdout).toContain("# Demo Card");
      expect(promptRun.stdout).toContain("## Prompt Specification");
    } finally {
      server.stop(true);
      fs.rmSync(tempProject, { recursive: true, force: true });
    }
  });
});
