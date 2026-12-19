import T from "@/components/T";
import { getT } from "@/lib/text";
import Link from "next/link";
import type { Metadata } from "next";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { getContent, jsonLdString } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return pageMetadata({
  title: tx("Gold-Selling Guides for Delhi | Viraj Jewellers Blog"),
  description:
    tx("Practical guides to gold rates, purity, documents, buyers, silver, diamonds, and selling gold in Delhi."),
  path: "/blog",
});
}

export default async function BlogIndexPage() {
  const { items } = await getContent("blog");
  const posts = items.filter((post) => post.published);
  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Gold-Selling Guides for Delhi",
    url: absoluteUrl("/blog"),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: post.title,
        url: absoluteUrl(`/blog/${post.slug}`),
      })),
    },
  };

  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900"><T>{"Blog"}</T></h1>
        <ul className="mt-6 space-y-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link className="text-yellow-700 hover:underline" href={`/blog/${p.slug}`}>
                <T>{p.title}</T>
              </Link>
            </li>
          ))}
        </ul>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(collectionLd) }} />
      </section>
    </main>
  );
}
