import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Sell Gold in Lajpat Nagar | Trusted Gold Buyers",
  description:
    "Sell old or unwanted gold in Lajpat Nagar with a clear purity-testing, weighing, quote, and payment process.",
  path: "/services/sell-gold-lajpat-nagar",
});

export default function SellGoldLajpatNagarPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900">Sell Gold in Lajpat Nagar</h1>
        <p className="mt-4 text-gray-700">
          Looking to sell old gold in Delhi? Visit or contact the Lajpat Nagar
          team to confirm the current evaluation process, required documents,
          payment options, and appointment details.
        </p>
        <h2 className="mt-8 text-2xl font-semibold text-gray-900">Before you visit</h2>
        <p className="mt-3 text-gray-700">Bring the item and the documents requested by the team. Ask how purity, net weight, rate source, stones, and deductions will be recorded in the quote.</p>
        <div className="mt-6 flex gap-3">
          <a href="/services/cash-for-gold" className="rounded border px-5 py-3">Cash for Gold</a>
          <a href="/contact" className="rounded bg-yellow-600 px-5 py-3 text-white">Get Instant Cash</a>
        </div>
      </section>
    </main>
  );
}

