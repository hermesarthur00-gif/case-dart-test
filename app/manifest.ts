import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Case d'art — Maison d'art",
    short_name: "Case d'art",
    description: "Des œuvres uniques qui se racontent.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F5F3",
    theme_color: "#0E0E0E",
    lang: "fr",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
