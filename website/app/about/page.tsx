import T from "@/components/T";
import { getT } from "@/lib/text";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return pageMetadata({
  title: tx("About Viraj Jewellers | Gold Evaluation in Lajpat Nagar"),
  description:
    tx("Learn about Viraj Jewellers, the evaluation process, team, and customer-first approach in Lajpat Nagar, Delhi."),
  path: "/about",
});
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900"><T>{"About Viraj Jewellers — Cash for Gold Lajpat Nagar"}</T></h1>
        <p className="mt-4 text-gray-700"><T>{"Viraj Jewellers provides information about gold evaluation in Lajpat Nagar and the steps customers can take before contacting the team. Confirm current testing, rates, payment options, and documentation with the business before visiting."}</T></p>
        <ul className="mt-6 list-disc space-y-2 pl-6 text-gray-700">
          <li><T>{"Understand how purity and weight affect an evaluation"}</T></li>
          <li><T>{"Ask for the current rate source and written calculation"}</T></li>
          <li><T>{"Bring the documents requested by the team"}</T></li>
          <li><T>{"Review payment and transaction terms before deciding"}</T></li>
        </ul>
        <div className="mt-8">
          <a
            href="/contact"
            className="rounded bg-yellow-600 px-5 py-3 font-medium text-white hover:bg-yellow-700"
          ><T>{"Visit Our Office in Lajpat Nagar"}</T></a>
        </div>
      </section>
    </main>
  );
}

