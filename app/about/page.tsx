import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Viraj Jewellers | Gold Evaluation in Lajpat Nagar",
  description:
    "Learn about Viraj Jewellers, the evaluation process, team, and customer-first approach in Lajpat Nagar, Delhi.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900">
          About Viraj Jewellers — Cash for Gold Lajpat Nagar
        </h1>
        <p className="mt-4 text-gray-700">
          Viraj Jewellers provides information about gold evaluation in Lajpat
          Nagar and the steps customers can take before contacting the team.
          Confirm current testing, rates, payment options, and documentation
          with the business before visiting.
        </p>
        <ul className="mt-6 list-disc space-y-2 pl-6 text-gray-700">
          <li>Understand how purity and weight affect an evaluation</li>
          <li>Ask for the current rate source and written calculation</li>
          <li>Bring the documents requested by the team</li>
          <li>Review payment and transaction terms before deciding</li>
        </ul>
        <div className="mt-8">
          <a
            href="/contact"
            className="rounded bg-yellow-600 px-5 py-3 font-medium text-white hover:bg-yellow-700"
          >
            Visit Our Office in Lajpat Nagar
          </a>
        </div>
      </section>
    </main>
  );
}

