import { getContent } from "@/lib/content";
import {
  BUSINESS_ADDRESS,
  BUSINESS_EMAIL,
  BUSINESS_HOURS,
  BUSINESS_MAP_EMBED_URL,
  BUSINESS_MAP_URL,
  BUSINESS_PHONE,
  BUSINESS_PHONE_DISPLAY,
} from "@/lib/site-config";
import { CONTENT_DEFAULTS } from "@/shared/content";

/** Business details: admin panel values first, then env / site-config values. */
export async function getBusiness() {
  const saved = await getContent("business");
  const business =
    saved === CONTENT_DEFAULTS.business
      ? {
          phone: BUSINESS_PHONE,
          phoneDisplay: BUSINESS_PHONE_DISPLAY,
          email: BUSINESS_EMAIL,
          address: BUSINESS_ADDRESS,
          hours: BUSINESS_HOURS,
          mapUrl: BUSINESS_MAP_URL,
          mapEmbedUrl: BUSINESS_MAP_EMBED_URL,
          branches: CONTENT_DEFAULTS.business.branches,
        }
      : saved;

  return { ...business, telHref: `tel:${business.phone}`, mailHref: `mailto:${business.email}` };
}
