import mongoose from "mongoose";
import connectDB from "./db";

export const CONTENT_COLLECTION = "sitecontents";

export async function contentCollection() {
  await connectDB();
  return mongoose.connection.db!.collection(CONTENT_COLLECTION);
}

export type StoreRates = {
  enabled: boolean;
  price24k: number;
  price22k: number;
  price18k: number;
  price14k: number;
  silver: number;
};

/** Saved content for one key, or null. Never throws, so public pages keep working. */
export async function getContent(key: "rates"): Promise<StoreRates | null> {
  if (!process.env.MONGODB_URI) return null;
  try {
    const doc = await (await contentCollection()).findOne({ key });
    return (doc?.data as StoreRates) ?? null;
  } catch (error) {
    console.error(`Could not load "${key}" content:`, error);
    return null;
  }
}
