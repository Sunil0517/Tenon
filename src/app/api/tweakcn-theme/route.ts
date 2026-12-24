import { NextRequest, NextResponse } from "next/server";
import { parseTweakcnThemeId, sanitizeThemeVars } from "@/lib/theme-presets";
import { extractThemeFromTweakcnHtml } from "@/lib/parse-css-theme";

interface TweakcnJsonPayload {
  name?: unknown;
  title?: unknown;
  cssVars?: {
    light?: Record<string, unknown>;
    dark?: Record<string, unknown>;
  };
  styles?: {
    light?: Record<string, unknown>;
    dark?: Record<string, unknown>;
  };
}

async function fetchWithTimeout(
  url: string,
  accept: string,
  timeoutMs = 8000
): Promise<Response | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      signal: controller.signal,
      headers: {
        accept,
        "user-agent": "TenonUI-ThemeImporter/1.0",
      },
      cache: "no-store",
    });
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function normalizeJsonResponse(
  id: string,
  data: TweakcnJsonPayload
): { id: string; name: string; lightVars: Record<string, string>; darkVars: Record<string, string> } | null {
  const rawLight = data?.cssVars?.light ?? data?.styles?.light;
  if (!rawLight || typeof rawLight !== "object" || Array.isArray(rawLight)) {
    return null;
  }
  const lightVars = sanitizeThemeVars(rawLight);
  if (Object.keys(lightVars).length === 0) {
    return null;
  }

  const rawDark = data?.cssVars?.dark ?? data?.styles?.dark;
  const darkVars =
    rawDark && typeof rawDark === "object" && !Array.isArray(rawDark)
      ? sanitizeThemeVars(rawDark)
      : {};

  const title =
    typeof data.title === "string" && data.title.trim() ? data.title.trim() : undefined;
  const name =
    typeof data.name === "string" && data.name.trim() ? data.name.trim() : undefined;

  return {
    id,
    name: title || name || id,
    lightVars,
    darkVars,
  };
}

export async function GET(request: NextRequest) {
  const rawId = request.nextUrl.searchParams.get("id") ?? "";
  const id = parseTweakcnThemeId(rawId);
  if (!id) {
    return NextResponse.json(
      { error: "Invalid tweakcn theme URL or ID." },
      { status: 400 }
    );
  }

  const encoded = encodeURIComponent(id);
  const jsonEndpoints = [
    `https://tweakcn.com/r/themes/${encoded}.json`,
    `https://tweakcn.com/r/themes/${encoded}`,
  ];

  let sawNotFound = false;
  let lastStatus: number | null = null;

  for (const endpoint of jsonEndpoints) {
    const res = await fetchWithTimeout(endpoint, "application/json");
    if (!res) continue;
    lastStatus = res.status;
    if (res.status === 404) {
      sawNotFound = true;
      continue;
    }
    if (!res.ok) continue;

    try {
      const json = (await res.json()) as TweakcnJsonPayload;
      const normalized = normalizeJsonResponse(id, json);
      if (normalized) {
        return NextResponse.json(normalized, {
          headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
        });
      }
    } catch {
      // Fall through to HTML fallback.
    }
  }

  // Fallback: fetch public theme page HTML and extract embedded theme tokens safely.
  const htmlRes = await fetchWithTimeout(`https://tweakcn.com/themes/${encoded}`, "text/html");
  if (htmlRes) {
    lastStatus = htmlRes.status;
    if (htmlRes.ok) {
      try {
        const html = await htmlRes.text();
        const extracted = extractThemeFromTweakcnHtml(html);
        if (extracted) {
          return NextResponse.json(
            {
              id,
              name: extracted.name || id,
              lightVars: extracted.lightVars,
              darkVars: extracted.darkVars,
            },
            {
              headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
            }
          );
        }
      } catch {
        // Fall through to structured error response.
      }
    } else if (htmlRes.status === 404) {
      sawNotFound = true;
    }
  }

  if (sawNotFound && (lastStatus === 404 || lastStatus === null)) {
    return NextResponse.json(
      {
        error: `Theme "${id}" was not found on tweakcn.com. Open it in tweakcn and use Paste CSS instead.`,
      },
      { status: 404 }
    );
  }

  return NextResponse.json(
    {
      error: `tweakcn.com returned an error${lastStatus ? ` (HTTP ${lastStatus})` : ""} for "${id}". Open it on tweakcn.com, click Copy Code (CSS), and switch to "Paste CSS".`,
    },
    { status: 502 }
  );
}
