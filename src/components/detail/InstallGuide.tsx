import { CheckCircle2, Image as ImageIcon, Terminal, Wrench } from "lucide-react";
import type { RegistryIndexEntry } from "@/registry/types";
import { TENON_GLOBALS_CSS_SNIPPET, TENON_UTILS_SNIPPET } from "@/lib/theme-tokens";
import { CliCommandBar } from "./CliCommandBar";
import { CopyButton } from "./CopyButton";

interface InstallGuideProps {
  entry: RegistryIndexEntry;
}

export function InstallGuide({ entry }: InstallGuideProps) {
  const pkgDeps = entry.dependencies.length > 0 ? entry.dependencies : [];
  const installCmd = pkgDeps.length > 0 ? `npm install ${pkgDeps.join(" ")}` : null;

  return (
    <div className="space-y-6">
      <CliCommandBar slug={entry.slug} />

      <div className="relative flex items-center py-1">
        <div className="flex-1 border-t border-border" />
        <span className="px-3 text-xs font-medium text-muted-foreground">
          Or install manually
        </span>
        <div className="flex-1 border-t border-border" />
      </div>

      <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-muted font-mono text-xs font-semibold text-foreground">
            1
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Terminal className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              Install dependencies
            </h3>
            {installCmd ? (
              <>
                <p className="mt-1 text-sm text-muted-foreground">
                  This component uses {pkgDeps.join(", ")}.
                </p>
                <div className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/50 px-4 py-2.5">
                  <code className="overflow-x-auto font-mono text-xs text-foreground">
                    {installCmd}
                  </code>
                  <CopyButton text={installCmd} label="Copy" />
                </div>
              </>
            ) : (
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-brand" aria-hidden="true" />
                Zero extra packages required. Runs directly on React & Tailwind CSS v4.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-muted font-mono text-xs font-semibold text-foreground">
            2
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Wrench className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                Add Tailwind v4 theme tokens
              </h3>
              <CopyButton text={TENON_GLOBALS_CSS_SNIPPET} label="Copy CSS" />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Ensure these semantic CSS custom properties exist in your{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                globals.css
              </code>{" "}
              so light and dark modes match out of the box.
            </p>
            <pre className="mt-3 max-h-60 overflow-auto rounded-lg border border-border bg-muted/50 p-4 font-mono text-xs leading-relaxed text-foreground">
              <code>{TENON_GLOBALS_CSS_SNIPPET}</code>
            </pre>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-muted font-mono text-xs font-semibold text-foreground">
            3
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-foreground">
                Add the <code className="font-mono text-xs">cn()</code> helper
              </h3>
              <CopyButton text={TENON_UTILS_SNIPPET} label="Copy helper" />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Save to{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                src/lib/utils.ts
              </code>{" "}
              if you don&apos;t already have it.
            </p>
            <pre className="mt-3 overflow-x-auto rounded-lg border border-border bg-muted/50 p-4 font-mono text-xs leading-relaxed text-foreground">
              <code>{TENON_UTILS_SNIPPET}</code>
            </pre>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-muted font-mono text-xs font-semibold text-foreground">
            4
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-foreground">Usage snippet</h3>
              <CopyButton text={entry.usageSnippet} label="Copy usage" />
            </div>
            <pre className="mt-3 overflow-x-auto rounded-lg border border-border bg-muted/50 p-4 font-mono text-xs leading-relaxed text-foreground">
              <code>{entry.usageSnippet}</code>
            </pre>
          </div>
        </div>
      </div>

      {entry.assets.length > 0 ? (
        <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-muted">
              <ImageIcon className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold text-foreground">
                Local media assets ({entry.assets.length})
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                All images reference local open-license files under{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                  public/media/
                </code>
                . Swap them with your own brand media or download directly.
              </p>
              <ul className="mt-3 divide-y divide-border rounded-lg border border-border">
                {entry.assets.map((assetPath) => (
                  <li
                    key={assetPath}
                    className="flex items-center justify-between gap-3 px-3.5 py-2 text-xs"
                  >
                    <code className="truncate font-mono text-foreground">{assetPath}</code>
                    <a
                      href={assetPath}
                      download
                      className="shrink-0 font-medium text-brand hover:underline"
                    >
                      Download
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
