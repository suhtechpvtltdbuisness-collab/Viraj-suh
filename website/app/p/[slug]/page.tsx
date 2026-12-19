import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

// Pages created in the admin panel.
async function findPage(slug: string) {
  const { items } = await getContent("custom");
  return items.find((p) => p.place === "own" && p.published && p.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = await findPage(slug);
  if (!page) return { title: "Page not found" };
  return pageMetadata({
    title: `${page.title} | Viraj Jewellers`,
    description: page.body.replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/g, " ").replace(/\s+/g, " ").trim().slice(0, 160) || page.title,
    path: `/p/${slug}`,
  });
}

export default async function CustomPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await findPage(slug);
  if (!page) notFound();

  return (
    <article className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-900">{page.title}</h1>
      <div className="rich mt-6 text-lg text-gray-700" dangerouslySetInnerHTML={{ __html: page.body }} />
    </article>
  );
}
