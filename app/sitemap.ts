import type { MetadataRoute } from "next";
import { ARTWORKS, SITE_URL } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/exposition`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/a-propos`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];
  const works: MetadataRoute.Sitemap = ARTWORKS.map((w) => ({
    url: `${SITE_URL}/oeuvres/${w.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
    images: [`${SITE_URL}${w.image}`],
  }));
  return [...pages, ...works];
}
