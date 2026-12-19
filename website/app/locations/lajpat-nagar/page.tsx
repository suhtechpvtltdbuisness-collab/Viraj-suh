import T from "@/components/T";
import { getT } from "@/lib/text";
import type { Metadata } from "next";
import { MapPin, Star, Clock, Phone } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import LocalBusinessJsonLd from "@/components/seo/LocalBusinessJsonLd";
import { getBusiness } from "@/lib/business";

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return pageMetadata({
  title: tx("Cash for Gold in Lajpat Nagar, Delhi | Visit Viraj Jewellers"),
  description:
    tx("Visit the verified Lajpat Nagar location for gold evaluation. See areas served, hours, directions, testing, and contact details."),
  path: "/locations/lajpat-nagar",
});
}

export default async function LajpatNagarLocationPage() {
  const tx = await getT();
  const business = await getBusiness();
  const areasCovered = [
    "Lajpat Nagar Central Market",
    "Lajpat Nagar I, II, III, and IV",
    "Nehru Place",
    "CR Park",
    "Greater Kailash I & II",
    "Defence Colony",
    "Kalkaji",
    "Govindpuri",
    "Amar Colony",
    "Jangpura"
  ];

  const highlights = [
    "Ask for the current rate source",
    "Review payment timing and methods",
    "Ask how purity and weight are recorded",
    "Confirm required documents before visiting",
    "Keep the final evaluation documentation"
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-4xl font-bold text-gray-900"><T>{"Cash for Gold in Lajpat Nagar Delhi"}</T></h1>
        <p className="mt-4 text-xl text-gray-700"><T>{"Gold evaluation in Lajpat Nagar with clear information about testing, rate source, documentation, and payment options."}</T></p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="/contact" className="rounded bg-yellow-600 px-5 py-3 text-white font-medium hover:bg-yellow-700"><T>{"Get Instant Cash Quote"}</T></a>
          <a href={business.telHref} className="rounded border border-yellow-600 px-5 py-3 font-medium hover:bg-yellow-50"><T>{"Call: "}</T><T>{business.phoneDisplay}</T></a>
          <a href="/services/cash-for-gold" className="rounded border px-5 py-3 hover:bg-gray-50"><T>{"Cash for Gold Services"}</T></a>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="bg-gray-50 py-12">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8"><T>{"Why Choose Our Lajpat Nagar Delhi Location"}</T></h2>
          <div className="grid md:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <div key={index} className="flex items-start gap-3 bg-white p-5 rounded-lg shadow-sm">
                <Star className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                <p className="text-gray-700"><T>{highlight}</T></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas We Serve */}
      <section className="py-12">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8"><T>{"Areas We Serve in South Delhi"}</T></h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {areasCovered.map((area, index) => (
              <div key={index} className="bg-yellow-50 p-4 rounded-lg border border-yellow-100 text-center">
                <p className="font-medium text-gray-800"><T>{area}</T></p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-gray-700"><T>{"We provide "}</T><strong><T>{"cash for gold services across Lajpat Nagar Delhi"}</T></strong><T>{" and surrounding areas. Our central location makes us easily accessible from all parts of South Delhi."}</T></p>
        </div>
      </section>

      {/* Location Information */}
      <section className="bg-gray-50 py-12">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8"><T>{"Visit Our Lajpat Nagar Delhi Store"}</T></h2>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold"><T>{"Our Location"}</T></h3>
                    <p className="text-gray-700"><T>{business.address}</T></p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold"><T>{"Business Hours"}</T></h3>
                    <p className="text-gray-700"><T>{business.hours}</T></p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold"><T>{"Contact Us"}</T></h3>
                    <p className="text-gray-700"><T>{"Phone: "}</T><T>{business.phoneDisplay}</T><br /><T>{"Email: "}</T><T>{business.email}</T></p>
                  </div>
                </div>
              </div>
              <div className="flex-1 h-64 md:h-auto">
                <iframe
                  src={business.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  className="rounded border border-gray-200"
                  loading="lazy"
                  style={{ border: 0 }}
                  title={tx("Map showing Viraj Jewellers in Lajpat Nagar Delhi")}
                />
              </div>
            </div>
          </div>
          <div className="mt-8 text-center">
            <a href="/contact" className="inline-block rounded bg-yellow-600 px-8 py-4 text-lg font-medium text-white hover:bg-yellow-700"><T>{"Get Cash for Gold Today in Lajpat Nagar Delhi"}</T></a>
          </div>
        </div>
      </section>
      <LocalBusinessJsonLd path="/locations/lajpat-nagar" />
    </main>
  );
}
