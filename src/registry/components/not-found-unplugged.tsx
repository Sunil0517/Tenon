import { Home, PowerOff, RefreshCw } from "lucide-react";

export interface NotFoundUnpluggedProps {
  heading?: string;
  description?: string;
  homeHref?: string;
  statusNote?: string;
}

export function NotFoundUnplugged({
  heading = "No signal at this endpoint",
  description = "The page you requested has been unplugged, archived, or moved to a different path.",
  homeHref = "/",
  statusNote = "HTTP 404 · Route offline",
}: NotFoundUnpluggedProps) {
  return (
    <section className="flex min-h-[500px] w-full items-center justify-center bg-background px-6 py-16 text-foreground">
      <div className="mx-auto flex w-full max-w-lg flex-col items-center rounded-3xl border border-dashed border-border bg-card/60 p-8 text-center sm:p-12">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-border bg-background shadow-sm">
          <PowerOff className="h-9 w-9 text-brand" aria-hidden="true" />
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 font-mono text-[11px] font-medium text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true" />
          {statusNote}
        </span>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          {heading}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={homeHref}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Return home
          </a>
          <a
            href=""
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Reload page
          </a>
        </div>
      </div>
    </section>
  );
}

export default NotFoundUnplugged;
