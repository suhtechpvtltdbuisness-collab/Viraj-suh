import T from "@/components/T";
import { getT } from "@/lib/text";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return pageMetadata({
  title: tx("Old Gold Exchange Delhi | Upgrade Your Jewelry"),
  description:
    tx("Learn how old-gold exchange is calculated, what affects value, and how to request a transparent quote in Delhi."),
  path: "/services/old-gold-exchange",
});
}

export default function OldGoldExchangePage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900"><T>{"Old Gold Exchange"}</T></h1>
        <p className="mt-4 text-gray-700"><T>{"Exchange or upgrade old gold jewellery after reviewing purity, weight, rate source, deductions, making charges, and any applicable taxes."}</T></p>
        <h2 className="mt-8 text-2xl font-semibold text-gray-900"><T>{"Exchange or sell?"}</T></h2>
        <p className="mt-3 text-gray-700"><T>{"Ask the team to show the calculation for both options where available. The final terms depend on the item and the current business policy."}</T></p>
        <div className="mt-6 flex gap-3">
          <a href="/contact" className="rounded bg-yellow-600 px-5 py-3 text-white"><T>{"Get a Quote"}</T></a>
          <a href="/services/cash-for-gold" className="rounded border px-5 py-3"><T>{"Cash for Gold"}</T></a>
        </div>
      </section>
    </main>
  );
}

