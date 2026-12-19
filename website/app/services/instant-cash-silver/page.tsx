import T from "@/components/T";
import { getT } from "@/lib/text";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return pageMetadata({
  title: tx("Instant Cash for Silver in Delhi | Sell Silver Today"),
  description:
    tx("Learn how silver items are assessed, weighed, valued, and paid for in Delhi."),
  path: "/services/instant-cash-silver",
});
}

export default function InstantCashSilverPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900"><T>{"Instant Cash for Silver"}</T></h1>
        <p className="mt-4 text-gray-700"><T>{"Ask about silver coins, utensils, jewellery, purity testing, rate source, documents, and payment before visiting."}</T></p>
        <h2 className="mt-8 text-2xl font-semibold text-gray-900"><T>{"Silver evaluation process"}</T></h2>
        <p className="mt-3 text-gray-700"><T>{"The team should explain the item assessment, purity test, net weight, rate used, any deductions, and the final amount before you decide."}</T></p>
        <div className="mt-6 flex gap-3">
          <a href="/contact" className="rounded bg-yellow-600 px-5 py-3 text-white"><T>{"Call Now"}</T></a>
          <a href="/services/cash-for-gold" className="rounded border px-5 py-3"><T>{"Cash for Gold"}</T></a>
        </div>
      </section>
    </main>
  );
}

