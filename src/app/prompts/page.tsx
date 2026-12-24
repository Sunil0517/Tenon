import type { Metadata } from "next";
import { REGISTRY_INDEX } from "@/registry/index.generated";
import { PromptStudioPage } from "@/components/prompts/PromptStudioPage";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "AI Prompt Studio",
  description:
    "Customize structured Markdown prompts for any Tenon UI component. Tune target stack, palette mood, motion intensity, and brand context for Cursor, Claude, or plain HTML.",
  alternates: { canonical: `${SITE_URL}/prompts` },
  openGraph: {
    siteName: SITE_NAME,
    title: "AI Prompt Studio — Tenon UI",
    description:
      "Generate stack-aware, token-accurate AI UI prompts from every component in the Tenon UI registry.",
    url: `${SITE_URL}/prompts`,
  },
};

export default function PromptsRoute() {
  return <PromptStudioPage items={REGISTRY_INDEX} />;
}
