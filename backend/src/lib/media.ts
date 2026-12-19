// One record per uploaded image. Records created before ImageKit hold the bytes themselves.
import mongoose from "mongoose";
import connectDB from "./db";

export const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

export async function mediaCollection() {
  await connectDB();
  return mongoose.connection.db!.collection("media");
}

/** Checks the file's own bytes rather than trusting the declared type. SVG is refused. */
export function detectImage(data: Buffer) {
  if (data.length < 12) return null;
  if (data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff) return "image/jpeg";
  if (data.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (data.toString("ascii", 0, 4) === "RIFF" && data.toString("ascii", 8, 12) === "WEBP") return "image/webp";
  return null;
}
