import T from "@/components/T";
import { getT } from "@/lib/text";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return pageMetadata({
  title: tx("Release Pledged Gold in Delhi | Process Guidance"),
  description:
    tx("Get general guidance on settling a gold loan and releasing pledged gold, with clear limits and expert-contact options."),
  path: "/services/release-pledged-gold",
});
}

export default function ReleasePledgedGoldPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900"><T>{"Release Pledged Gold"}</T></h1>
        <p className="mt-4 text-gray-700"><T>{"We can explain general settlement steps and documentation questions. Contact the lender and obtain professional advice before making a financial decision; this page is not a loan approval or legal offer."}</T></p>
        <h2 className="mt-8 text-2xl font-semibold text-gray-900"><T>{"Documents to ask about"}</T></h2>
        <p className="mt-3 text-gray-700"><T>{"Ask the lender about the current outstanding statement, pledge receipt, closure process, NOC, identity documents, and payment instructions."}</T></p>
        <div className="mt-6 flex gap-3">
          <a href="/contact" className="rounded bg-yellow-600 px-5 py-3 text-white"><T>{"Talk to an Expert"}</T></a>
          <a href="/services/cash-for-gold" className="rounded border px-5 py-3"><T>{"Cash for Gold"}</T></a>
        </div>
      </section>
    </main>
  );
}
