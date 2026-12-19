import { getT } from "@/lib/text";
import { absoluteUrl } from "@/lib/seo";
import { SITE_NAME, SITE_URL, SOCIAL_IMAGE_PATH } from "@/lib/site-config";
import { getBusiness } from "@/lib/business";

export default async function LocalBusinessJsonLd({ path = "/contact" }: { path?: string }) {
  const tx = await getT();
  const business = await getBusiness();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    "@id": `${SITE_URL}/#localbusiness`,
    name: SITE_NAME,
    url: absoluteUrl(path),
    image: absoluteUrl(SOCIAL_IMAGE_PATH),
    hasMap: business.mapUrl,
    telephone: business.phoneDisplay,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address,
      addressLocality: "Lajpat Nagar",
      addressRegion: "Delhi",
      addressCountry: "IN",
    },
    openingHours: business.hours,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, (_, v) => tx(v)) }}
    />
  );
}
