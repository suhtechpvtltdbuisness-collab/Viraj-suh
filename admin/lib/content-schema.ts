import type { ContentKey } from "../../website/shared/content";
import { cleanHtml } from "./html";

export type Field =
  | { key: string; label: string; type: "text" | "textarea" | "date" | "url" | "email"; hint?: string; optional?: boolean }
  | { key: string; label: string; type: "toggle"; hint?: string; default?: boolean }
  | { key: string; label: string; type: "html"; hint?: string }
  | { key: string; label: string; type: "select"; options: [string, string][]; hint?: string }
  | { key: string; label: string; type: "lines"; hint?: string }
  | { key: string; label: string; type: "group"; item: string; fields: Field[]; fixed?: boolean; hint?: string };

export type Section = {
  title: string;
  description: string;
  group: "Home page" | "Pages" | "Legal" | "Business";
  /** Website page that shows this content. */
  path: string;
  fields: Field[];
};

const cards = (item: string, fields: Field[], fixed = false): Field[] => [
  { key: "items", label: `${item}s`, type: "group", item, fields, fixed },
];
const titleText: Field[] = [
  { key: "title", label: "Title", type: "text" },
  { key: "text", label: "Text", type: "textarea" },
];
const legal = (title: string, path: string): Section => ({
  title,
  description: "Heading, introduction and sections of this policy page.",
  group: "Legal",
  path,
  fields: [
    { key: "title", label: "Page title", type: "text" },
    { key: "intro", label: "Introduction", type: "textarea" },
    { key: "sections", label: "Sections", type: "group", item: "Section", fields: [
      { key: "heading", label: "Heading", type: "text" },
      { key: "body", label: "Body", type: "textarea" },
    ] },
  ],
});

export const SECTIONS: Record<Exclude<ContentKey, "rates" | "pages">, Section> = {
  custom: {
    title: "My pages & blocks", group: "Pages", path: "/",
    description: "Create a new page, or add a block of your own text and photos to an existing page.",
    fields: cards("Page or block", [
      { key: "title", label: "Title", type: "text" },
      { key: "place", label: "Where should it appear?", type: "select", options: [
        ["own", "As a new page of its own"], ["/", "Bottom of the Home page"], ["/about", "Bottom of the About page"],
        ["/services", "Bottom of the Services page"], ["/contact", "Bottom of the Contact page"], ["/faq", "Bottom of the FAQ page"],
        ["/blog", "Bottom of the Blog page"], ["/news", "Bottom of the News page"], ["/gold-rates-today", "Bottom of the Gold Rates page"],
        ["all", "Bottom of every page"],
      ] },
      { key: "published", label: "Show on website", type: "toggle", default: true },
      { key: "inMenu", label: "Add to the top menu (new pages only)", type: "toggle" },
      { key: "body", label: "Content", type: "html" },
      { key: "slug", label: "Web address (new pages only)", type: "text", optional: true, hint: "Leave empty and it is made from the title." },
    ]),
  },
  business: {
    title: "Contact page & addresses", group: "Business", path: "/contact",
    description: "Your phone, email and addresses, shown on the Contact page, footer and contact sections.",
    fields: [
      { key: "phone", label: "Phone (for calls and WhatsApp)", type: "text", hint: "With country code, no spaces. Example: +919810100561" },
      { key: "phoneDisplay", label: "Phone (as shown)", type: "text" },
      { key: "email", label: "Email", type: "email" },
      { key: "address", label: "Main address", type: "textarea" },
      { key: "hours", label: "Opening hours", type: "text" },
      { key: "mapUrl", label: "Google Maps link", type: "url" },
      { key: "mapEmbedUrl", label: "Map shown on the website", type: "url", hint: "Ask your developer before changing. It ends with output=embed" },
      { key: "branches", label: "More addresses", type: "group", item: "Address", fields: [
        { key: "title", label: "Shop or branch name", type: "text" },
        { key: "address", label: "Address", type: "textarea" },
        { key: "phone", label: "Phone (optional)", type: "text", optional: true },
        { key: "hours", label: "Opening hours (optional)", type: "text", optional: true },
        { key: "mapUrl", label: "Google Maps link (optional)", type: "url", optional: true, hint: "Left empty, Directions searches for the address." },
      ] },
    ],
  },
  banners: {
    title: "Moving banner", group: "Home page", path: "/",
    description: "Sliding messages on the home page that change every few seconds.",
    fields: cards("Slide", [
      { key: "title", label: "Title", type: "text" },
      { key: "subtitle", label: "Subtitle", type: "text" },
    ]),
  },
  services: {
    title: "Service Cards", group: "Home page", path: "/#services",
    description: "The Gold, Silver and Diamond cards. You can add or remove cards.",
    fields: cards("Card", [
      { key: "title", label: "Title", type: "text" },
      { key: "description", label: "Description", type: "textarea" },
      { key: "features", label: "Bullet points", type: "lines", hint: "One per line" },
    ]),
  },
  about: {
    title: "About Section", group: "Home page", path: "/#about",
    description: "About text, mission and vision.",
    fields: [
      { key: "intro", label: "Introduction", type: "textarea" },
      { key: "processTitle", label: "Process heading", type: "text" },
      { key: "processText1", label: "Process paragraph 1", type: "textarea" },
      { key: "processText2", label: "Process paragraph 2", type: "textarea" },
      { key: "mission", label: "Mission", type: "textarea" },
      { key: "vision", label: "Vision", type: "textarea" },
    ],
  },
  homeChecklist: {
    title: "Checklist Cards", group: "Home page", path: "/#testimonials",
    description: "The evaluation checklist cards near the bottom of the home page.",
    fields: cards("Card", titleText),
  },
  blog: {
    title: "Blog Guides", group: "Pages", path: "/blog",
    description: "Write, edit, publish or hide gold-selling guides.",
    fields: cards("Post", [
      { key: "title", label: "Title", type: "text" },
      { key: "slug", label: "Web address", type: "text", optional: true, hint: "Leave empty and it is made from the title. Changing it later breaks old links." },
      { key: "published", label: "Show on website", type: "toggle" },
      { key: "description", label: "Short description", type: "textarea" },
      { key: "focus", label: "Key point", type: "textarea" },
      { key: "points", label: "What to check", type: "lines", hint: "One per line" },
    ]),
  },
  faq: {
    title: "FAQs", group: "Pages", path: "/faq",
    description: "Questions and answers on the FAQ page.",
    fields: cards("Question", [
      { key: "q", label: "Question", type: "text" },
      { key: "a", label: "Answer", type: "textarea" },
    ]),
  },
  news: {
    title: "News Updates", group: "Pages", path: "/news",
    description: "Market and store updates.",
    fields: cards("Update", [
      { key: "title", label: "Title", type: "text" },
      { key: "date", label: "Date", type: "date" },
      { key: "summary", label: "Summary", type: "textarea" },
    ]),
  },
  testimonials: {
    title: "Testimonials Page", group: "Pages", path: "/testimonials",
    description: "Checklist boxes on the testimonials page.",
    fields: cards("Box", titleText),
  },
  privacy: legal("Privacy Policy", "/privacy-policy"),
  terms: legal("Terms & Conditions", "/terms-and-conditions"),
  refund: legal("Refund Policy", "/refund-policy"),
  agreement: legal("Cash for Gold Agreement", "/cash-for-gold-agreement"),
};

export type SectionKey = keyof typeof SECTIONS;
export const isSectionKey = (value: string): value is SectionKey =>
  Object.prototype.hasOwnProperty.call(SECTIONS, value);

// Blog posts that have their own hand-built page on the website.
const RESERVED_SLUGS = ["cash-for-gold-lajpat-nagar-delhi-guide", "how-to-sell-gold-in-lajpat-nagar-howto"];
const MAX = { text: 300, textarea: 6000 };

const slugify = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** Coerces untrusted input to the section's shape; throws a readable message. */
export function cleanContent(key: SectionKey, input: unknown) {
  const clean = (fields: Field[], value: unknown, where: string): Record<string, unknown> => {
    const source = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
    return Object.fromEntries(fields.map((field) => {
      const raw = source[field.key];
      const label = `${where}${field.label}`;
      if (field.type === "toggle") return [field.key, raw === true];
      if (field.type === "select") return [field.key, field.options.some(([v]) => v === raw) ? raw : field.options[0][0]];
      if (field.type === "html") {
        const html = cleanHtml(String(raw ?? ""));
        if (html.length > 100_000) throw new Error(`${label} is too long`);
        return [field.key, html];
      }
      if (field.type === "lines") {
        const lines = (Array.isArray(raw) ? raw : []).map((l) => String(l).trim()).filter(Boolean).slice(0, 30);
        if (!lines.length) throw new Error(`${label}: add at least one line`);
        return [field.key, lines.map((l) => l.slice(0, 600))];
      }
      if (field.type === "group") {
        const list = Array.isArray(raw) ? raw.slice(0, 100) : [];
        return [field.key, list.map((item, i) => clean(field.fields, item, `${field.item} ${i + 1} → `))];
      }
      const text = String(raw ?? "").trim().slice(0, field.type === "textarea" ? MAX.textarea : MAX.text);
      if (!text && !field.optional) throw new Error(`${label} is required`);
      if (text && field.type === "url" && !/^https:\/\/\S+$/.test(text)) throw new Error(`${label} must start with https://`);
      if (text && field.type === "email" && !/^\S+@\S+\.\S+$/.test(text)) throw new Error(`${label} is not a valid email`);
      if (text && field.type === "date" && !/^\d{4}-\d{2}-\d{2}$/.test(text)) throw new Error(`${label} is not a valid date`);
      return [field.key, text];
    }));
  };

  const data = clean(SECTIONS[key].fields, input, "");

  if (key === "business" && !/^\+?\d{10,15}$/.test(data.phone as string)) {
    throw new Error("Phone must be 10–15 digits, optionally starting with +");
  }
  if (key === "blog") {
    const seen = new Set<string>();
    for (const post of data.items as { slug: string; title: string }[]) {
      post.slug ||= slugify(post.title);
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(post.slug)) throw new Error(`"${post.title}": the web address may only use small letters, numbers and dashes`);
      if (RESERVED_SLUGS.includes(post.slug)) throw new Error(`"${post.slug}" is used by a fixed page. Choose another web address.`);
      if (seen.has(post.slug)) throw new Error(`Two posts use the web address "${post.slug}"`);
      seen.add(post.slug);
    }
  }
  if (key === "custom") {
    const seen = new Set<string>();
    (data.items as { title: string; slug: string; place: string }[]).forEach((page, i) => {
      page.slug ||= slugify(page.title) || `page-${i + 1}`;
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(page.slug)) throw new Error(`"${page.title}": the web address may only use small letters, numbers and dashes`);
      if (page.place !== "own") return;
      if (seen.has(page.slug)) throw new Error(`Two pages use the web address "${page.slug}". Change one of them.`);
      seen.add(page.slug);
    });
  }
  return data;
}
