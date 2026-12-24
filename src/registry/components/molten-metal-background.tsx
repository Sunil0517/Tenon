"use client";

import React, { useEffect, useRef } from "react";
import { Mesh, Program, Renderer, Triangle } from "ogl";

export interface MoltenMetalBackgroundProps {
  /** Optional foreground content layered centered above the shader surface. */
  children?: React.ReactNode;
  /** Additional class names applied to the outer container. */
  className?: string;
  /** Flow speed multiplier. */
  speed?: number;
  /** Spatial frequency scale of the liquid folds. */
  scale?: number;
  /** Crisp specular highlight intensity (0.2–2). */
  specularStrength?: number;
  /** Optional hex color tint blended into the metallic reflections. */
  tintColor?: string;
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
  uniform vec3 uTint;
  uniform float uScale;
  uniform float uSpecular;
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
    float val = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      val += amp * noise(p);
      p = rot * p * 2.02;
      amp *= 0.5;
    }
    return val;
  }

  float heightField(vec2 p, float t) {
    vec2 q = vec2(
      fbm(p + vec2(0.0, 0.0) + t * 0.14),
      fbm(p + vec2(5.2, 1.3) - t * 0.11)
    );
    vec2 r = vec2(
      fbm(p + 2.6 * q + vec2(1.7, 9.2) + t * 0.09),
      fbm(p + 2.6 * q + vec2(8.3, 2.8) - t * 0.10)
    );
    return fbm(p + 2.2 * r);
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 p = (vUv - 0.5) * aspect * uScale;
    vec2 ptr = (uPointer - 0.5) * aspect * uScale;

    float t = uTime * 0.85;
    vec2 pull = p - ptr;
    p += pull * exp(-dot(pull, pull) * 0.65) * 0.18;

    float h = heightField(p, t);
    float eps = 0.035;
    float hx = heightField(p + vec2(eps, 0.0), t);
    float hy = heightField(p + vec2(0.0, eps), t);

    vec3 normal = normalize(vec3((h - hx) * 7.5, (h - hy) * 7.5, 1.0));
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 lightKey = normalize(vec3(-0.55, 0.62, 0.72));
    vec3 lightRim = normalize(vec3(0.75, -0.45, 0.48));

    float diff = max(dot(normal, lightKey), 0.0);
    vec3 halfKey = normalize(lightKey + viewDir);
    vec3 halfRim = normalize(lightRim + viewDir);

    float specKey = pow(max(dot(normal, halfKey), 0.0), 38.0) * uSpecular;
    float specBroad = pow(max(dot(normal, halfKey), 0.0), 8.0) * 0.38;
    float specRim = pow(max(dot(normal, halfRim), 0.0), 20.0) * 0.55 * uSpecular;
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.0);

    vec3 color;
    if (uIsDark > 0.5) {
      vec3 deepBase = vec3(0.035, 0.04, 0.055);
      vec3 midMetal = vec3(0.11, 0.135, 0.19);
      color = mix(deepBase, midMetal, smoothstep(0.22, 0.82, h));
      color += mix(vec3(0.45, 0.54, 0.72), uTint, 0.55) * (diff * 0.16 + specBroad * 0.34);
      color += mix(vec3(0.86, 0.91, 1.0), uTint, 0.32) * specKey * 0.78;
      color += uTint * (specRim * 0.44 + fresnel * 0.24);
    } else {
      vec3 lightBase = vec3(0.89, 0.905, 0.935);
      vec3 midPearl = vec3(0.975, 0.978, 0.988);
      color = mix(lightBase, midPearl, smoothstep(0.2, 0.85, h));
      color = mix(color, mix(vec3(0.68, 0.72, 0.82), uTint, 0.38), fresnel * 0.42);
      color += vec3(1.0) * (specKey * 0.52 + specBroad * 0.22);
      color = mix(color, uTint, specRim * 0.16);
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

export function MoltenMetalBackground({
  children,
  className = "",
  speed = 1,
  scale = 2.1,
  specularStrength = 1,
  tintColor,
}: MoltenMetalBackgroundProps) {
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
        tint: tintColor
          ? hexToVec3(tintColor, [0.42, 0.55, 1.0])
          : dark
            ? ([0.42, 0.55, 1.0] as [number, number, number])
            : ([0.26, 0.38, 0.82] as [number, number, number]),
      };
    };

    const initial = resolvePalette();
    const targetPointer = { x: 0.5, y: 0.5 };
    const currentPointer = { x: 0.5, y: 0.5 };

    const uniforms = {
      uTime: { value: 6.5 },
      uResolution: { value: [container.clientWidth || 800, container.clientHeight || 420] },
      uPointer: { value: [0.5, 0.5] },
      uTint: { value: initial.tint },
      uScale: { value: Math.max(0.8, Math.min(4.5, scale)) },
      uSpecular: { value: Math.max(0.2, Math.min(2, specularStrength)) },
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

    const handlePointerMove = (event: PointerEvent) => {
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
    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);

    const themeObserver = new MutationObserver(() => {
      const next = resolvePalette();
      uniforms.uTint.value = next.tint;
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
      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.06;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.06;
      uniforms.uPointer.value = [currentPointer.x, currentPointer.y];
      uniforms.uTime.value = 6.5 + (now - start) * 0.001 * speed;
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
  }, [scale, specularStrength, speed, tintColor]);

  return (
    <div
      ref={containerRef}
      className={`relative isolate flex min-h-[420px] w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-background ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,color-mix(in_srgb,var(--brand)_22%,transparent),transparent_58%),linear-gradient(135deg,var(--muted),var(--background))]"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center justify-center px-6 py-12 text-center">
        {children ?? (
          <div className="space-y-3 rounded-2xl border border-border/60 bg-background/50 px-7 py-6 backdrop-blur-md">
            <span className="inline-flex items-center rounded-full border border-border bg-card/80 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Domain-Warped Metal Shader
            </span>
            <h3 className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Liquid slate with crisp specular folds
            </h3>
            <p className="mx-auto max-w-md text-sm text-muted-foreground">
              Analytical normals and Fresnel rim reflections shift smoothly across light and dark surfaces.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MoltenMetalBackground;
