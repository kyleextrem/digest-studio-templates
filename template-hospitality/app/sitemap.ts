import type { MetadataRoute } from "next";
import { siteConfig } from "@/config";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null) ||
  "https://example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    siteConfig.links.about,
    siteConfig.links.menu,
    siteConfig.links.gallery,
    siteConfig.links.contact,
  ];

  return routes.map((path) => ({
    url: path ? `${baseUrl}/${path.replace(/^\//, "")}` : baseUrl,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : ("monthly" as const),
    priority: path === "" ? 1 : 0.8,
  }));
}
