import T from "@/components/T";
import { getT } from "@/lib/text";
import type { Metadata } from "next";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import LocalBusinessJsonLd from "@/components/seo/LocalBusinessJsonLd";
import { getBusiness } from "@/lib/business";
import { directionsUrl } from "@/lib/maps";

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return pageMetadata({
  title: tx("Contact Viraj Jewellers | Gold Evaluation in Lajpat Nagar"),
  description:
    tx("Find the verified Viraj Jewellers contact details, hours, directions, and next steps for gold evaluation in Lajpat Nagar, Delhi."),
  path: "/contact",
});
}

export default async function ContactPage() {
  const tx = await getT();
  const business = await getBusiness();
  const contactLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Viraj Jewellers",
    url: absoluteUrl("/contact"),
    mainEntity: { "@id": `${absoluteUrl("/")}#localbusiness` },
  };

  return (
    <main className="bg-white">
      <section className="mx-auto max-w-5xl px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900"><T>{"Contact Us"}</T></h1>
        <p className="mt-4 text-gray-700"><T>{"Visit us for gold evaluation in Lajpat Nagar. Contact the team to confirm current rates, documents, and payment options before visiting."}</T></p>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <div className="rounded border p-4">
              <h2 className="text-xl font-semibold"><T>{"Viraj Jewellers"}</T></h2>
              <p className="mt-2 text-gray-700"><T>{business.address}</T></p>
              <p className="mt-2 text-gray-700"><T>{business.hours}</T></p>
              <a href={`mailto:${business.email}`} className="mt-2 inline-block text-yellow-700 hover:underline"><T>{business.email}</T></a>
              <a
                href={business.telHref}
                className="mt-4 inline-block rounded bg-yellow-600 px-5 py-3 font-medium text-white hover:bg-yellow-700"
              ><T>{"Call Now: "}</T><T>{business.phoneDisplay}</T>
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
              title={tx("Map showing Viraj Jewellers in Lajpat Nagar")}
            />
          </div>
        </div>

        {business.branches.length > 0 && (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {business.branches.map((branch, i) => (
              <div key={i} className="rounded border p-4">
                <h2 className="text-xl font-semibold">{branch.title}</h2>
                <p className="mt-2 whitespace-pre-line text-gray-700">{branch.address}</p>
                {branch.hours && <p className="mt-2 text-gray-700">{branch.hours}</p>}
                <div className="mt-3 flex flex-wrap gap-4">
                  {branch.phone && <a href={`tel:${branch.phone.replace(/[^+\d]/g, "")}`} className="text-yellow-700 hover:underline">{branch.phone}</a>}
                  <a href={directionsUrl(branch)} target="_blank" rel="noopener noreferrer" className="font-medium text-yellow-700 hover:underline"><T>{"Get Directions"}</T></a>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactLd, (_, v) => tx(v)) }}
      />
      <LocalBusinessJsonLd path="/contact" />
    </main>
  );
}
