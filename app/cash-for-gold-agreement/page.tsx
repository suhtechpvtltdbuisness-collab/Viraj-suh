import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Cash for Gold Agreement | Viraj Jewellers",
  description: "Information about the cash-for-gold transaction agreement.",
  path: "/cash-for-gold-agreement",
  noIndex: true,
});

export default function CashForGoldAgreementPage() {
  return (
    <main className="min-h-screen bg-white">
      <article className="mx-auto max-w-3xl px-4 py-12 text-gray-700 sm:px-6">
        <h1 className="text-3xl font-bold text-gray-900">Cash for Gold Agreement</h1>
        <p className="mt-4">The final transaction agreement, documentation requirements, and payment terms must be provided and approved by the business before this page is published as a binding document.</p>
      </article>
    </main>
  );
}
