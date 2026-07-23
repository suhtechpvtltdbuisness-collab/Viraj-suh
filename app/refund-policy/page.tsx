import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Refund Policy | Viraj Jewellers",
  description: "Information about refunds and cancellations for Viraj Jewellers services.",
  path: "/refund-policy",
  noIndex: true,
});

export default function RefundPolicyPage() {
  return (
    <main className="min-h-screen bg-white">
      <article className="mx-auto max-w-3xl px-4 py-12 text-gray-700 sm:px-6">
        <h1 className="text-3xl font-bold text-gray-900">Refund Policy</h1>
        <p className="mt-4">This service-specific policy requires owner/legal review. The website does not currently process online payments or purchases.</p>
      </article>
    </main>
  );
}
