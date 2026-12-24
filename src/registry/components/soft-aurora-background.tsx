"use client";

import React, { useEffect, useRef } from "react";
import { Mesh, Program, Renderer, Triangle } from "ogl";

export interface SoftAuroraBackgroundProps {
  /** Optional foreground content rendered centered over the aurora canvas. */
  children?: React.ReactNode;
  /** Additional class names applied to the outer container. */
  className?: string;
  /** Animation drift speed multiplier. */
  speed?: number;
  /** Ribbon brightness multiplier (0.3–1.8). */
  intensity?: number;
  /** First aurora ribbon hex color. Defaults adapt to theme. */
  colorA?: string;
  /** Second aurora ribbon hex color. Defaults adapt to theme. */
  colorB?: string;
  /** Third aurora ribbon hex color. Defaults adapt to theme. */
  colorC?: string;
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
  uniform vec3 uBaseColor;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform float uIntensity;
  uniform float uIsDark;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.03 + vec2(1.7, -1.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.22;

    float warp1 = fbm(vec2(uv.x * 2.2 + t, uv.y * 1.4 - t * 0.6));
    float warp2 = fbm(vec2(uv.x * 1.9 - t * 0.7, uv.y * 1.8 + t * 0.4));

    float bandA = exp(-pow((uv.y - (0.64 + (warp1 - 0.5) * 0.42)) * 3.1, 2.0));
    float bandB = exp(-pow((uv.y - (0.48 + (warp2 - 0.5) * 0.48)) * 2.8, 2.0));
    float bandC = exp(-pow((uv.y - (0.34 + (warp1 * warp2 - 0.25) * 0.65)) * 2.6, 2.0));

    float horizA = smoothstep(-0.1, 0.45, uv.x) * smoothstep(1.15, 0.3, uv.x);
    float horizB = smoothstep(0.0, 0.65, uv.x) * smoothstep(1.1, 0.15, uv.x);
    float horizC = smoothstep(-0.1, 0.35, uv.x) * smoothstep(1.05, 0.45, uv.x);

    float wA = bandA * (0.42 + 0.58 * horizA) * (0.55 + 0.45 * sin(uv.x * 3.4 + t * 1.5));
    float wB = bandB * (0.38 + 0.62 * horizB) * (0.55 + 0.45 * cos(uv.x * 2.8 - t * 1.2));
    float wC = bandC * (0.45 + 0.55 * horizC) * (0.5 + 0.5 * sin(uv.x * 4.1 - t * 1.1));

    vec3 color;
    if (uIsDark > 0.5) {
      color = uBaseColor;
      color += uColorA * wA * 0.38 * uIntensity;
      color += uColorB * wB * 0.32 * uIntensity;
      color += uColorC * wC * 0.28 * uIntensity;
      float glow = smoothstep(0.0, 0.85, wA + wB * 0.8 + wC * 0.6);
      color += vec3(0.04, 0.05, 0.09) * glow;
    } else {
      color = uBaseColor;
      color = mix(color, uColorA, clamp(wA * 0.26 * uIntensity, 0.0, 0.42));
      color = mix(color, uColorB, clamp(wB * 0.22 * uIntensity, 0.0, 0.36));
      color = mix(color, uColorC, clamp(wC * 0.20 * uIntensity, 0.0, 0.34));
    }

    float dither = (hash(gl_FragCoord.xy) - 0.5) / 255.0;
    gl_FragColor = vec4(clamp(color + dither, 0.0, 1.0), 1.0);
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

export function SoftAuroraBackground({
  children,
  className = "",
  speed = 1,
  intensity = 1,
  colorA,
  colorB,
  colorC,
}: SoftAuroraBackgroundProps) {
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
          : ([0.98, 0.98, 0.985] as [number, number, number]),
        a: colorA
          ? hexToVec3(colorA, [0.32, 0.45, 0.95])
          : dark
            ? ([0.26, 0.42, 0.94] as [number, number, number])
            : ([0.38, 0.52, 0.96] as [number, number, number]),
        b: colorB
          ? hexToVec3(colorB, [0.18, 0.72, 0.76])
          : dark
            ? ([0.14, 0.66, 0.74] as [number, number, number])
            : ([0.28, 0.76, 0.80] as [number, number, number]),
        c: colorC
          ? hexToVec3(colorC, [0.48, 0.36, 0.88])
          : dark
            ? ([0.44, 0.32, 0.82] as [number, number, number])
            : ([0.58, 0.48, 0.92] as [number, number, number]),
      };
    };

    const initial = resolvePalette();
    const uniforms = {
      uTime: { value: 9.0 },
      uResolution: { value: [container.clientWidth || 800, container.clientHeight || 420] },
      uBaseColor: { value: initial.base },
      uColorA: { value: initial.a },
      uColorB: { value: initial.b },
      uColorC: { value: initial.c },
      uIntensity: { value: Math.max(0.3, Math.min(1.8, intensity)) },
      uIsDark: { value: initial.isDark },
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

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const themeObserver = new MutationObserver(() => {
      const next = resolvePalette();
      uniforms.uBaseColor.value = next.base;
      uniforms.uColorA.value = next.a;
      uniforms.uColorB.value = next.b;
      uniforms.uColorC.value = next.c;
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
      uniforms.uTime.value = 9.0 + (now - start) * 0.001 * speed;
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
      const loseExt = gl.getExtension("WEBGL_lose_context") as {
        loseContext?: () => void;
      } | null;
      loseExt?.loseContext?.();
    };
  }, [colorA, colorB, colorC, intensity, speed]);

  return (
    <div
      ref={containerRef}
      className={`relative isolate flex min-h-[420px] w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-background ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_30%,color-mix(in_srgb,var(--brand)_26%,transparent),transparent_58%),radial-gradient(ellipse_at_72%_52%,color-mix(in_srgb,#14b8a6_20%,transparent),transparent_56%),radial-gradient(ellipse_at_50%_75%,color-mix(in_srgb,#7c3aed_18%,transparent),transparent_60%)]"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center justify-center px-6 py-12 text-center">
        {children ?? (
          <div className="space-y-3">
            <span className="inline-flex items-center rounded-full border border-border/80 bg-background/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground backdrop-blur-md">
              Soft Aurora Shader
            </span>
            <h3 className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Calm atmospheric bands for modern heroes
            </h3>
            <p className="mx-auto max-w-md text-sm text-muted-foreground">
              Diffused cobalt, teal, and violet ribbons blend smoothly with anti-banding dither.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default SoftAuroraBackground;
