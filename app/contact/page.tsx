import type { Metadata } from "next";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import LocalBusinessJsonLd from "@/components/seo/LocalBusinessJsonLd";
import { getBusiness } from "@/lib/business";

export const metadata: Metadata = pageMetadata({
  title: "Contact Viraj Jewellers | Gold Evaluation in Lajpat Nagar",
  description:
    "Find the verified Viraj Jewellers contact details, hours, directions, and next steps for gold evaluation in Lajpat Nagar, Delhi.",
  path: "/contact",
});

export default async function ContactPage() {
  const business = await getBusiness();
  const contactLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Viraj Jewellers",
    url: absoluteUrl("/contact"),
    mainEntity: { "@id": `${absoluteUrl("/")}#localbusiness` },
  };

  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900">Contact Us</h1>
        <p className="mt-4 text-gray-700">
          Visit us for gold evaluation in Lajpat Nagar. Contact the team to
          confirm current rates, documents, and payment options before visiting.
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <div className="rounded border p-4">
              <h2 className="text-xl font-semibold">Viraj Jewellers</h2>
              <p className="mt-2 text-gray-700">{business.address}</p>
              <p className="mt-2 text-gray-700">{business.hours}</p>
              <a href={`mailto:${business.email}`} className="mt-2 inline-block text-yellow-700 hover:underline">{business.email}</a>
              <a
                href={business.telHref}
                className="mt-4 inline-block rounded bg-yellow-600 px-5 py-3 font-medium text-white hover:bg-yellow-700"
              >
                Call Now: {business.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="h-80 w-full overflow-hidden rounded">
            <iframe
              src={business.mapEmbedUrl}
              width="100%"
              height="100%"
              loading="lazy"
              style={{ border: 0 }}
              title="Map showing Viraj Jewellers in Lajpat Nagar"
            />
          </div>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactLd) }}
      />
      <LocalBusinessJsonLd path="/contact" />
    </main>
  );
}
