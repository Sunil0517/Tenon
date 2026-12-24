import type { Metadata } from "next";
import { REGISTRY_INDEX } from "@/registry/index.generated";
import { SavedCollectionPage } from "@/components/prompts/SavedCollectionPage";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Saved Components",
  description:
    "Reorder your bookmarked Tenon UI sections and generate a single cohesive multi-section AI build prompt.",
  alternates: { canonical: `${SITE_URL}/saved` },
  robots: { index: false, follow: true },
};

export default function SavedRoute() {
  return <SavedCollectionPage allItems={REGISTRY_INDEX} />;
}
