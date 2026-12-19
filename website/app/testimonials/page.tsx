import T from "@/components/T";
import { getT } from "@/lib/text";
import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return pageMetadata({
  title: tx("What to Check Before Selling Gold | Viraj Jewellers"),
  description:
    tx("Use this customer-focused checklist to review testing, rate explanations, documents, payment, and privacy before a gold evaluation."),
  path: "/testimonials",
});
}

export default async function TestimonialsPage() {
  const { items: checks } = await getContent("testimonials");
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900"><T>{"What to look for in a gold-buying experience"}</T></h1>
        <p className="mt-4 text-lg leading-8 text-gray-700"><T>{"Published customer reviews should be verified and current. Until the business supplies approved review evidence, use this checklist to evaluate the process and compare providers fairly."}</T></p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {checks.map(({ title, text }) => (
            <div key={title} className="rounded-lg border border-amber-200 bg-amber-50 p-6">
              <h2 className="text-xl font-semibold text-gray-900"><T>{title}</T></h2>
              <p className="mt-3 leading-7 text-gray-700"><T>{text}</T></p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/contact" className="rounded bg-yellow-600 px-5 py-3 font-medium text-white hover:bg-yellow-700"><T>{"Contact and directions"}</T></Link>
          <Link href="/faq" className="rounded border border-yellow-600 px-5 py-3 font-medium text-yellow-800 hover:bg-yellow-50"><T>{"Read FAQs"}</T></Link>
        </div>
      </section>
    </main>
  );
}
