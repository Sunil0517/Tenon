"use client";

import * as React from "react";
import { useParams, useSearchParams } from "next/navigation";
import { COMPONENT_LOADERS } from "@/registry/loaders";
import { getRegistryEntry } from "@/registry/index.generated";

class PreviewCatchBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message ?? "Failed to render preview" };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
          <p className="text-sm font-medium text-foreground">Preview error</p>
          <p className="mt-1 text-xs text-muted-foreground">{this.state.message}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

function PreviewInner() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const themeParam = searchParams.get("theme");
  const entry = getRegistryEntry(slug);

  const [LoadedComp, setLoadedComp] = React.useState<React.ComponentType<
    Record<string, unknown>
  > | null>(null);
  const [notFoundState, setNotFoundState] = React.useState(false);

  React.useEffect(() => {
    const root = document.documentElement;
    if (themeParam === "dark") {
      root.classList.add("dark");
      root.style.colorScheme = "dark";
    } else if (themeParam === "light") {
      root.classList.remove("dark");
      root.style.colorScheme = "light";
    }
  }, [themeParam]);

  const loader = slug ? COMPONENT_LOADERS[slug] : undefined;

  React.useEffect(() => {
    if (!loader) return;
    let cancelled = false;
    loader()
      .then((mod) => {
        if (!cancelled && mod?.default) {
          setLoadedComp(() => mod.default);
        } else if (!cancelled) {
          setNotFoundState(true);
        }
      })
      .catch(() => {
        if (!cancelled) setNotFoundState(true);
      });
    return () => {
      cancelled = true;
    };
  }, [loader]);

  if (notFoundState || !entry || !loader) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-center text-foreground">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          Preview Unavailable
        </p>
        <h1 className="mt-2 text-lg font-semibold">
          {slug ? `No preview found for "${slug}"` : "Component not specified"}
        </h1>
      </div>
    );
  }

  if (!LoadedComp) {
    return <div className="min-h-screen w-full bg-background tenon-skeleton" />;
  }

  return (
    <div
      className={
        themeParam === "dark"
          ? "dark min-h-screen w-full bg-[#090a0c] text-[#f4f4f5]"
          : "min-h-screen w-full bg-[#fafafa] text-[#0f1115]"
      }
    >
      <PreviewCatchBoundary>
        <LoadedComp />
      </PreviewCatchBoundary>
    </div>
  );
}

export default function PreviewPage() {
  return (
    <React.Suspense
      fallback={<div className="min-h-screen w-full bg-background tenon-skeleton" />}
    >
      <PreviewInner />
    </React.Suspense>
  );
}
