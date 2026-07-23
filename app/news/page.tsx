import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Gold Market and Business Updates | Viraj Jewellers",
  description:
    "Read current gold-market, service, and store updates from Viraj Jewellers in Lajpat Nagar, Delhi.",
  path: "/news",
});

const updates = [
  {
    title: "How to Check a Gold-Buying Quote",
    summary:
      "Before accepting an evaluation, ask how purity, weight, rate source, deductions, and payment are recorded.",
    date: "2026-07-23",
  },
  {
    title: "Questions to Ask Before Selling Gold",
    summary:
      "A clear written quote and an observable testing process help you understand the final amount before you decide.",
    date: "2026-07-23",
  },
];

export default function NewsPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-bold text-gray-900">Gold Market and Business Updates</h1>
        <p className="mt-4 max-w-3xl text-gray-700">
          Practical updates for people researching gold evaluation, local
          services, and safe selling in Delhi. Verify live rates and service
          details with the team before visiting.
        </p>
        <div className="mt-10 space-y-6">
          {updates.map((update) => (
            <article key={update.title} className="rounded-lg border border-gray-200 bg-gray-50 p-6">
              <p className="text-sm text-gray-500">
                <time dateTime={update.date}>{update.date}</time>
              </p>
              <h2 className="mt-2 text-xl font-semibold text-gray-900">{update.title}</h2>
              <p className="mt-2 text-gray-700">{update.summary}</p>
            </article>
          ))}
        </div>
        <Link href="/blog" className="mt-8 inline-block rounded bg-yellow-600 px-5 py-3 font-medium text-white hover:bg-yellow-700">
          Read gold-selling guides
        </Link>
      </section>
    </main>
  );
}
