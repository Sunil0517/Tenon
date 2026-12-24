#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { detectComponentsDir, detectPackageManager, formatPromptMarkdown, getInstallCommand, isValidSlug, resolveRegistryUrl, resolveSafeTarget, } from "./helpers.js";
function shouldUseColor() {
    const noColor = process.env.NO_COLOR;
    if (noColor !== undefined && noColor.length > 0) {
        return false;
    }
    return Boolean(process.stdout.isTTY);
}
function createStyle() {
    const enabled = shouldUseColor();
    const wrap = (code, text) => enabled ? `\x1b[${code}m${text}\x1b[0m` : text;
    return {
        bold: (t) => wrap("1", t),
        dim: (t) => wrap("2", t),
        green: (t) => wrap("32", t),
        yellow: (t) => wrap("33", t),
        cyan: (t) => wrap("36", t),
        red: (t) => wrap("31", t),
    };
}
function getCliVersion() {
    try {
        const currentDir = path.dirname(fileURLToPath(import.meta.url));
        const pkgPath = path.resolve(currentDir, "../package.json");
        const raw = fs.readFileSync(pkgPath, "utf8");
        const parsed = JSON.parse(raw);
        return parsed.version ?? "0.1.0";
    }
    catch {
        return "0.1.0";
    }
}
function printHelp() {
    const s = createStyle();
    console.log(`${s.bold("tenon-ui")} ${s.dim(`v${getCliVersion()}`)} — Add editable Tenon UI React & Tailwind v4 components\n`);
    console.log(`${s.bold("USAGE")}`);
    console.log("  tenon-ui <command> [options]\n");
    console.log(`${s.bold("COMMANDS")}`);
    console.log("  init [--dir <path>] [--skip-css]          Create tenon.json and fetch Tailwind v4 theme tokens");
    console.log("  add <slug...> [options]                   Download TSX components, /media/ assets, and peer deps");
    console.log("  list [category]                           List components from the registry");
    console.log("  search <query>                            Search components by keyword, tag, or category");
    console.log("  prompt <slug>                             Output structured AI prompt Markdown to stdout\n");
    console.log(`${s.bold("ADD OPTIONS")}`);
    console.log("  --dir <path>                              Target directory for component TSX files");
    console.log("  --overwrite                               Overwrite existing component TSX files");
    console.log("  --skip-install                            Skip installing npm peer dependencies");
    console.log("  --skip-assets                             Skip downloading /media/ assets into public/media/\n");
    console.log(`${s.bold("GLOBAL OPTIONS")}`);
    console.log("  -h, --help                                Show this help message");
    console.log("  -v, --version                             Print CLI version\n");
    console.log(`${s.bold("ENVIRONMENT")}`);
    console.log("  TENON_REGISTRY_URL                        Override registry base URL (default: https://tenon-rho.vercel.app)");
    console.log("  NO_COLOR                                  Disable colored terminal output");
}
async function fetchJson(url) {
    let response;
    try {
        response = await fetch(url, {
            headers: { Accept: "application/json" },
        });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        throw new Error(`Network error fetching ${url}: ${message}`);
    }
    if (!response.ok) {
        throw new Error(`Registry request failed (${response.status} ${response.statusText}) at ${url}`);
    }
    try {
        return (await response.json());
    }
    catch {
        throw new Error(`Malformed JSON returned from ${url}`);
    }
}
async function fetchBinary(url) {
    let response;
    try {
        response = await fetch(url);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        throw new Error(`Network error fetching asset ${url}: ${message}`);
    }
    if (!response.ok) {
        throw new Error(`Asset request failed (${response.status} ${response.statusText}) at ${url}`);
    }
    const arrayBuffer = await response.arrayBuffer();
    return Buffer.from(arrayBuffer);
}
function takeFlagValue(args, index, flag) {
    const next = args[index + 1];
    if (!next || next.startsWith("-")) {
        throw new Error(`Flag ${flag} requires a value.`);
    }
    return next;
}
function renderThemeCss(theme) {
    if (typeof theme.css === "string" && theme.css.trim()) {
        return `${theme.css.trim()}\n`;
    }
    if (!theme.cssVars || typeof theme.cssVars !== "object") {
        return null;
    }
    const sections = [];
    for (const [scope, vars] of Object.entries(theme.cssVars)) {
        if (!vars || typeof vars !== "object")
            continue;
        const entries = Object.entries(vars);
        if (entries.length === 0)
            continue;
        const selector = scope === "light" || scope === "root" ? ":root" : `.${scope}`;
        const body = entries.map(([key, value]) => `  --${key.replace(/^--/, "")}: ${value};`).join("\n");
        sections.push(`${selector} {\n${body}\n}`);
    }
    return sections.length > 0 ? `${sections.join("\n\n")}\n` : null;
}
async function handleInit(args, cwd, registryUrl) {
    const s = createStyle();
    let dirFlag;
    let skipCss = false;
    for (let i = 0; i < args.length; i++) {
        const arg = args[i];
        if (arg === "--dir") {
            dirFlag = takeFlagValue(args, i, "--dir");
            i++;
        }
        else if (arg === "--skip-css") {
            skipCss = true;
        }
        else {
            throw new Error(`Unknown option for init: ${arg}`);
        }
    }
    const componentsDir = dirFlag
        ? (() => {
            resolveSafeTarget(cwd, dirFlag);
            return dirFlag.replace(/\\/g, "/").replace(/\/+$/, "");
        })()
        : detectComponentsDir(cwd);
    const configPath = path.join(cwd, "tenon.json");
    if (fs.existsSync(configPath)) {
        console.log(`${s.dim("•")} Skipped tenon.json (already exists)`);
    }
    else {
        const configPayload = {
            $schema: `${registryUrl}/r/registry.json`,
            componentsDir,
            registryUrl,
        };
        fs.writeFileSync(configPath, `${JSON.stringify(configPayload, null, 2)}\n`, "utf8");
        console.log(`${s.green("✓")} Created tenon.json (componentsDir: ${s.cyan(componentsDir)})`);
    }
    if (!skipCss) {
        const themeUrl = `${registryUrl}/r/theme.json`;
        const theme = await fetchJson(themeUrl);
        const cssContent = renderThemeCss(theme);
        const themeCssPath = path.join(cwd, "tenon-theme.css");
        if (cssContent) {
            if (fs.existsSync(themeCssPath)) {
                console.log(`${s.dim("•")} Skipped tenon-theme.css (already exists)`);
            }
            else {
                fs.writeFileSync(themeCssPath, cssContent, "utf8");
                console.log(`${s.green("✓")} Wrote Tailwind v4 semantic tokens to tenon-theme.css`);
            }
            console.log(`${s.dim("→")} Import tenon-theme.css in your global stylesheet or copy tokens from ${themeUrl}`);
        }
        else {
            console.log(`${s.green("✓")} Fetched theme metadata from ${themeUrl}`);
        }
    }
    return 0;
}
async function handleAdd(args, cwd, registryUrl) {
    const s = createStyle();
    let dirFlag;
    let overwrite = false;
    let skipInstall = false;
    let skipAssets = false;
    const slugs = [];
    for (let i = 0; i < args.length; i++) {
        const arg = args[i];
        if (arg === "--dir") {
            dirFlag = takeFlagValue(args, i, "--dir");
            i++;
        }
        else if (arg === "--overwrite") {
            overwrite = true;
        }
        else if (arg === "--skip-install") {
            skipInstall = true;
        }
        else if (arg === "--skip-assets") {
            skipAssets = true;
        }
        else if (arg.startsWith("-")) {
            throw new Error(`Unknown option for add: ${arg}`);
        }
        else {
            slugs.push(arg);
        }
    }
    if (slugs.length === 0) {
        throw new Error("Please provide at least one component slug: tenon-ui add <slug...>");
    }
    const uniqueSlugs = [...new Set(slugs)];
    for (const slug of uniqueSlugs) {
        if (!isValidSlug(slug)) {
            throw new Error(`Invalid component slug "${slug}". Slugs must be lowercase kebab-case (a-z, 0-9, hyphens).`);
        }
    }
    const componentsDirRel = dirFlag
        ? dirFlag.replace(/\\/g, "/").replace(/\/+$/, "")
        : detectComponentsDir(cwd);
    const componentsAbsDir = resolveSafeTarget(cwd, componentsDirRel);
    const publicMediaDir = path.join(cwd, "public", "media");
    // Fetch and validate all payloads before writing any files
    const prepared = [];
    for (const slug of uniqueSlugs) {
        const itemUrl = `${registryUrl}/r/${slug}.json`;
        const payload = await fetchJson(itemUrl);
        const sourceCode = payload.sourceCode ?? payload.files?.[0]?.content;
        if (typeof sourceCode !== "string" || sourceCode.length === 0) {
            throw new Error(`Registry payload for "${slug}" does not include component source code.`);
        }
        const componentDest = resolveSafeTarget(componentsAbsDir, `${slug}.tsx`);
        const resolvedAssets = [];
        if (!skipAssets && Array.isArray(payload.assets)) {
            for (const asset of payload.assets) {
                if (typeof asset !== "string" || !asset.startsWith("/media/")) {
                    throw new Error(`Unsafe asset path "${String(asset)}" in "${slug}": assets must start with /media/.`);
                }
                const assetRel = asset.slice("/media/".length);
                const destPath = resolveSafeTarget(publicMediaDir, assetRel);
                resolvedAssets.push({ urlPath: asset, destPath });
            }
        }
        prepared.push({
            slug,
            payload,
            sourceCode,
            componentDest,
            assets: resolvedAssets,
        });
    }
    const allDeps = new Set();
    const usageSnippets = [];
    for (const entry of prepared) {
        const relComponentPath = path.relative(cwd, entry.componentDest);
        if (fs.existsSync(entry.componentDest) && !overwrite) {
            console.log(`${s.yellow("•")} Skipped ${relComponentPath} (already exists; pass --overwrite to replace)`);
        }
        else {
            fs.mkdirSync(path.dirname(entry.componentDest), { recursive: true });
            fs.writeFileSync(entry.componentDest, entry.sourceCode, "utf8");
            console.log(`${s.green("✓")} Wrote ${s.cyan(relComponentPath)}`);
        }
        for (const asset of entry.assets) {
            const relAssetPath = path.relative(cwd, asset.destPath);
            if (fs.existsSync(asset.destPath)) {
                console.log(`${s.dim("•")} Skipped asset ${relAssetPath} (already exists)`);
                continue;
            }
            const assetData = await fetchBinary(`${registryUrl}${asset.urlPath}`);
            fs.mkdirSync(path.dirname(asset.destPath), { recursive: true });
            fs.writeFileSync(asset.destPath, assetData);
            console.log(`${s.green("✓")} Downloaded ${s.cyan(relAssetPath)}`);
        }
        const deps = entry.payload.installDependencies ?? entry.payload.dependencies ?? [];
        for (const dep of deps) {
            if (typeof dep === "string" && dep.trim()) {
                allDeps.add(dep.trim());
            }
        }
        if (entry.payload.usageSnippet) {
            usageSnippets.push({
                title: entry.payload.title || entry.slug,
                snippet: entry.payload.usageSnippet.trim(),
            });
        }
    }
    const depsList = [...allDeps];
    if (!skipInstall && depsList.length > 0) {
        const pm = detectPackageManager(cwd);
        const { cmd, args: installArgs } = getInstallCommand(pm, depsList);
        console.log(`${s.dim("→")} Installing dependencies via ${pm}: ${depsList.join(", ")}`);
        const result = spawnSync(cmd, installArgs, { cwd, stdio: "inherit" });
        if (result.error || result.status !== 0) {
            console.warn(`${s.yellow("!")} Could not install dependencies automatically. Run manually:\n  ${cmd} ${installArgs.join(" ")}`);
        }
    }
    else if (skipInstall && depsList.length > 0) {
        const pm = detectPackageManager(cwd);
        const { cmd, args: installArgs } = getInstallCommand(pm, depsList);
        console.log(`${s.dim("→")} Peer dependencies needed: ${cmd} ${installArgs.join(" ")}`);
    }
    if (usageSnippets.length > 0) {
        console.log(`\n${s.bold("Usage")}`);
        for (const item of usageSnippets) {
            console.log(`${s.dim(`// ${item.title}`)}`);
            console.log(item.snippet);
        }
    }
    return 0;
}
async function handleList(args, registryUrl) {
    const s = createStyle();
    const categoryFilter = args[0]?.trim().toLowerCase();
    const index = await fetchJson(`${registryUrl}/r/registry.json`);
    const items = Array.isArray(index.items) ? index.items : [];
    const filtered = categoryFilter
        ? items.filter((item) => item.category.toLowerCase() === categoryFilter ||
            (item.family ?? "").toLowerCase() === categoryFilter)
        : items;
    if (filtered.length === 0) {
        console.log(categoryFilter
            ? `No components found in category "${args[0]}".`
            : "Registry returned 0 components.");
        return 0;
    }
    const grouped = new Map();
    for (const item of filtered) {
        const group = grouped.get(item.category) ?? [];
        group.push(item);
        grouped.set(item.category, group);
    }
    console.log(`${s.bold("Tenon UI Registry")} ${s.dim(`(${filtered.length} components)`)}\n`);
    for (const [category, groupItems] of grouped.entries()) {
        console.log(`${s.bold(category)} ${s.dim(`(${groupItems.length})`)}`);
        for (const item of groupItems) {
            const deps = item.dependencies?.length ? s.dim(` [${item.dependencies.join(", ")}]`) : "";
            console.log(`  ${s.cyan(item.slug)} — ${item.title}${deps}`);
        }
        console.log("");
    }
    return 0;
}
async function handleSearch(args, registryUrl) {
    const s = createStyle();
    const query = args.join(" ").trim();
    if (!query) {
        throw new Error("Please provide a search query: tenon-ui search <query>");
    }
    const q = query.toLowerCase();
    const index = await fetchJson(`${registryUrl}/r/registry.json`);
    const items = Array.isArray(index.items) ? index.items : [];
    const matches = items.filter((item) => {
        const haystack = [
            item.slug,
            item.title,
            item.description,
            item.category,
            item.family ?? "",
            ...(item.tags ?? []),
        ]
            .join(" ")
            .toLowerCase();
        return haystack.includes(q);
    });
    if (matches.length === 0) {
        console.log(`No components matched "${query}".`);
        return 0;
    }
    console.log(`${s.bold(`Search results for "${query}"`)} ${s.dim(`(${matches.length})`)}\n`);
    for (const item of matches) {
        console.log(`  ${s.cyan(item.slug)} ${s.dim(`(${item.category})`)} — ${item.title}`);
        console.log(`    ${s.dim(item.description)}`);
    }
    return 0;
}
async function handlePrompt(args, registryUrl) {
    const slug = args[0]?.trim();
    if (!slug) {
        throw new Error("Please provide a component slug: tenon-ui prompt <slug>");
    }
    if (!isValidSlug(slug)) {
        throw new Error(`Invalid component slug "${slug}". Slugs must be lowercase kebab-case (a-z, 0-9, hyphens).`);
    }
    const item = await fetchJson(`${registryUrl}/r/${slug}.json`);
    process.stdout.write(formatPromptMarkdown(item));
    return 0;
}
export async function runCli(argv, cwd = process.cwd()) {
    const [command, ...rest] = argv;
    if (!command || command === "-h" || command === "--help") {
        printHelp();
        return 0;
    }
    if (command === "-v" || command === "--version") {
        console.log(getCliVersion());
        return 0;
    }
    const registryUrl = resolveRegistryUrl(process.env.TENON_REGISTRY_URL);
    switch (command) {
        case "init":
            return handleInit(rest, cwd, registryUrl);
        case "add":
            return handleAdd(rest, cwd, registryUrl);
        case "list":
            return handleList(rest, registryUrl);
        case "search":
            return handleSearch(rest, registryUrl);
        case "prompt":
            return handlePrompt(rest, registryUrl);
        default:
            throw new Error(`Unknown command "${command}". Run "tenon-ui --help" for usage.`);
    }
}
async function main() {
    const exitCode = await runCli(process.argv.slice(2));
    process.exitCode = exitCode;
}
const isEntrypoint = (() => {
    if (!process.argv[1])
        return false;
    try {
        return (fs.realpathSync(process.argv[1]) ===
            fs.realpathSync(fileURLToPath(import.meta.url)));
    }
    catch {
        return false;
    }
})();
if (isEntrypoint) {
    main().catch((error) => {
        const s = createStyle();
        const message = error instanceof Error ? error.message : String(error);
        console.error(`${s.red("Error:")} ${message}`);
        process.exitCode = 1;
    });
}
