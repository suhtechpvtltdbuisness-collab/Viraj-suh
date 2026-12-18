import mongoose from "mongoose";

const globalCache = global as typeof global & { adminDb?: Promise<typeof mongoose> };

export async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set in admin/.env.local");

  globalCache.adminDb ??= mongoose
    .connect(uri, { serverSelectionTimeoutMS: 5000 })
    .catch((error) => {
      globalCache.adminDb = undefined;
      throw error;
    });
  return (await globalCache.adminDb).connection.db!;
}
