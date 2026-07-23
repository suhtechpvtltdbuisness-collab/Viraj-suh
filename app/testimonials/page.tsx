import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "What to Check Before Selling Gold | Viraj Jewellers",
  description:
    "Use this customer-focused checklist to review testing, rate explanations, documents, payment, and privacy before a gold evaluation.",
  path: "/testimonials",
});

const checks = [
  ["Testing in your presence", "Ask whether you can observe the purity and weight checks and how the result is recorded."],
  ["A complete calculation", "Confirm the rate source, purity, net weight, deductions, and final amount before approving the transaction."],
  ["Clear documentation", "Request a receipt or agreement that identifies the items, payment method, and next steps."],
  ["Time to decide", "You should be able to ask questions and compare the information without pressure to accept immediately."],
];

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900">What to look for in a gold-buying experience</h1>
        <p className="mt-4 text-lg leading-8 text-gray-700">
          Published customer reviews should be verified and current. Until the
          business supplies approved review evidence, use this checklist to
          evaluate the process and compare providers fairly.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {checks.map(([title, text]) => (
            <div key={title} className="rounded-lg border border-amber-200 bg-amber-50 p-6">
              <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
              <p className="mt-3 leading-7 text-gray-700">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/contact" className="rounded bg-yellow-600 px-5 py-3 font-medium text-white hover:bg-yellow-700">Contact and directions</Link>
          <Link href="/faq" className="rounded border border-yellow-600 px-5 py-3 font-medium text-yellow-800 hover:bg-yellow-50">Read FAQs</Link>
        </div>
      </section>
    </main>
  );
}
