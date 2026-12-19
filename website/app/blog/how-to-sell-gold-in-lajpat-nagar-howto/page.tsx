import { getT } from "@/lib/text";
import T from "@/components/T";
import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return {
  ...pageMetadata({
    title: tx("How to Sell Gold in Lajpat Nagar: Step-by-Step"),
  description:
      tx("Follow a clear checklist for documents, testing, quote review, and payment when selling gold in Lajpat Nagar."),
    path: "/blog/how-to-sell-gold-in-lajpat-nagar-howto",
    type: "article",
  }),
};
}

export default async function HowToSellGoldLajpatNagar() {
  const tx = await getT();
  const howtoLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Sell Gold in Lajpat Nagar",
    description:
      "A practical, step-by-step guide to prepare for a gold evaluation in Lajpat Nagar.",
    mainEntityOfPage: absoluteUrl("/blog/how-to-sell-gold-in-lajpat-nagar-howto"),
    step: [
      {
        "@type": "HowToStep",
        name: "Gather Documents",
        text: "Carry ID proof for KYC, any purchase bill if available.",
      },
      {
        "@type": "HowToStep",
        name: "Confirm the location",
        text: "Use the contact page to confirm the current address, hours, and appointment requirements.",
      },
      {
        "@type": "HowToStep",
        name: "Ask about testing",
        text: "Ask which purity and weight checks are used and whether they can be observed.",
      },
      {
        "@type": "HowToStep",
        name: "Review the quote",
        text: "Review the rate source, purity, weight, deductions, and written calculation.",
      },
      {
        "@type": "HowToStep",
        name: "Confirm payment",
        text: "Confirm the available payment method, timing, and transaction documentation before proceeding.",
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white">
      <article className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900"><T>{"How to Sell Gold in Lajpat Nagar (Step-by-Step)"}</T></h1>
        <p className="mt-4 text-gray-700"><T>{"Follow these steps to prepare for a gold evaluation in Lajpat Nagar. Compare the written calculation and confirm the current terms before deciding."}</T></p>
        <ol className="mt-6 list-decimal space-y-2 pl-6 text-gray-700">
          <li><T>{"Carry ID proof for KYC; purchase bill if available."}</T></li>
          <li><T>{"Confirm the current address, hours, and appointment requirements."}</T></li>
          <li><T>{"Ask how purity and weight will be tested and recorded."}</T></li>
          <li><T>{"Review the detailed evaluation and final quote."}</T></li>
          <li><T>{"Confirm the payment method and written transaction record."}</T></li>
        </ol>
        <div className="mt-8 flex gap-3">
          <Link className="rounded bg-yellow-600 px-5 py-3 text-white" href="/contact"><T>{"Contact and directions"}</T></Link>
          <Link className="rounded border px-5 py-3" href="/services/cash-for-gold"><T>{"Cash for Gold"}</T></Link>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howtoLd, (_, v) => tx(v)) }} />
      </article>
    </main>
  );
}
