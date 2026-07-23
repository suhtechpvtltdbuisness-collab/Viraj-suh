import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Old Gold Exchange Delhi | Upgrade Your Jewelry",
  description:
    "Learn how old-gold exchange is calculated, what affects value, and how to request a transparent quote in Delhi.",
  path: "/services/old-gold-exchange",
});

export default function OldGoldExchangePage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900">Old Gold Exchange</h1>
        <p className="mt-4 text-gray-700">Exchange or upgrade old gold jewellery after reviewing purity, weight, rate source, deductions, making charges, and any applicable taxes.</p>
        <h2 className="mt-8 text-2xl font-semibold text-gray-900">Exchange or sell?</h2>
        <p className="mt-3 text-gray-700">Ask the team to show the calculation for both options where available. The final terms depend on the item and the current business policy.</p>
        <div className="mt-6 flex gap-3">
          <a href="/contact" className="rounded bg-yellow-600 px-5 py-3 text-white">Get a Quote</a>
          <a href="/services/cash-for-gold" className="rounded border px-5 py-3">Cash for Gold</a>
        </div>
      </section>
    </main>
  );
}

