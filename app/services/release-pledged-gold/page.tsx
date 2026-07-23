import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Release Pledged Gold in Delhi | Process Guidance",
  description:
    "Get general guidance on settling a gold loan and releasing pledged gold, with clear limits and expert-contact options.",
  path: "/services/release-pledged-gold",
});

export default function ReleasePledgedGoldPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900">Release Pledged Gold</h1>
        <p className="mt-4 text-gray-700">
          We can explain general settlement steps and documentation questions.
          Contact the lender and obtain professional advice before making a
          financial decision; this page is not a loan approval or legal offer.
        </p>
        <h2 className="mt-8 text-2xl font-semibold text-gray-900">Documents to ask about</h2>
        <p className="mt-3 text-gray-700">Ask the lender about the current outstanding statement, pledge receipt, closure process, NOC, identity documents, and payment instructions.</p>
        <div className="mt-6 flex gap-3">
          <a href="/contact" className="rounded bg-yellow-600 px-5 py-3 text-white">Talk to an Expert</a>
          <a href="/services/cash-for-gold" className="rounded border px-5 py-3">Cash for Gold</a>
        </div>
      </section>
    </main>
  );
}
