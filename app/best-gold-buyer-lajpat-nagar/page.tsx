import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "How to Choose a Gold Buyer in Lajpat Nagar",
  description:
    "Compare the factors that matter when choosing a gold buyer: testing, rate explanation, documents, payment, reviews, and location.",
  path: "/best-gold-buyer-lajpat-nagar",
});

export default function BestGoldBuyerPage() {
  const pros = [
    "Ask whether purity testing can be observed",
    "Confirm the available payment methods and timing",
    "Ask which market rate and deductions are used",
    "Review how personal information is handled",
    "Request a clear calculation before you decide",
  ];

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Who is the best gold buyer in Lajpat Nagar?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Compare the buyer's testing method, rate basis, documents, payment terms, and written calculation before choosing.",
        },
      },
      {
        "@type": "Question",
        name: "How do you ensure best price?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ask how the item is tested, what rate source is used, whether deductions apply, and whether you receive written transaction details.",
        },
      },
    ],
  };


  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900">How to Choose a Gold Buyer in Lajpat Nagar</h1>
        <p className="mt-4 text-gray-700">
          Looking for a gold buyer in Lajpat Nagar? Compare testing, rate
          explanation, documents, payment methods, privacy, and reviews before
          deciding. Contact Viraj Jewellers to confirm the current process.
        </p>

        <ul className="mt-6 list-disc space-y-2 pl-6 text-gray-700">
          {pros.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>

        <div className="mt-8 flex gap-3">
          <Link className="rounded bg-yellow-600 px-5 py-3 text-white" href="/contact">Call Now</Link>
          <Link className="rounded border px-5 py-3" href="/services/cash-for-gold">Cash for Gold</Link>
          <Link className="rounded border px-5 py-3" href="/blog/how-to-get-best-price-for-gold-in-delhi">Get Best Price Tips</Link>
        </div>

        {/* On-page FAQ content */}
        <div className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-900">FAQs</h2>
          <div className="mt-4 space-y-4">
            <div>
              <p className="font-medium text-gray-900">Who is the best gold buyer in Lajpat Nagar?</p>
              <p className="text-gray-700">Compare testing, rate basis, deductions, payment timing, and written documentation before you proceed.</p>
            </div>
            <div>
              <p className="font-medium text-gray-900">How do you ensure best price?</p>
              <p className="text-gray-700">Ask for the rate source, item calculation, deductions, and transaction documentation.</p>
            </div>
          </div>
        </div>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      </section>
    </main>
  );
}
