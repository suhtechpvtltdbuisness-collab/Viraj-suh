import { absoluteUrl } from "@/lib/seo";
import {
  BUSINESS_ADDRESS,
  BUSINESS_EMAIL,
  BUSINESS_HOURS,
  BUSINESS_MAP_URL,
  BUSINESS_PHONE_DISPLAY,
  SOCIAL_IMAGE_PATH,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site-config";

export default function LocalBusinessJsonLd({ path = "/contact" }: { path?: string }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    "@id": `${SITE_URL}/#localbusiness`,
    name: SITE_NAME,
    url: absoluteUrl(path),
    image: absoluteUrl(SOCIAL_IMAGE_PATH),
    hasMap: BUSINESS_MAP_URL,
    telephone: BUSINESS_PHONE_DISPLAY,
    email: BUSINESS_EMAIL,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_ADDRESS,
      addressLocality: "Lajpat Nagar",
      addressRegion: "Delhi",
      addressCountry: "IN",
    },
    openingHours: BUSINESS_HOURS,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
