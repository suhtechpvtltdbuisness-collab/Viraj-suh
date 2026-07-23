import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Cash for Gold in Lajpat Nagar: Complete Guide",
    description:
      "A practical guide to gold purity, weight, rate sources, documents, evaluation, payment, and choosing a buyer in Lajpat Nagar, Delhi.",
    path: "/blog/cash-for-gold-lajpat-nagar-delhi-guide",
    type: "article",
  }),
  keywords: [
    "cash for gold Lajpat Nagar",
    "sell gold Delhi",
    "gold purity testing",
    "gold buyer documents",
  ],
};

const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Cash for Gold in Lajpat Nagar: Complete Guide",
  description:
    "A practical guide to gold purity, weight, rate sources, documents, evaluation, payment, and choosing a buyer in Lajpat Nagar, Delhi.",
  image: [absoluteUrl("/images/gold-jewellery-evaluation.jpg")],
  datePublished: "2026-07-23",
  dateModified: "2026-07-23",
  author: { "@type": "Organization", name: "Viraj Jewellers" },
  publisher: { "@type": "Organization", name: "Viraj Jewellers" },
  mainEntityOfPage: absoluteUrl("/blog/cash-for-gold-lajpat-nagar-delhi-guide"),
};

export default function CashForGoldLajpatNagarGuide() {
  return (
    <main className="min-h-screen bg-white">
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Cash for Gold in Lajpat Nagar: Complete Guide
        </h1>
        <p className="mt-4 text-sm text-gray-500">
          Published and updated: <time dateTime="2026-07-23">23 July 2026</time>
        </p>
        <Image
          src="/images/gold-jewellery-evaluation.jpg"
          alt="Gold jewellery prepared for evaluation"
          width={1200}
          height={600}
          priority
          sizes="(max-width: 768px) 100vw, 768px"
          className="mt-6 h-auto rounded-lg object-cover"
        />

        <div className="prose prose-lg mt-8 max-w-none text-gray-700">
          <p>
            Selling gold is easier when you understand the information behind a
            quote. The final amount can depend on purity, net weight, the rate
            source, item condition, stones, deductions, documents, and payment
            terms. Use this guide to prepare questions before contacting a
            buyer in Lajpat Nagar.
          </p>

          <h2>1. Check the rate source and unit</h2>
          <p>
            Ask which rate is being used, when it was updated, whether it is
            quoted per gram or per troy ounce, and which purity it represents.
            A live rate display is an estimate and should include a timestamp
            and source; it is not automatically a final offer.
          </p>

          <h2>2. Understand purity and net weight</h2>
          <p>
            Karat or fineness indicates the proportion of precious metal. Ask
            how the item will be tested, whether you can observe the process,
            how stones or non-gold parts are handled, and whether the weight
            shown is gross or net.
          </p>

          <h2>3. Prepare documents and questions</h2>
          <ul>
            <li>Ask which identity and ownership documents are required.</li>
            <li>Bring purchase bills, certificates, or receipts if available.</li>
            <li>Request a written breakdown of purity, weight, rate, deductions, and final amount.</li>
            <li>Confirm payment method, timing, and the receipt you will receive.</li>
          </ul>

          <h2>4. Compare safely</h2>
          <p>
            Compare the final written amount and the calculation behind it, not
            only a headline rate. Avoid pressure to decide immediately, and do
            not share identity information through an unverified channel.
          </p>

          <h2>Next step</h2>
          <p>
            Read the <Link href="/services/cash-for-gold">cash-for-gold service page</Link>
            or <Link href="/contact">contact the team</Link> to confirm the
            current location, hours, documents, and available payment options.
          </p>
        </div>
      </article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
    </main>
  );
}
