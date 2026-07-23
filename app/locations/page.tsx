import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Viraj Jewellers Locations in Delhi",
  description:
    "Find Viraj Jewellers location information for Lajpat Nagar and South Delhi, with address, directions, and service-area details.",
  path: "/locations",
});

const locations = [
  {
    name: "Lajpat Nagar",
    href: "/locations/lajpat-nagar",
    description: "Service information, directions, and evaluation guidance for Lajpat Nagar, New Delhi.",
  },
  {
    name: "South Delhi",
    href: "/locations/south-delhi",
    description: "Coverage information for customers looking for jewellery evaluation in South Delhi.",
  },
  {
    name: "Noida",
    href: "/locations/noida",
    description: "A service-area page currently kept out of search indexing while the location details are confirmed.",
  },
];

export default function LocationsHubPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <header className="max-w-3xl">
        <p className="mb-3 font-semibold uppercase tracking-[0.18em] text-amber-700">Locations</p>
        <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">Viraj Jewellers service locations</h1>
        <p className="mt-5 text-lg leading-8 text-gray-700">
          Choose a location page to review the published address, directions,
          service coverage, and contact details before visiting.
        </p>
      </header>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {locations.map((location) => (
          <Link key={location.href} href={location.href} className="group rounded-2xl border border-amber-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <MapPin className="h-9 w-9 text-amber-600" aria-hidden="true" />
            <h2 className="mt-5 text-2xl font-bold text-gray-900 group-hover:text-amber-700">{location.name}</h2>
            <p className="mt-3 leading-7 text-gray-700">{location.description}</p>
            <span className="mt-5 inline-flex items-center gap-2 font-semibold text-amber-800">
              View location <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>

      <section className="mt-12 rounded-2xl bg-gray-50 p-7" aria-labelledby="location-contact">
        <h2 id="location-contact" className="text-2xl font-bold text-gray-900">Confirm before travelling</h2>
        <p className="mt-3 leading-7 text-gray-700">
          Address, opening hours, documents, and appointment requirements can
          change. Confirm the current details with the team on the contact page.
        </p>
        <Link href="/contact" className="mt-6 inline-flex rounded-lg bg-amber-600 px-5 py-3 font-semibold text-white hover:bg-amber-700">
          Contact and directions
        </Link>
      </section>
    </main>
  );
}
