export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.virajjeweller.com"
).replace(/\/$/, "");

export const SITE_NAME = "Viraj Jewellers";
export const SITE_LOCALE = "en_IN";

// These values are intentionally environment-configurable. The repository's
// previous pages contained conflicting contact details; one source prevents
// SEO, UI, schema, and tracking drift while the owner confirms the final NAP.
export const BUSINESS_PHONE =
  process.env.NEXT_PUBLIC_BUSINESS_PHONE || "+919810100561";
export const BUSINESS_PHONE_DISPLAY =
  process.env.NEXT_PUBLIC_BUSINESS_PHONE_DISPLAY || "+91-9810100561";
export const BUSINESS_EMAIL =
  process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "cashforgolddelhi@gmail.com";
export const BUSINESS_ADDRESS =
  process.env.NEXT_PUBLIC_BUSINESS_ADDRESS ||
  "Lajpat Nagar, New Delhi, Delhi 110024";
export const BUSINESS_HOURS =
  process.env.NEXT_PUBLIC_BUSINESS_HOURS ||
  "Monday to Saturday: 10:00 AM–7:00 PM; Sunday: Closed";
export const BUSINESS_MAP_URL =
  process.env.NEXT_PUBLIC_BUSINESS_MAP_URL ||
  "https://www.google.com/maps/search/?api=1&query=Viraj+Jewellers+Lajpat+Nagar";
export const BUSINESS_MAP_EMBED_URL =
  process.env.NEXT_PUBLIC_BUSINESS_MAP_EMBED_URL ||
  "https://www.google.com/maps?q=Viraj+Jewellers+Lajpat+Nagar+New+Delhi&output=embed";

// Public ID, visible in the page source. Meta's script also counts in-app page
// changes by itself, so do not send PageView again on navigation.
export const META_PIXEL_ID =
  process.env.NEXT_PUBLIC_META_PIXEL_ID || "1111862678573689";

export const SOCIAL_IMAGE_PATH = "/images/cash-for-gold-lajpat-nagar.jpg";

export const telHref = `tel:${BUSINESS_PHONE}`;
export const mailHref = `mailto:${BUSINESS_EMAIL}`;

export const businessEntity = {
  name: SITE_NAME,
  url: SITE_URL,
  phone: BUSINESS_PHONE_DISPLAY,
  email: BUSINESS_EMAIL,
  address: BUSINESS_ADDRESS,
  hours: BUSINESS_HOURS,
  mapUrl: BUSINESS_MAP_URL,
};
