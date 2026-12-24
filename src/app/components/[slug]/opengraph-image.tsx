import { ImageResponse } from "next/og";
import { getCategoryBySlug } from "@/registry/categories";
import { getAllSlugs, getRegistryEntry } from "@/registry/index.generated";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export const alt = `${SITE_NAME} — React & Tailwind CSS Component`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

function truncateText(text: string, maxLength = 130): string {
  const clean = text.trim().replace(/\s+/g, " ");
  if (clean.length <= maxLength) return clean;
  return `${clean.slice(0, maxLength - 1).trimEnd()}…`;
}

const MOTION_LABELS: Record<string, string> = {
  static: "Static",
  subtle: "Subtle Motion",
  animated: "Animated",
  interactive: "Interactive",
  webgl: "WebGL",
};

const pillStyle = {
  display: "flex",
  flexDirection: "row" as const,
  alignItems: "center",
  gap: "8px",
  padding: "10px 18px",
  borderRadius: "9999px",
  border: "1px solid #23262f",
  backgroundColor: "#12151c",
  color: "#e4e4e7",
  fontSize: 18,
  fontWeight: 500,
};

export default async function ComponentOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getRegistryEntry(slug);
  const category = entry ? getCategoryBySlug(entry.category) : undefined;
  const host = new URL(SITE_URL).host;

  const title = entry ? entry.title : SITE_NAME;
  const description = truncateText(
    entry
      ? entry.description
      : "Free, open-source React, Next.js, and Tailwind CSS v4 component library with live previews and AI prompts.",
    130
  );
  const categoryLabel = category ? category.name : "Component";

  const badges: string[] = entry
    ? [
        MOTION_LABELS[entry.motionLevel] ?? entry.motionLevel,
        ...(entry.supportsDarkMode ? ["Light & Dark"] : []),
        "Standalone TSX",
        "AI Prompt",
      ]
    : ["Tailwind v4", "Light & Dark", "Standalone TSX", "AI Prompt"];

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          backgroundColor: "#090a0c",
          padding: "36px",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            borderRadius: "24px",
            border: "1px solid #23262f",
            backgroundColor: "#0d0f14",
            backgroundImage:
              "radial-gradient(circle at 86% 14%, rgba(59, 91, 219, 0.24) 0%, rgba(59, 91, 219, 0.07) 38%, transparent 68%)",
            padding: "48px 52px",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "16px",
              }}
            >
              <svg viewBox="0 0 32 32" width="44" height="44">
                <rect
                  x="0.5"
                  y="0.5"
                  width="31"
                  height="31"
                  rx="7"
                  fill="#090a0c"
                  stroke="#23262f"
                  strokeWidth="1"
                />
                <rect x="6" y="7" width="20" height="6" rx="1.8" fill="#f4f4f5" />
                <rect x="12" y="15" width="6" height="10" rx="1.8" fill="#f4f4f5" />
                <rect x="20" y="15" width="6" height="10" rx="1.8" fill="#6c8cff" />
              </svg>
              <div
                style={{
                  display: "flex",
                  fontSize: 28,
                  fontWeight: 700,
                  color: "#f4f4f5",
                  letterSpacing: "-0.02em",
                }}
              >
                {SITE_NAME}
              </div>
              <div
                style={{
                  display: "flex",
                  padding: "6px 14px",
                  borderRadius: "9999px",
                  border: "1px solid rgba(108, 140, 255, 0.35)",
                  backgroundColor: "rgba(59, 91, 219, 0.14)",
                  color: "#8ea8ff",
                  fontSize: 16,
                  fontWeight: 600,
                }}
              >
                {categoryLabel}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                padding: "8px 16px",
                borderRadius: "9999px",
                border: "1px solid #23262f",
                backgroundColor: "#12151c",
                color: "#a1a1aa",
                fontSize: 16,
                fontWeight: 500,
              }}
            >
              Open Source · MIT
            </div>
          </div>

          {/* Main copy */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              maxWidth: "1000px",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 54,
                fontWeight: 700,
                color: "#f4f4f5",
                letterSpacing: "-0.03em",
                lineHeight: 1.12,
              }}
            >
              {title}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 24,
                color: "#a1a1aa",
                lineHeight: 1.45,
                maxWidth: "900px",
              }}
            >
              {description}
            </div>
          </div>

          {/* Footer */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              paddingTop: "24px",
              borderTop: "1px solid #23262f",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "12px",
              }}
            >
              {badges.map((label, index) => (
                <div key={label} style={pillStyle}>
                  {index === 0 ? (
                    <div
                      style={{
                        display: "flex",
                        width: "8px",
                        height: "8px",
                        borderRadius: "9999px",
                        backgroundColor: "#6c8cff",
                      }}
                    />
                  ) : null}
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                padding: "9px 16px",
                borderRadius: "10px",
                border: "1px solid #23262f",
                backgroundColor: "#090a0c",
                color: "#a1a1aa",
                fontSize: 18,
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              }}
            >
              {host}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
