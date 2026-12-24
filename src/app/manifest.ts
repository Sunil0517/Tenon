import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tenon UI — React & Tailwind Component Library",
    short_name: "TenonUI",
    description:
      "Free, open-source React, Next.js, and Tailwind CSS v4 component library with live previews, theme presets, and structured AI prompts.",
    start_url: "/",
    display: "standalone",
    background_color: "#090a0c",
    theme_color: "#090a0c",
    icons: [
      {
        src: "/favicon.svg",
        type: "image/svg+xml",
        sizes: "any",
      },
      {
        src: "/icon",
        type: "image/png",
        sizes: "48x48",
      },
      {
        src: "/apple-icon",
        type: "image/png",
        sizes: "180x180",
      },
    ],
  };
}
