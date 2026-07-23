import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy | Viraj Jewellers",
  description: "Privacy information for visitors and people contacting Viraj Jewellers.",
  path: "/privacy-policy",
  noIndex: true,
});

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white">
      <article className="mx-auto max-w-3xl px-4 py-12 text-gray-700 sm:px-6">
        <h1 className="text-3xl font-bold text-gray-900">Privacy Policy</h1>
        <p className="mt-4">This page is a publication placeholder and requires owner/legal review before production use.</p>
        <h2 className="mt-8 text-2xl font-semibold text-gray-900">Information we may receive</h2>
        <p className="mt-3">Contact, phone, email, appointment, and service information may be collected when you submit a request. Do not submit identity documents through an unsecured form unless the team specifically asks you to use an approved channel.</p>
        <h2 className="mt-8 text-2xl font-semibold text-gray-900">Use and retention</h2>
        <p className="mt-3">Information should be used to respond to the request, comply with applicable obligations, and improve service. The business must publish its final retention, deletion, access, and complaint process before launch.</p>
      </article>
    </main>
  );
}
