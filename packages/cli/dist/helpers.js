import fs from "node:fs";
import path from "node:path";
export const DEFAULT_REGISTRY_URL = "https://tenon-rho.vercel.app";
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export function resolveRegistryUrl(envUrl) {
    const trimmed = envUrl?.trim();
    if (!trimmed) {
        return DEFAULT_REGISTRY_URL;
    }
    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
            return DEFAULT_REGISTRY_URL;
        }
        return trimmed.replace(/\/+$/, "");
    }
    catch {
        return DEFAULT_REGISTRY_URL;
    }
}
export function isValidSlug(slug) {
    return SLUG_PATTERN.test(slug);
}
export function resolveSafeTarget(baseDir, relativePath) {
    if (!relativePath || !relativePath.trim()) {
        throw new Error("Target path must not be empty.");
    }
    if (relativePath.includes("\0")) {
        throw new Error("Target path contains invalid null byte.");
    }
    if (path.isAbsolute(relativePath) || relativePath.startsWith("/") || relativePath.startsWith("\\")) {
        throw new Error(`Absolute paths are not allowed: ${relativePath}`);
    }
    const normalizedInput = relativePath.replace(/\\/g, "/");
    const resolvedBase = path.resolve(baseDir);
    const resolvedTarget = path.resolve(resolvedBase, normalizedInput);
    const rel = path.relative(resolvedBase, resolvedTarget);
    if (!rel ||
        rel === "." ||
        rel === ".." ||
        rel.startsWith(`..${path.sep}`) ||
        path.isAbsolute(rel)) {
        throw new Error(`Resolved path escapes target directory: ${relativePath}`);
    }
    return resolvedTarget;
}
export function detectPackageManager(cwd) {
    if (fs.existsSync(path.join(cwd, "bun.lock")) ||
        fs.existsSync(path.join(cwd, "bun.lockb"))) {
        return "bun";
    }
    if (fs.existsSync(path.join(cwd, "pnpm-lock.yaml"))) {
        return "pnpm";
    }
    if (fs.existsSync(path.join(cwd, "yarn.lock"))) {
        return "yarn";
    }
    return "npm";
}
export function detectComponentsDir(cwd) {
    const configPath = path.join(cwd, "tenon.json");
    if (fs.existsSync(configPath)) {
        try {
            const parsed = JSON.parse(fs.readFileSync(configPath, "utf8"));
            if (typeof parsed.componentsDir === "string" && parsed.componentsDir.trim()) {
                const candidate = parsed.componentsDir.trim();
                resolveSafeTarget(cwd, candidate);
                return candidate;
            }
        }
        catch {
            // Fall back to layout detection if tenon.json is malformed or unsafe
        }
    }
    const srcDir = path.join(cwd, "src");
    if (fs.existsSync(srcDir) && fs.statSync(srcDir).isDirectory()) {
        return "src/components/tenon";
    }
    return "components/tenon";
}
export function getInstallCommand(pm, deps) {
    switch (pm) {
        case "bun":
            return { cmd: "bun", args: ["add", ...deps] };
        case "pnpm":
            return { cmd: "pnpm", args: ["add", ...deps] };
        case "yarn":
            return { cmd: "yarn", args: ["add", ...deps] };
        case "npm":
            return { cmd: "npm", args: ["install", ...deps] };
    }
}
export function formatPromptMarkdown(item) {
    const lines = [];
    lines.push(`# ${item.title}`);
    lines.push("");
    lines.push(`- **Slug:** \`${item.slug}\``);
    if (item.category) {
        lines.push(`- **Category:** \`${item.category}\``);
    }
    if (item.family) {
        lines.push(`- **Family:** ${item.family}`);
    }
    const deps = item.installDependencies ?? item.dependencies ?? [];
    if (deps.length > 0) {
        lines.push(`- **Dependencies:** ${deps.map((dep) => `\`${dep}\``).join(", ")}`);
    }
    lines.push("");
    lines.push(item.description);
    const spec = item.promptSpec;
    if (spec) {
        const specEntries = [
            ["Purpose", spec.purpose],
            ["Visual Mood", spec.visualMood],
            ["Layout Structure", spec.layoutStructure],
            ["Typography & Color", spec.typographyAndColor],
            ["Motion Spec", spec.motionSpec],
            ["Responsive Behavior", spec.responsiveBehavior],
            ["Adaptation Notes", spec.adaptationNotes],
        ];
        const presentEntries = specEntries.filter(([, val]) => Boolean(val));
        if (presentEntries.length > 0) {
            lines.push("");
            lines.push("## Prompt Specification");
            for (const [label, value] of presentEntries) {
                lines.push(`- **${label}:** ${value}`);
            }
        }
        if (spec.customizationHooks && spec.customizationHooks.length > 0) {
            lines.push("");
            lines.push("## Customization Hooks");
            for (const hook of spec.customizationHooks) {
                lines.push(`- ${hook}`);
            }
        }
    }
    if (item.usageSnippet) {
        lines.push("");
        lines.push("## Usage");
        lines.push("");
        lines.push("```tsx");
        lines.push(item.usageSnippet.trim());
        lines.push("```");
    }
    return `${lines.join("\n")}\n`;
}
