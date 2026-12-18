import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getContent, jsonLdString } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Gold Evaluation FAQ | Lajpat Nagar Delhi",
  description:
    "Answers about gold evaluation, purity testing, documents, payment, and visiting Viraj Jewellers in Lajpat Nagar, Delhi.",
  path: "/faq",
});

export default async function FAQPage() {
  const { items: FAQ } = await getContent("faq");
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900">Frequently Asked Questions</h1>
        <ul className="mt-6 space-y-4">
          {FAQ.map((f) => (
            <li key={f.q}>
              <p className="font-semibold text-gray-900">{f.q}</p>
              <p className="text-gray-700">{f.a}</p>
            </li>
          ))}
        </ul>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(faqLd) }}
        />
      </section>
    </main>
  );
}
