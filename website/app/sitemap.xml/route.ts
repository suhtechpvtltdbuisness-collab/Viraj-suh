import { getContent } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";
import { SITEMAP_PATHS } from "@/lib/site-routes";
import { CONTENT_DEFAULTS } from "@/shared/content";

export const dynamic = "force-dynamic";

// A route handler (not sitemap.ts) so published posts are read on every request.
export async function GET() {
  const now = new Date();
  const { items } = await getContent("blog");

  // Posts managed from the admin panel come from content, not the static list.
  const managed = new Set(CONTENT_DEFAULTS.blog.items.map((post) => `/blog/${post.slug}`));
  const paths: string[] = [
    ...SITEMAP_PATHS.filter((path) => !managed.has(path)),
    ...items.filter((post) => post.published).map((post) => `/blog/${post.slug}`),
    ...(await getContent("custom")).items.filter((p) => p.published && p.place === "own").map((p) => `/p/${p.slug}`),
  ];

  const urls = paths.map((path) => {
    const changeFrequency = path === "/gold-rates-today" || path === "/news" ? "daily" : "monthly";
    const priority =
      path === "/" ? 1 : path.includes("cash-for-gold") || path.includes("lajpat-nagar") ? 0.9 : 0.7;
    return `<url><loc>${absoluteUrl(path)}</loc><lastmod>${now.toISOString()}</lastmod><changefreq>${changeFrequency}</changefreq><priority>${priority}</priority></url>`;
  });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
