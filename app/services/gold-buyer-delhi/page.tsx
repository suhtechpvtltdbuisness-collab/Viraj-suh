import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Gold Buyer in Delhi | Evaluation and Payment Questions",
  description:
    "Understand the gold-buying process across the verified Delhi service area, including testing, documents, pricing, and payment.",
  path: "/services/gold-buyer-delhi",
});

export default function GoldBuyerDelhiPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900">Gold Buyer in Delhi</h1>
        <p className="mt-4 text-gray-700">
          We buy gold across <strong>South Delhi</strong> including Lajpat Nagar, CR
          Park, Nehru Place and Defence Colony. Confirm current coverage, rates,
          documents, and payment options with the team.
        </p>
        <h2 className="mt-8 text-2xl font-semibold text-gray-900">What affects a gold evaluation?</h2>
        <p className="mt-3 text-gray-700">Purity, net weight, the current rate source, item condition, stones, deductions, and documentation can affect the final amount. Ask for each part of the calculation in writing.</p>
        <div className="mt-6 flex gap-3">
          <a href="/services/cash-for-gold" className="rounded border px-5 py-3">Cash for Gold</a>
          <a href="/blog/how-to-get-best-price-for-gold-in-delhi" className="rounded border px-5 py-3">Read: Get Best Price</a>
        </div>
      </section>
    </main>
  );
}
