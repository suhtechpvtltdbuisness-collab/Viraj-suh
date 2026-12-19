import T from "@/components/T";
import { getT } from "@/lib/text";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return pageMetadata({
  title: tx("Cash for Gold in South Delhi | Lajpat Nagar, GK, CR Park"),
  description:
    tx("See how Viraj Jewellers serves South Delhi, including the verified store location, service boundaries, and appointment options."),
  path: "/locations/south-delhi",
});
}

export default function SouthDelhiLocationPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900"><T>{"Cash for Gold — South Delhi"}</T></h1>
        <p className="mt-4 text-gray-700"><T>{"We serve areas around Lajpat Nagar, Greater Kailash, CR Park, Nehru Place, Defence Colony, and Kalkaji. Confirm current coverage and payment options with the team before visiting."}</T></p>
        <h2 className="mt-8 text-2xl font-semibold text-gray-900"><T>{"Store or doorstep service"}</T></h2>
        <p className="mt-3 text-gray-700"><T>{"Ask whether your area is covered by the store or doorstep service and what appointment, identity, and safety steps apply."}</T></p>
        <div className="mt-6 flex gap-3">
          <a href="/services/gold-buyer-delhi" className="rounded border px-5 py-3"><T>{"Gold Buyer in Delhi"}</T></a>
          <a href="/contact" className="rounded bg-yellow-600 px-5 py-3 text-white"><T>{"Call Now"}</T></a>
        </div>
      </section>
    </main>
  );
}

