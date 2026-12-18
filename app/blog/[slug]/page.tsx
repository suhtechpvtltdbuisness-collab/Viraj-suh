import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { getContent, jsonLdString } from "@/lib/content";
import { CONTENT_DEFAULTS } from "@/shared/content";

async function findPost(slug: string) {
  const { items } = await getContent("blog");
  return items.find((post) => post.slug === slug && post.published);
}

export function generateStaticParams() {
  return CONTENT_DEFAULTS.blog.items.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await findPost(params.slug);
  if (!post) return { title: "Gold-selling guide" };
  return pageMetadata({
    title: `${post.title} | Viraj Jewellers`,
    description: post.description,
    path: `/blog/${params.slug}`,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await findPost(params.slug);
  if (!post) notFound();

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    url: absoluteUrl(`/blog/${params.slug}`),
    image: absoluteUrl("/images/gold-jewellery-evaluation.jpg"),
    author: { "@type": "Organization", name: "Viraj Jewellers" },
    publisher: { "@type": "Organization", name: "Viraj Jewellers" },
    dateModified: "2026-07-23",
    inLanguage: "en-IN",
  };

  return (
    <main className="min-h-screen bg-white">
      <article className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
        <p className="font-semibold uppercase tracking-[0.18em] text-amber-700">Gold-selling guide</p>
        <h1 className="mt-3 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">{post.title}</h1>
        <p className="mt-5 text-xl leading-8 text-gray-700">{post.description}</p>

        <section className="mt-10 rounded-2xl bg-amber-50 p-6" aria-labelledby="guide-focus">
          <h2 id="guide-focus" className="text-2xl font-bold text-gray-900">Key point</h2>
          <p className="mt-3 text-lg leading-8 text-gray-700">{post.focus}</p>
        </section>

        <section className="mt-10" aria-labelledby="guide-checklist">
          <h2 id="guide-checklist" className="text-2xl font-bold text-gray-900">What to check</h2>
          <ul className="mt-5 list-disc space-y-4 pl-6 text-lg leading-8 text-gray-700">
            {post.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="guide-next-step">
          <h2 id="guide-next-step" className="text-2xl font-bold text-gray-900">Next step</h2>
          <p className="mt-3 text-lg leading-8 text-gray-700">
            Review the relevant service page, then contact the team to confirm
            the current address, hours, required documents, and payment options.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="rounded-lg bg-amber-600 px-5 py-3 font-semibold text-white hover:bg-amber-700" href="/contact">Contact and directions</Link>
            <Link className="rounded-lg border border-amber-600 px-5 py-3 font-semibold text-amber-800 hover:bg-amber-50" href="/services">Browse services</Link>
            <Link className="rounded-lg border px-5 py-3 font-semibold text-gray-800 hover:bg-gray-50" href="/faq">Read FAQs</Link>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(articleLd) }} />
      </article>
    </main>
  );
}
