"use client";

import React, { useEffect, useRef } from "react";
import { Mesh, Program, Renderer, Triangle } from "ogl";

export interface FlowingLinesBackgroundProps {
  /** Optional foreground content rendered over the flowing wave lines. */
  children?: React.ReactNode;
  /** Additional class names applied to the outer container. */
  className?: string;
  /** Primary contour line color (hex). Defaults adapt to light/dark theme. */
  lineColor?: string;
  /** Highlight line color near the pointer focus (hex). Defaults adapt to theme. */
  accentColor?: string;
  /** Wave flow speed multiplier. */
  speed?: number;
  /** Number of topographic wave ribbons across the viewport. */
  lineDensity?: number;
  /** Whether pointer position gently bends the flowing contour field. */
  interactive?: boolean;
}

const VERTEX_SHADER = /* glsl */ `
  attribute vec2 position;
  attribute vec2 uv;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform vec3 uBaseColor;
  uniform vec3 uLineColor;
  uniform vec3 uAccentColor;
  uniform float uDensity;
  uniform float uIsDark;

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 p = vUv * aspect;
    vec2 ptr = uPointer * aspect;

    float dPtr = length(p - ptr);
    float ptrInfluence = exp(-dPtr * dPtr * 5.5);

    // Smooth topographic scalar field formed by layered traveling waves.
    float t = uTime * 0.42;
    float waveA = sin(p.x * 2.1 + t + sin(p.y * 1.4 - t * 0.5) * 0.85);
    float waveB = cos(p.y * 2.5 - t * 0.65 + sin(p.x * 1.2 + t * 0.4) * 1.1);
    float waveC = sin((p.x + p.y) * 1.65 - t * 0.45) * 0.6;
    float warp = ptrInfluence * 0.52 * sin(dPtr * 14.0 - uTime * 1.8);

    float field = (waveA * 0.42 + waveB * 0.38 + waveC * 0.28 + warp);

    // Multi-band contour line extraction with crisp analytical anti-aliasing.
    float scaled = field * uDensity + p.y * (uDensity * 0.55);
    float fracVal = abs(fract(scaled - 0.5) - 0.5);
    float lineWidth = 0.055;
    float line = 1.0 - smoothstep(lineWidth * 0.25, lineWidth * 1.45, fracVal);

    // Secondary subtle crest glow behind each line.
    float halo = exp(-fracVal * 10.0) * 0.22;

    // Gentle edge vignette so lines frame centered content cleanly.
    float centerDist = length((vUv - 0.5) * vec2(1.15, 1.35));
    float centerCalm = smoothstep(0.08, 0.72, centerDist);
    float edgeFade = smoothstep(1.22, 0.42, centerDist);

    float strength = (line * 0.78 + halo) * (0.38 + 0.62 * centerCalm) * (0.35 + 0.65 * edgeFade);
    float accentMix = clamp(ptrInfluence * 1.15 + smoothstep(0.35, 0.9, vUv.x) * 0.28, 0.0, 1.0);
    vec3 stroke = mix(uLineColor, uAccentColor, accentMix);

    vec3 color;
    if (uIsDark > 0.5) {
      color = uBaseColor + stroke * strength * 0.82;
      color += uAccentColor * ptrInfluence * 0.08;
    } else {
      color = mix(uBaseColor, stroke, clamp(strength * 0.46, 0.0, 0.65));
      color = mix(color, uAccentColor, clamp(ptrInfluence * line * 0.26, 0.0, 0.35));
    }

    gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  }
`;

function hexToVec3(hex: string, fallback: [number, number, number]): [number, number, number] {
  const clean = hex.trim().replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(clean) && !/^[0-9a-fA-F]{3}$/.test(clean)) {
    return fallback;
  }
  const expanded =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(expanded, 16);
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

export function FlowingLinesBackground({
  children,
  className = "",
  lineColor,
  accentColor,
  speed = 1,
  lineDensity = 7,
  interactive = true,
}: FlowingLinesBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let renderer: Renderer | null = null;
    try {
      renderer = new Renderer({
        canvas,
        alpha: false,
        antialias: true,
        depth: false,
        stencil: false,
        dpr: Math.min(window.devicePixelRatio || 1, 2),
      });
    } catch {
      canvas.style.display = "none";
      return;
    }

    const gl = renderer.gl;
    if (!gl) {
      canvas.style.display = "none";
      return;
    }

    canvas.style.display = "block";

    const resolvePalette = () => {
      const dark = document.documentElement.classList.contains("dark");
      return {
        isDark: dark ? 1.0 : 0.0,
        base: dark
          ? ([0.035, 0.039, 0.047] as [number, number, number])
          : ([0.98, 0.98, 0.984] as [number, number, number]),
        line: lineColor
          ? hexToVec3(lineColor, [0.4, 0.45, 0.56])
          : dark
            ? ([0.34, 0.41, 0.56] as [number, number, number])
            : ([0.52, 0.57, 0.68] as [number, number, number]),
        accent: accentColor
          ? hexToVec3(accentColor, [0.42, 0.55, 1.0])
          : dark
            ? ([0.42, 0.55, 1.0] as [number, number, number])
            : ([0.23, 0.36, 0.86] as [number, number, number]),
      };
    };

    const initialPalette = resolvePalette();
    const targetPointer = { x: 0.5, y: 0.5 };
    const currentPointer = { x: 0.5, y: 0.5 };

    const uniforms = {
      uTime: { value: 4.0 },
      uResolution: { value: [container.clientWidth || 800, container.clientHeight || 420] },
      uPointer: { value: [0.5, 0.5] },
      uBaseColor: { value: initialPalette.base },
      uLineColor: { value: initialPalette.line },
      uAccentColor: { value: initialPalette.accent },
      uDensity: { value: Math.max(3, Math.min(14, lineDensity)) },
      uIsDark: { value: initialPalette.isDark },
    };

    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex: VERTEX_SHADER,
      fragment: FRAGMENT_SHADER,
      uniforms,
    });
    const mesh = new Mesh(gl, { geometry, program });

    const resize = () => {
      if (!renderer) return;
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      renderer.setSize(width, height);
      uniforms.uResolution.value = [width, height];
      if (prefersReduced) {
        renderer.render({ scene: mesh });
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetPointer.x = (event.clientX - rect.left) / rect.width;
      targetPointer.y = 1.0 - (event.clientY - rect.top) / rect.height;
    };

    const handlePointerLeave = () => {
      targetPointer.x = 0.5;
      targetPointer.y = 0.5;
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    if (interactive) {
      container.addEventListener("pointermove", handlePointerMove);
      container.addEventListener("pointerleave", handlePointerLeave);
    }

    const themeObserver = new MutationObserver(() => {
      const next = resolvePalette();
      uniforms.uBaseColor.value = next.base;
      uniforms.uLineColor.value = next.line;
      uniforms.uAccentColor.value = next.accent;
      uniforms.uIsDark.value = next.isDark;
      if (prefersReduced && renderer) {
        renderer.render({ scene: mesh });
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    let rafId = 0;
    const start = performance.now();

    const renderFrame = (now: number) => {
      if (!renderer) return;
      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.08;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.08;
      uniforms.uPointer.value = [currentPointer.x, currentPointer.y];
      uniforms.uTime.value = 4.0 + (now - start) * 0.001 * speed;
      renderer.render({ scene: mesh });
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    if (prefersReduced) {
      renderer.render({ scene: mesh });
    } else {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      const loseExt = gl.getExtension("WEBGL_lose_context") as {
        loseContext?: () => void;
      } | null;
      loseExt?.loseContext?.();
    };
  }, [accentColor, interactive, lineColor, lineDensity, speed]);

  return (
    <div
      ref={containerRef}
      className={`relative isolate flex min-h-[420px] w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-background ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[repeating-radial-gradient(ellipse_at_50%_60%,transparent_0px,transparent_26px,color-mix(in_srgb,var(--brand)_14%,transparent)_27px,transparent_28px)]"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center justify-center px-6 py-12 text-center">
        {children ?? (
          <div className="space-y-3 rounded-2xl border border-border/60 bg-background/55 px-7 py-6 backdrop-blur-md">
            <span className="inline-flex items-center rounded-full border border-border bg-card/80 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Interactive Contour Field
            </span>
            <h3 className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Topographic wave lines that track motion
            </h3>
            <p className="mx-auto max-w-md text-sm text-muted-foreground">
              Move your pointer across the canvas to gently deflect the shader elevation bands.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default FlowingLinesBackground;
