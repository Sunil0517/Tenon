import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { CATEGORY_MAP } from "../../src/registry/categories";
import type { ComponentMeta, PromptSpec } from "../../src/registry/types";

export const BLOCKED_HASHES: ReadonlySet<string> = new Set([
  "ea430cd80b0733dddf3baaa2b6fd348a8761551f0bd494e625de9795eebd34d8",
  "5973b30a51975192bc0496b862b0b59724bd7933ab64f42b39eb155eadb31abf",
  "4ceb6b282efc23c20246938c23e1dfb3397d38fe4eec05f3f2d6baef55d37491",
  "7bd3a9980c1899d419e1cc36791438d1fdc713e4b9c671b9027659a8f07f4dab",
  "801dc06bad0043a5db9b1b301bd9c10683730147b8d50a42c4b9c75c4a226c80",
  "e152c228e2a9531916a82da6d24c224aba3d83dd4f96fb27c56535999b59818d",
  "e260753db6efcbbfa256f5c09bff17a549428901795eef78fb0dec6b414db8f9",
  "4fa1a13ac468ac495f3390e859d76d5e8ef49806815b45a21de7711bcc624194",
]);

const BANNED_IMPORT_PATTERNS: ReadonlyArray<{ label: string; regex: RegExp }> = [
  { label: "EditorPrimitives", regex: /\bEditorPrimitives\b/ },
  { label: "themeUtils", regex: /\bthemeUtils\b/ },
  { label: "fieldFontSize", regex: /\bfieldFontSize\b/ },
  { label: "MaybeImage", regex: /\bMaybeImage\b/ },
  { label: "SiteLink", regex: /\bSiteLink\b/ },
  { label: "MotionControls", regex: /\bMotionControls\b/ },
  { label: "presetTypography", regex: /\bpresetTypography\b/ },
  { label: "VariantRenderProps", regex: /\bVariantRenderProps\b/ },
  { label: "DynamicIcon", regex: /\bDynamicIcon\b/ },
  { label: "dynamicIconImports", regex: /\bdynamicIconImports\b/ },
  { label: "@/entities/", regex: /@\/entities\// },
  { label: "@/components/editor/", regex: /@\/components\/editor\// },
];

const KEBAB_CASE_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const IDENTIFIER_REGEX = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
const LOREM_IPSUM_REGEX = /lorem\s+ipsum/i;
const EXTERNAL_SRC_REGEX = /\bsrc\s*=\s*(?:\{\s*)?["'`]https?:\/\//i;
const MEDIA_REF_REGEX = /["'](\/media\/[^"'\s?#]+)["']/g;
const HOSTNAME_REGEX = /[a-z0-9-]+(?:\.[a-z0-9-]+)+/gi;

const REQUIRED_PROMPT_SPEC_STRINGS: ReadonlyArray<keyof Omit<PromptSpec, "customizationHooks">> = [
  "purpose",
  "visualMood",
  "layoutStructure",
  "typographyAndColor",
  "motionSpec",
  "responsiveBehavior",
  "adaptationNotes",
];

function sha256Hex(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function collectCandidateTokens(text: string): Set<string> {
  const lowered = text.toLowerCase();
  const candidates = new Set<string>();

  for (const token of lowered.split(/[^a-z0-9]+/)) {
    if (token.length >= 2) {
      candidates.add(token);
    }
  }

  for (const match of lowered.matchAll(HOSTNAME_REGEX)) {
    const parts = match[0].split(".").filter((p) => p.length > 0);
    for (let start = 0; start < parts.length; start++) {
      for (let end = start + 1; end <= parts.length; end++) {
        candidates.add(parts.slice(start, end).join("."));
      }
    }
  }

  return candidates;
}

export function findBlockedHashViolations(
  text: string,
  blockedHashes: ReadonlySet<string> = BLOCKED_HASHES
): string[] {
  const matchedHashes: string[] = [];
  const candidates = collectCandidateTokens(text);

  for (const candidate of candidates) {
    const digest = sha256Hex(candidate);
    if (blockedHashes.has(digest)) {
      matchedHashes.push(digest);
    }
  }

  return matchedHashes;
}

function assertLocalMediaExists(
  assetPath: string,
  repoRoot: string,
  label: string,
  errors: string[]
): void {
  if (/^https?:\/\//i.test(assetPath)) {
    errors.push(`${label}: external hotlink URL is forbidden ("${assetPath}"). Use a local /media/ path.`);
    return;
  }

  if (!assetPath.startsWith("/media/")) {
    errors.push(`${label}: media path must start with "/media/" ("${assetPath}").`);
    return;
  }

  const publicDir = path.resolve(repoRoot, "public");
  const resolved = path.resolve(publicDir, assetPath.slice(1));
  if (!resolved.startsWith(path.join(publicDir, "media") + path.sep)) {
    errors.push(`${label}: media path escapes public/media/ ("${assetPath}").`);
    return;
  }

  if (!fs.existsSync(resolved)) {
    errors.push(`${label}: missing local media file at public${assetPath}`);
  }
}

export function validateComponent(
  meta: ComponentMeta,
  source: string,
  repoRoot: string
): string[] {
  const errors: string[] = [];
  const id = isNonEmptyString(meta?.slug) ? meta.slug : "<unknown>";

  if (!meta || typeof meta !== "object") {
    return ["Metadata must be a valid JSON object."];
  }

  // Required core metadata fields
  if (!isNonEmptyString(meta.slug) || !KEBAB_CASE_REGEX.test(meta.slug)) {
    errors.push(`[${id}] Invalid or missing "slug" (must be kebab-case).`);
  }
  if (!isNonEmptyString(meta.title)) {
    errors.push(`[${id}] Missing required field "title".`);
  }
  if (!isNonEmptyString(meta.exportName) || !IDENTIFIER_REGEX.test(meta.exportName)) {
    errors.push(`[${id}] Invalid or missing "exportName".`);
  }
  if (!isNonEmptyString(meta.description)) {
    errors.push(`[${id}] Missing required field "description".`);
  }
  if (!isNonEmptyString(meta.category) || !Object.hasOwn(CATEGORY_MAP, meta.category)) {
    errors.push(`[${id}] Invalid or missing "category": "${String(meta.category)}".`);
  }
  if (!Array.isArray(meta.tags) || meta.tags.length === 0 || !meta.tags.every(isNonEmptyString)) {
    errors.push(`[${id}] Field "tags" must be a non-empty array of non-empty strings.`);
  }

  // SEO fields
  if (!meta.seo || typeof meta.seo !== "object") {
    errors.push(`[${id}] Missing required "seo" object.`);
  } else {
    if (!isNonEmptyString(meta.seo.title)) {
      errors.push(`[${id}] Missing required field "seo.title".`);
    } else if (meta.seo.title.length > 70) {
      errors.push(`[${id}] "seo.title" exceeds 70 characters (${meta.seo.title.length}).`);
    }
    if (!isNonEmptyString(meta.seo.description)) {
      errors.push(`[${id}] Missing required field "seo.description".`);
    }
  }

  // PromptSpec fields
  if (!meta.promptSpec || typeof meta.promptSpec !== "object") {
    errors.push(`[${id}] Missing required "promptSpec" object.`);
  } else {
    for (const field of REQUIRED_PROMPT_SPEC_STRINGS) {
      if (!isNonEmptyString(meta.promptSpec[field])) {
        errors.push(`[${id}] Missing required field "promptSpec.${field}".`);
      }
    }
    if (
      !Array.isArray(meta.promptSpec.customizationHooks) ||
      meta.promptSpec.customizationHooks.length === 0 ||
      !meta.promptSpec.customizationHooks.every(isNonEmptyString)
    ) {
      errors.push(`[${id}] Field "promptSpec.customizationHooks" must be a non-empty array of strings.`);
    }
  }

  // Clean-room checks on metadata and source
  const serializedMeta = JSON.stringify(meta);
  if (LOREM_IPSUM_REGEX.test(serializedMeta)) {
    errors.push(`[${id}] Placeholder "lorem ipsum" copy is forbidden in metadata.`);
  }
  if (LOREM_IPSUM_REGEX.test(source)) {
    errors.push(`[${id}] Placeholder "lorem ipsum" copy is forbidden in component source.`);
  }

  const metaHashHits = findBlockedHashViolations(serializedMeta);
  for (const hash of metaHashHits) {
    errors.push(`[${id}] Clean-room blocklist match in metadata (sha256:${hash.slice(0, 12)}).`);
  }
  const sourceHashHits = findBlockedHashViolations(source);
  for (const hash of sourceHashHits) {
    errors.push(`[${id}] Clean-room blocklist match in source (sha256:${hash.slice(0, 12)}).`);
  }

  // Banned imports / legacy symbols
  for (const rule of BANNED_IMPORT_PATTERNS) {
    if (rule.regex.test(source)) {
      errors.push(`[${id}] Banned import or symbol detected: "${rule.label}".`);
    }
  }

  // External hotlink URLs inside src=
  if (EXTERNAL_SRC_REGEX.test(source)) {
    errors.push(`[${id}] External hotlink URL detected in src= attribute. Use a local /media/ path.`);
  }

  // Validate meta.assets entries exist locally under public/media/
  if (Array.isArray(meta.assets)) {
    for (const asset of meta.assets) {
      if (typeof asset !== "string") {
        errors.push(`[${id}] Asset entry must be a string path.`);
        continue;
      }
      assertLocalMediaExists(asset, repoRoot, `[${id}] meta.assets`, errors);
    }
  } else {
    errors.push(`[${id}] Field "assets" must be an array.`);
  }

  // Validate all "/media/..." and '/media/...' references in TSX exist on disk
  const seenMediaRefs = new Set<string>();
  for (const match of source.matchAll(MEDIA_REF_REGEX)) {
    const ref = match[1];
    if (ref && !seenMediaRefs.has(ref)) {
      seenMediaRefs.add(ref);
      assertLocalMediaExists(ref, repoRoot, `[${id}] source media reference`, errors);
    }
  }

  return errors;
}

export function validateAll(repoRoot: string): { valid: boolean; count: number; errors: string[] } {
  const metaDir = path.join(repoRoot, "src/registry/metadata");
  const compDir = path.join(repoRoot, "src/registry/components");

  const metaFiles = fs.existsSync(metaDir)
    ? fs
        .readdirSync(metaDir)
        .filter((f) => f.endsWith(".json"))
        .sort()
    : [];
  const compFiles = fs.existsSync(compDir)
    ? fs
        .readdirSync(compDir)
        .filter((f) => f.endsWith(".tsx"))
        .sort()
    : [];

  if (metaFiles.length === 0 && compFiles.length === 0) {
    return { valid: true, count: 0, errors: [] };
  }

  const errors: string[] = [];
  const metaStems = new Set(metaFiles.map((f) => f.slice(0, -".json".length)));
  const compStems = new Set(compFiles.map((f) => f.slice(0, -".tsx".length)));

  for (const stem of metaStems) {
    if (!compStems.has(stem)) {
      errors.push(`Mismatch: metadata "${stem}.json" has no paired component "${stem}.tsx".`);
    }
  }
  for (const stem of compStems) {
    if (!metaStems.has(stem)) {
      errors.push(`Mismatch: component "${stem}.tsx" has no paired metadata "${stem}.json".`);
    }
  }

  const seenSlugs = new Map<string, string>();
  const seenSeoTitles = new Map<string, string>();

  for (const file of metaFiles) {
    const stem = file.slice(0, -".json".length);
    const metaPath = path.join(metaDir, file);
    const compPath = path.join(compDir, `${stem}.tsx`);

    let meta: ComponentMeta;
    try {
      meta = JSON.parse(fs.readFileSync(metaPath, "utf8")) as ComponentMeta;
    } catch (err) {
      errors.push(`Failed to parse metadata "${file}": ${err instanceof Error ? err.message : String(err)}`);
      continue;
    }

    if (isNonEmptyString(meta.slug)) {
      const prev = seenSlugs.get(meta.slug);
      if (prev) {
        errors.push(`Duplicate slug "${meta.slug}" found in "${prev}" and "${file}".`);
      } else {
        seenSlugs.set(meta.slug, file);
      }
      if (meta.slug !== stem) {
        errors.push(`Metadata filename "${file}" does not match slug "${meta.slug}".`);
      }
    }

    if (isNonEmptyString(meta.seo?.title)) {
      const normalizedTitle = meta.seo.title.trim().toLowerCase();
      const prev = seenSeoTitles.get(normalizedTitle);
      if (prev) {
        errors.push(`Duplicate seo.title "${meta.seo.title}" found in "${prev}" and "${file}".`);
      } else {
        seenSeoTitles.set(normalizedTitle, file);
      }
    }

    const source = fs.existsSync(compPath) ? fs.readFileSync(compPath, "utf8") : "";
    errors.push(...validateComponent(meta, source, repoRoot));
  }

  return { valid: errors.length === 0, count: metaFiles.length, errors };
}

if (import.meta.main) {
  const result = validateAll(process.cwd());
  if (!result.valid) {
    console.error(
      `Registry validation failed with ${result.errors.length} error(s) across ${result.count} component(s):`
    );
    for (const err of result.errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }
  console.log(`Registry valid: ${result.count} component(s) checked.`);
  process.exit(0);
}
