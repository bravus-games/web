import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Bravus Games",
    short_name: "Bravus",
    description:
      "Independent mobile game studio. Simple, accessible, highly replayable games.",
    start_url: "/es",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#2F6BFF",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/logo-icon-blue.png",
        sizes: "any",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
