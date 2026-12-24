"use client";

import * as React from "react";
import { Download, FileCode2 } from "lucide-react";
import { CopyButton } from "./CopyButton";
import { buttonClassName } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CodeViewerProps {
  filename: string;
  code: string;
  highlightedHtml: string;
  lineCount?: number;
  sizeBytes?: number;
  className?: string;
}

export function CodeViewer({
  filename,
  code,
  highlightedHtml,
  lineCount,
  sizeBytes,
  className,
}: CodeViewerProps) {
  const handleDownload = React.useCallback(() => {
    const blob = new Blob([code], { type: "text/typescript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [code, filename]);

  const sizeLabel = sizeBytes
    ? sizeBytes >= 1024
      ? `${(sizeBytes / 1024).toFixed(1)} KB`
      : `${sizeBytes} B`
    : undefined;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card shadow-xs",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/40 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <FileCode2 className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <span className="truncate font-mono text-xs font-medium text-foreground">
            {filename}
          </span>
          {lineCount ? (
            <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">
              {lineCount} lines
            </span>
          ) : null}
          {sizeLabel ? (
            <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">
              · {sizeLabel}
            </span>
          ) : null}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDownload}
            className={buttonClassName({ variant: "ghost", size: "sm" })}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Download TSX</span>
          </button>
          <CopyButton text={code} label="Copy TSX" variant="default" />
        </div>
      </div>

      <div className="max-h-[680px] overflow-auto text-[13px] leading-relaxed [&_pre]:m-0 [&_pre]:overflow-x-auto [&_pre]:p-5 [&_pre]:font-mono [&_pre]:text-[12.5px] [&_pre]:leading-[1.65] dark:[&_pre]:!bg-[#0d1117] dark:[&_.shiki_span]:!text-[var(--shiki-dark)]">
        {highlightedHtml ? (
          <div dangerouslySetInnerHTML={{ __html: highlightedHtml }} />
        ) : (
          <pre className="m-0 overflow-x-auto bg-card p-5 font-mono text-[12.5px] leading-[1.65] text-foreground">
            <code>{code}</code>
          </pre>
        )}
      </div>
    </div>
  );
}
