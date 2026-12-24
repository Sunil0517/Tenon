import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { buttonClassName } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-28 text-center sm:px-6">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-card shadow-xs">
        <Compass className="h-5 w-5 text-brand" aria-hidden="true" />
      </div>
      <p className="mt-6 font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
        Error 404
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
        The component or route you requested does not exist in this registry. Browse the
        library or return to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className={buttonClassName({ variant: "default", size: "md" })}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back home
        </Link>
        <Link
          href="/components"
          className={buttonClassName({ variant: "outline", size: "md" })}
        >
          Explore Components
        </Link>
      </div>
    </section>
  );
}
