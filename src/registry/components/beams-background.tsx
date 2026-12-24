"use client";

import React, { useEffect, useRef } from "react";
import { Mesh, Program, Renderer, Triangle } from "ogl";

export interface BeamsBackgroundProps {
  /** Optional content rendered centered above the WebGL beams layer. */
  children?: React.ReactNode;
  /** Additional class names applied to the outer container. */
  className?: string;
  /** Primary light beam color as a CSS hex string. Defaults adapt to theme. */
  beamColor?: string;
  /** Secondary ambient beam color as a CSS hex string. Defaults adapt to theme. */
  secondaryColor?: string;
  /** Beam brightness multiplier between 0.2 and 2. */
  intensity?: number;
  /** Animation speed multiplier. */
  speed?: number;
  /** Number of layered volumetric rays (3–12). */
  beamCount?: number;
  /** Diagonal angle of the rays in degrees. */
  angle?: number;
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
  uniform vec3 uPrimaryColor;
  uniform vec3 uSecondaryColor;
  uniform float uIntensity;
  uniform float uBeamCount;
  uniform float uAngle;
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
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 p = (vUv - 0.5) * aspect;

    // Rotate coordinates to create diagonal volumetric shafts.
    float rad = radians(uAngle);
    float cs = cos(rad);
    float sn = sin(rad);
    vec2 r = mat2(cs, -sn, sn, cs) * p;

    float originY = r.y + 0.62;
    float fanSpread = r.x / (0.68 + max(originY, 0.0) * 0.55);

    float beamAccum = 0.0;
    float secAccum = 0.0;
    float count = clamp(uBeamCount, 3.0, 12.0);

    for (float i = 0.0; i < 12.0; i++) {
      if (i >= count) break;
      float t = i / max(count - 1.0, 1.0);
      float drift = sin(uTime * (0.28 + t * 0.14) + i * 2.13) * 0.18;
      float center = mix(-0.85, 0.85, t) + drift;
      float width = 0.075 + 0.055 * sin(uTime * 0.22 + i * 1.37);

      float dist = abs(fanSpread - center);
      float shaft = exp(-(dist * dist) / max(width * width, 0.002));
      float streak = fbm(vec2(fanSpread * 4.5 + i * 1.7, r.y * 1.6 - uTime * 0.18));
      float pulse = 0.62 + 0.38 * sin(uTime * 0.45 + i * 1.9);

      float weight = shaft * (0.45 + 0.75 * streak) * pulse;
      if (mod(i, 2.0) < 0.5) {
        beamAccum += weight;
      } else {
        secAccum += weight;
      }
    }

    // Soft longitudinal fade so rays originate gently from top edge.
    float longitudinal = smoothstep(-0.78, 0.35, r.y) * smoothstep(0.95, -0.35, r.y);
    float vignette = 1.0 - smoothstep(0.32, 1.25, length((vUv - 0.5) * vec2(1.15, 1.05)));

    float norm = 3.2 / max(count, 3.0);
    float pMask = clamp(beamAccum * norm * longitudinal * (0.55 + 0.45 * vignette), 0.0, 1.4);
    float sMask = clamp(secAccum * norm * longitudinal * (0.55 + 0.45 * vignette), 0.0, 1.4);

    // Subtle atmospheric core haze near the beam apex.
    float apex = exp(-dot(p - vec2(-0.18, 0.56), p - vec2(-0.18, 0.56)) * 2.4);

    vec3 color;
    if (uIsDark > 0.5) {
      color = uBaseColor;
      color += uPrimaryColor * pMask * 0.46 * uIntensity;
      color += uSecondaryColor * sMask * 0.34 * uIntensity;
      color += mix(uPrimaryColor, vec3(0.92, 0.96, 1.0), 0.38) * apex * 0.24 * uIntensity;
    } else {
      color = uBaseColor;
      vec3 tintP = mix(uBaseColor, uPrimaryColor, clamp(pMask * 0.32 * uIntensity, 0.0, 0.55));
      vec3 tintS = mix(tintP, uSecondaryColor, clamp(sMask * 0.26 * uIntensity, 0.0, 0.45));
      color = mix(tintS, vec3(1.0), clamp(apex * 0.22, 0.0, 0.25));
    }

    // Anti-banding dither.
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

export function BeamsBackground({
  children,
  className = "",
  beamColor,
  secondaryColor,
  intensity = 1,
  speed = 1,
  beamCount = 7,
  angle = -28,
}: BeamsBackgroundProps) {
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
          : ([0.976, 0.98, 0.988] as [number, number, number]),
        primary: beamColor
          ? hexToVec3(beamColor, [0.42, 0.55, 1.0])
          : dark
            ? ([0.38, 0.52, 1.0] as [number, number, number])
            : ([0.23, 0.36, 0.86] as [number, number, number]),
        secondary: secondaryColor
          ? hexToVec3(secondaryColor, [0.32, 0.72, 0.88])
          : dark
            ? ([0.22, 0.68, 0.82] as [number, number, number])
            : ([0.32, 0.63, 0.78] as [number, number, number]),
      };
    };

    const initialPalette = resolvePalette();

    const uniforms = {
      uTime: { value: 12.0 },
      uResolution: { value: [container.clientWidth || 800, container.clientHeight || 420] },
      uBaseColor: { value: initialPalette.base },
      uPrimaryColor: { value: initialPalette.primary },
      uSecondaryColor: { value: initialPalette.secondary },
      uIntensity: { value: Math.max(0.2, Math.min(2, intensity)) },
      uBeamCount: { value: Math.max(3, Math.min(12, beamCount)) },
      uAngle: { value: angle },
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

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const themeObserver = new MutationObserver(() => {
      const next = resolvePalette();
      uniforms.uBaseColor.value = next.base;
      uniforms.uPrimaryColor.value = next.primary;
      uniforms.uSecondaryColor.value = next.secondary;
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
      uniforms.uTime.value = 12.0 + ((now - start) * 0.001) * speed;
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
  }, [angle, beamColor, beamCount, intensity, secondaryColor, speed]);

  return (
    <div
      ref={containerRef}
      className={`relative isolate flex min-h-[420px] w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-background ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_0%,color-mix(in_srgb,var(--brand)_24%,transparent),transparent_60%),radial-gradient(ellipse_at_80%_20%,color-mix(in_srgb,#38bdf8_16%,transparent),transparent_55%)]"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/30"
      />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center justify-center px-6 py-12 text-center">
        {children ?? (
          <div className="space-y-3">
            <span className="inline-flex items-center rounded-full border border-border/80 bg-background/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground backdrop-blur-md">
              Volumetric WebGL Beams
            </span>
            <h3 className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Architectural light, rendered on the GPU
            </h3>
            <p className="mx-auto max-w-md text-sm text-muted-foreground">
              Drop your hero headline, CTAs, or product lockup directly inside the children slot.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default BeamsBackground;
