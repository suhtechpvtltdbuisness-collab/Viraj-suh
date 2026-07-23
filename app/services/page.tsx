import Link from "next/link";
import { ArrowRight, Coins, Gem, RefreshCw, ShieldCheck, Truck } from "lucide-react";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Gold, Silver and Diamond Evaluation Services in Delhi",
  description:
    "Explore Viraj Jewellers services for gold, silver, diamond, exchange, pledged-gold release, and doorstep evaluation in Delhi.",
  path: "/services",
});

const serviceGroups = [
  {
    title: "Gold evaluation and sale",
    description:
      "Understand purity, weight, rate basis, documents, and payment options before deciding how to proceed.",
    links: [
      ["Cash for Gold", "/services/cash-for-gold"],
      ["Sell Gold in Lajpat Nagar", "/services/sell-gold-lajpat-nagar"],
      ["Gold Buyer in Delhi", "/services/gold-buyer-delhi"],
      ["Old Gold Exchange", "/services/old-gold-exchange"],
    ],
  },
  {
    title: "Other jewellery services",
    description:
      "Review the available information for silver, diamonds, pledged gold, and appointment-based support.",
    links: [
      ["Silver Evaluation", "/services/instant-cash-silver"],
      ["Diamond Buyers", "/services/diamond-buyers"],
      ["Release Pledged Gold", "/services/release-pledged-gold"],
      ["Doorstep Service", "/#doorstep-service"],
    ],
  },
];

const icons = [Coins, Gem, RefreshCw, ShieldCheck, Truck];

export default function ServicesHubPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <header className="max-w-3xl">
        <p className="mb-3 font-semibold uppercase tracking-[0.18em] text-amber-700">
          Services
        </p>
        <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
          Jewellery evaluation services in Delhi
        </h1>
        <p className="mt-5 text-lg leading-8 text-gray-700">
          Start with the service that matches your item or question. Each guide
          explains what to confirm about testing, rates, documents, and payment.
        </p>
      </header>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {serviceGroups.map((group, groupIndex) => {
          const Icon = icons[groupIndex] ?? Coins;
          return (
            <section key={group.title} className="rounded-2xl border border-amber-200 bg-white p-7 shadow-sm">
              <Icon className="h-10 w-10 text-amber-600" aria-hidden="true" />
              <h2 className="mt-5 text-2xl font-bold text-gray-900">{group.title}</h2>
              <p className="mt-3 leading-7 text-gray-700">{group.description}</p>
              <ul className="mt-6 space-y-3">
                {group.links.map(([label, href]) => (
                  <li key={href}>
                    <Link className="inline-flex items-center gap-2 font-medium text-amber-800 hover:text-amber-600" href={href}>
                      {label}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <section className="mt-12 rounded-2xl bg-amber-50 p-7" aria-labelledby="service-next-step">
        <h2 id="service-next-step" className="text-2xl font-bold text-gray-900">Need help choosing a service?</h2>
        <p className="mt-3 max-w-3xl leading-7 text-gray-700">
          Contact the team with the item type and your preferred location. Ask
          for the current hours, required identification, and whether an
          appointment is needed.
        </p>
        <Link href="/contact" className="mt-6 inline-flex rounded-lg bg-amber-600 px-5 py-3 font-semibold text-white hover:bg-amber-700">
          Contact and directions
        </Link>
      </section>
    </main>
  );
}
