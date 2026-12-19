import T from "@/components/T";
import { getT } from "@/lib/text";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return pageMetadata({
  title: tx("Gold Buyer in Delhi | Evaluation and Payment Questions"),
  description:
    tx("Understand the gold-buying process across the verified Delhi service area, including testing, documents, pricing, and payment."),
  path: "/services/gold-buyer-delhi",
});
}

export default function GoldBuyerDelhiPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900"><T>{"Gold Buyer in Delhi"}</T></h1>
        <p className="mt-4 text-gray-700"><T>{"We buy gold across "}</T><strong><T>{"South Delhi"}</T></strong><T>{" including Lajpat Nagar, CR Park, Nehru Place and Defence Colony. Confirm current coverage, rates, documents, and payment options with the team."}</T></p>
        <h2 className="mt-8 text-2xl font-semibold text-gray-900"><T>{"What affects a gold evaluation?"}</T></h2>
        <p className="mt-3 text-gray-700"><T>{"Purity, net weight, the current rate source, item condition, stones, deductions, and documentation can affect the final amount. Ask for each part of the calculation in writing."}</T></p>
        <div className="mt-6 flex gap-3">
          <a href="/services/cash-for-gold" className="rounded border px-5 py-3"><T>{"Cash for Gold"}</T></a>
          <a href="/blog/how-to-get-best-price-for-gold-in-delhi" className="rounded border px-5 py-3"><T>{"Read: Get Best Price"}</T></a>
        </div>
      </section>
    </main>
  );
}
