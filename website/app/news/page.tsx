import T from "@/components/T";
import { getT } from "@/lib/text";
import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return pageMetadata({
  title: tx("Gold Market and Business Updates | Viraj Jewellers"),
  description:
    tx("Read current gold-market, service, and store updates from Viraj Jewellers in Lajpat Nagar, Delhi."),
  path: "/news",
});
}

export default async function NewsPage() {
  const { items: updates } = await getContent("news");
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-bold text-gray-900"><T>{"Gold Market and Business Updates"}</T></h1>
        <p className="mt-4 max-w-3xl text-gray-700"><T>{"Practical updates for people researching gold evaluation, local services, and safe selling in Delhi. Verify live rates and service details with the team before visiting."}</T></p>
        <div className="mt-10 space-y-6">
          {updates.map((update) => (
            <article key={update.title} className="rounded-lg border border-gray-200 bg-gray-50 p-6">
              <p className="text-sm text-gray-500">
                <time dateTime={update.date}><T>{update.date}</T></time>
              </p>
              <h2 className="mt-2 text-xl font-semibold text-gray-900"><T>{update.title}</T></h2>
              <p className="mt-2 text-gray-700"><T>{update.summary}</T></p>
            </article>
          ))}
        </div>
        <Link href="/blog" className="mt-8 inline-block rounded bg-yellow-600 px-5 py-3 font-medium text-white hover:bg-yellow-700"><T>{"Read gold-selling guides"}</T></Link>
      </section>
    </main>
  );
}
