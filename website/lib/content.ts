import {
  CONTENT_DEFAULTS,
  type ContentKey,
  type ContentMap,
} from "@/shared/content";

export const BACKEND_URL = (process.env.BACKEND_URL || "http://localhost:4000").replace(/\/$/, "");

/** Everything saved from the admin panel, re-read from the backend at most once a minute. */
async function savedContent(): Promise<Partial<ContentMap>> {
  try {
    const res = await fetch(`${BACKEND_URL}/api/content`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Backend responded ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error("Could not load saved content:", error instanceof Error ? error.message : error);
    return {};
  }
}

/**
 * Content saved from the admin panel, or the built-in default when nothing has
 * been saved or the backend is unreachable.
 */
export async function getContent<K extends ContentKey>(key: K): Promise<ContentMap[K]> {
  const fallback = CONTENT_DEFAULTS[key];
  const saved = (await savedContent())[key];
  return saved ? ({ ...fallback, ...saved } as ContentMap[K]) : fallback;
}

/** JSON for a <script type="application/ld+json"> tag. */
export function jsonLdString(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
