"use client";

import { useState } from "react";
import { Home, Lightbulb } from "lucide-react";

export interface NotFoundLampProps {
  heading?: string;
  description?: string;
  homeHref?: string;
}

export function NotFoundLamp({
  heading = "Nothing in the spotlight here",
  description = "Flip the overhead lamp to brighten the room, or head back to a page that actually exists.",
  homeHref = "/",
}: NotFoundLampProps) {
  const [lampOn, setLampOn] = useState(true);

  return (
    <section className="relative flex min-h-[540px] w-full flex-col items-center justify-center overflow-hidden bg-zinc-950 px-6 py-16 text-zinc-100">
      {/* Overhead lamp fixture */}
      <div className="pointer-events-none absolute top-0 left-1/2 flex -translate-x-1/2 flex-col items-center">
        <div className="h-14 w-px bg-zinc-700" />
        <div className="h-4 w-20 rounded-b-full bg-zinc-800 shadow-inner" />
        <div
          className={`h-80 w-[440px] -translate-y-2 transition-opacity duration-500 ${
            lampOn ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background:
              "radial-gradient(ellipse at top center, rgba(129,140,248,0.42) 0%, rgba(99,102,241,0.12) 45%, transparent 75%)",
            clipPath: "polygon(40% 0%, 60% 0%, 100% 100%, 0% 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mt-14 flex max-w-lg flex-col items-center text-center">
        <p
          className={`font-mono text-7xl font-bold tracking-tighter transition-all duration-500 sm:text-8xl ${
            lampOn ? "text-white drop-shadow-[0_0_32px_rgba(129,140,248,0.45)]" : "text-zinc-800"
          }`}
        >
          404
        </p>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          {heading}
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
          {description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={homeHref}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 transition-opacity hover:opacity-90"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Return home
          </a>
          <button
            type="button"
            aria-pressed={lampOn}
            onClick={() => setLampOn((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500"
          >
            <Lightbulb className={`h-4 w-4 ${lampOn ? "text-indigo-400" : "text-zinc-500"}`} aria-hidden="true" />
            {lampOn ? "Turn lamp off" : "Turn lamp on"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default NotFoundLamp;
