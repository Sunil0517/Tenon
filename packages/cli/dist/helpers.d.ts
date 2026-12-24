export declare const DEFAULT_REGISTRY_URL = "https://tenon-rho.vercel.app";
export type PackageManager = "bun" | "pnpm" | "yarn" | "npm";
export interface PromptSpec {
    purpose?: string;
    visualMood?: string;
    layoutStructure?: string;
    typographyAndColor?: string;
    motionSpec?: string;
    responsiveBehavior?: string;
    adaptationNotes?: string;
    customizationHooks?: string[];
}
export interface ShadcnRegistryFile {
    path: string;
    target?: string;
    type?: string;
    content: string;
}
export interface RegistryIndexItem {
    name?: string;
    slug: string;
    title: string;
    description: string;
    type?: string;
    category: string;
    family?: string;
    tags?: string[];
    motionLevel?: string;
    dependencies?: string[];
    supportsDarkMode?: boolean;
    assets?: string[];
}
export interface RegistryIndexPayload {
    $schema?: string;
    name?: string;
    homepage?: string;
    items: RegistryIndexItem[];
}
export interface RegistryComponentPayload {
    $schema?: string;
    name?: string;
    slug: string;
    title: string;
    exportName?: string;
    description: string;
    type?: string;
    category?: string;
    family?: string;
    tags?: string[];
    motionLevel?: string;
    dependencies?: string[];
    installDependencies?: string[];
    assets?: string[];
    sourceCode?: string;
    files?: ShadcnRegistryFile[];
    usageSnippet?: string;
    promptSpec?: PromptSpec;
}
export interface ThemeRegistryPayload {
    $schema?: string;
    name?: string;
    type?: string;
    cssVars?: Record<string, Record<string, string>>;
    css?: string;
}
export declare function resolveRegistryUrl(envUrl?: string): string;
export declare function isValidSlug(slug: string): boolean;
export declare function resolveSafeTarget(baseDir: string, relativePath: string): string;
export declare function detectPackageManager(cwd: string): PackageManager;
export declare function detectComponentsDir(cwd: string): string;
export declare function getInstallCommand(pm: PackageManager, deps: string[]): {
    cmd: string;
    args: string[];
};
export declare function formatPromptMarkdown(item: RegistryComponentPayload): string;
