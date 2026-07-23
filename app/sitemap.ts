import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { SITEMAP_PATHS } from "@/lib/site-routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return SITEMAP_PATHS.map((path) => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency:
      path === "/gold-rates-today" || path === "/news" ? "daily" : "monthly",
    priority:
      path === "/"
        ? 1
        : path.includes("cash-for-gold") || path.includes("lajpat-nagar")
          ? 0.9
          : 0.7,
  }));
}
