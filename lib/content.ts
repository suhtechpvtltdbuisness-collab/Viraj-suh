import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import {
  CONTENT_COLLECTION,
  CONTENT_DEFAULTS,
  type ContentKey,
  type ContentMap,
} from "@/shared/content";

/**
 * Content saved from the admin panel, or the built-in default when nothing has
 * been saved or the database is unreachable.
 */
export async function getContent<K extends ContentKey>(key: K): Promise<ContentMap[K]> {
  const fallback = CONTENT_DEFAULTS[key];
  if (!process.env.MONGODB_URI) return fallback;

  try {
    await connectDB();
    const doc = await mongoose.connection.db!.collection(CONTENT_COLLECTION).findOne({ key });
    return doc?.data ? ({ ...fallback, ...doc.data } as ContentMap[K]) : fallback;
  } catch (error) {
    console.error(`Could not load "${key}" content:`, error);
    return fallback;
  }
}

/** JSON for a <script type="application/ld+json"> tag. */
export function jsonLdString(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
