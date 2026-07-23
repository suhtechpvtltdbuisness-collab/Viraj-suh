import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms and Conditions | Viraj Jewellers",
  description: "Terms for using Viraj Jewellers website tools and contact services.",
  path: "/terms-and-conditions",
  noIndex: true,
});

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white">
      <article className="mx-auto max-w-3xl px-4 py-12 text-gray-700 sm:px-6">
        <h1 className="text-3xl font-bold text-gray-900">Terms and Conditions</h1>
        <p className="mt-4">This page is a publication placeholder and requires owner/legal review before production use.</p>
        <h2 className="mt-8 text-2xl font-semibold text-gray-900">Estimates and enquiries</h2>
        <p className="mt-3">Website calculators and rate displays are estimates and are not a final offer. A final evaluation depends on in-person testing, weight, purity, applicable deductions, documentation, and current business policy.</p>
      </article>
    </main>
  );
}
