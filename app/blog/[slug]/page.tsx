import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

type Post = {
  title: string;
  description: string;
  focus: string;
  points: string[];
};

const posts: Record<string, Post> = {
  "how-to-get-best-price-for-gold-in-delhi": {
    title: "How to Compare Gold-Buying Quotes in Delhi",
    description: "A practical checklist for comparing purity, weight, rate basis, deductions, documents, and payment terms when selling gold in Delhi.",
    focus: "Compare the calculation, not only the headline rate.",
    points: ["Ask for the purity and weight recorded for each item.", "Confirm the rate source, calculation date, and any deductions.", "Keep the written quote or receipt and compare like-for-like offers."],
  },
  "why-choose-lajpat-nagar-for-gold-selling": {
    title: "Questions to Ask When Selling Gold in Lajpat Nagar",
    description: "Use this local checklist to prepare for a gold evaluation in Lajpat Nagar and compare the information different buyers provide.",
    focus: "A convenient location should still provide a clear, reviewable process.",
    points: ["Confirm the exact address and opening hours before visiting.", "Ask whether testing takes place in your presence and how results are recorded.", "Check the documents, payment method, and cancellation terms before agreeing."],
  },
  "gold-rate-per-gram-delhi-guide": {
    title: "Gold Rate per Gram in Delhi: What the Number Means",
    description: "Learn why a displayed gold rate per gram is only a starting point and what purity, weight, deductions, and item type can change the final calculation.",
    focus: "Displayed market rates are reference figures, not guaranteed transaction values.",
    points: ["Check whether the rate is for 24K, 22K, or another purity.", "Separate gross metal value from making charges, stones, and other deductions.", "Record the timestamp and source of any rate used in a quote."],
  },
  "cash-for-gold-near-me-tips": {
    title: "Cash for Gold Near Me: A Safer Comparison Checklist",
    description: "How to compare nearby gold buyers by testing, documentation, rate explanation, privacy, and payment terms before you sell.",
    focus: "Proximity is useful, but transparency and documentation matter more.",
    points: ["Verify that the location and phone number match the business information.", "Ask to see the item weighed and understand the purity method.", "Avoid pressure to decide before you have reviewed the calculation."],
  },
  "how-to-sell-old-gold-in-delhi": {
    title: "How to Prepare Old Gold for Evaluation in Delhi",
    description: "Prepare old or inherited gold jewellery by organising items, documents, and questions about purity, weight, condition, and payment.",
    focus: "Preparation helps you understand the offer and preserve your records.",
    points: ["Separate items and note any stones, clasps, or non-gold parts.", "Bring identification and any available purchase or ownership records.", "Ask how damage, repairs, solder, stones, and purity affect the calculation."],
  },
  "instant-cash-for-silver-delhi": {
    title: "Selling Silver in Delhi: What to Confirm",
    description: "A guide to preparing silver jewellery, coins, utensils, or other items for a clear evaluation and documented payment.",
    focus: "Silver items vary by purity, form, weight, and non-silver components.",
    points: ["Ask how silver purity will be tested and recorded.", "Confirm the unit rate, net weight, and deductions used.", "Request a written receipt describing the items and agreed payment."],
  },
  "diamond-buyers-delhi-checklist": {
    title: "Diamond Buyers in Delhi: Questions Before Selling",
    description: "Use a 4Cs, documentation, condition, and payment checklist when comparing diamond buyers in Delhi.",
    focus: "A diamond valuation needs more context than weight alone.",
    points: ["Gather grading reports, invoices, and details of the setting where available.", "Ask how cut, colour, clarity, carat, condition, and market demand are assessed.", "Confirm whether the valuation and final payment are documented."],
  },
  "release-pledged-gold-process": {
    title: "Releasing Pledged Gold: Documents and Questions",
    description: "A general guide to organising loan records, confirming dues, and checking the release process for pledged gold.",
    focus: "The lender's agreement and current account statement control the release steps.",
    points: ["Locate the pledge receipt, account details, and identification documents.", "Ask for the current outstanding amount and accepted payment methods.", "Check the returned items against the release record before leaving."],
  },
  "avoid-common-mistakes-when-selling-gold": {
    title: "Common Mistakes to Avoid When Selling Gold",
    description: "Avoid rushed decisions by checking the weighing, purity method, rate basis, deductions, documents, and payment details.",
    focus: "A written calculation gives you time to spot misunderstandings.",
    points: ["Do not compare quotes with different purity or weight assumptions.", "Do not accept unexplained deductions or a verbal-only offer.", "Do not hand over an item without a receipt and clear next steps."],
  },
  "how-to-choose-gold-buyer-in-delhi": {
    title: "How to Choose a Gold Buyer in Delhi",
    description: "Compare a Delhi gold buyer's location, testing, rate explanation, documentation, privacy, reviews, and payment terms.",
    focus: "The best choice is the one whose process you can understand and verify.",
    points: ["Check current contact and location information before travelling.", "Ask to observe testing and review the full calculation.", "Compare documented offers and choose only after you understand the terms."],
  },
};

export function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = posts[params.slug];
  if (!post) return { title: "Gold-selling guide" };
  return pageMetadata({
    title: `${post.title} | Viraj Jewellers`,
    description: post.description,
    path: `/blog/${params.slug}`,
    type: "article",
  });
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = posts[params.slug];
  if (!post) notFound();

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    url: absoluteUrl(`/blog/${params.slug}`),
    image: absoluteUrl("/images/gold-jewellery-evaluation.jpg"),
    author: { "@type": "Organization", name: "Viraj Jewellers" },
    publisher: { "@type": "Organization", name: "Viraj Jewellers" },
    dateModified: "2026-07-23",
    inLanguage: "en-IN",
  };

  return (
    <main className="min-h-screen bg-white">
      <article className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
        <p className="font-semibold uppercase tracking-[0.18em] text-amber-700">Gold-selling guide</p>
        <h1 className="mt-3 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">{post.title}</h1>
        <p className="mt-5 text-xl leading-8 text-gray-700">{post.description}</p>

        <section className="mt-10 rounded-2xl bg-amber-50 p-6" aria-labelledby="guide-focus">
          <h2 id="guide-focus" className="text-2xl font-bold text-gray-900">Key point</h2>
          <p className="mt-3 text-lg leading-8 text-gray-700">{post.focus}</p>
        </section>

        <section className="mt-10" aria-labelledby="guide-checklist">
          <h2 id="guide-checklist" className="text-2xl font-bold text-gray-900">What to check</h2>
          <ul className="mt-5 list-disc space-y-4 pl-6 text-lg leading-8 text-gray-700">
            {post.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="guide-next-step">
          <h2 id="guide-next-step" className="text-2xl font-bold text-gray-900">Next step</h2>
          <p className="mt-3 text-lg leading-8 text-gray-700">
            Review the relevant service page, then contact the team to confirm
            the current address, hours, required documents, and payment options.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="rounded-lg bg-amber-600 px-5 py-3 font-semibold text-white hover:bg-amber-700" href="/contact">Contact and directions</Link>
            <Link className="rounded-lg border border-amber-600 px-5 py-3 font-semibold text-amber-800 hover:bg-amber-50" href="/services">Browse services</Link>
            <Link className="rounded-lg border px-5 py-3 font-semibold text-gray-800 hover:bg-gray-50" href="/faq">Read FAQs</Link>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      </article>
    </main>
  );
}
