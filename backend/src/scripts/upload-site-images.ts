// Moves the pictures shipped with the website to ImageKit and points the pages at them.
// Safe to run again: images that already have a replacement are skipped.
import { readFile } from "fs/promises";
import path from "path";
import mongoose from "mongoose";
import catalogue from "../../../website/shared/page-text.json";
import { contentCollection } from "../lib/content";
import { saveImage } from "../lib/imagekit";
import { detectImage } from "../lib/media";

const publicDir = path.join(__dirname, "../../../website/public");

async function main() {
  const content = await contentCollection();
  const doc = await content.findOne({ key: "pages" });
  const text: { from: string; to: string }[] = doc?.data?.text ?? [];
  const images = new Set(catalogue.flatMap((page) => page.strings).filter((s) => s.startsWith("/images/")));

  for (const from of images) {
    const existing = text.find((entry) => entry.from === from);
    if (existing && existing.to !== from) {
      console.log("skipped (already replaced)", from);
      continue;
    }
    const data = await readFile(path.join(publicDir, from));
    const type = detectImage(data);
    if (!type) throw new Error(`${from} is not a JPG, PNG or WebP image`);
    const to = await saveImage(data, type, path.basename(from));
    if (existing) existing.to = to;
    else text.push({ from, to });
    // Saved after each upload, so a failure part-way loses nothing.
    await content.updateOne({ key: "pages" }, { $set: { key: "pages", data: { ...doc?.data, text }, updatedAt: new Date() } }, { upsert: true });
    console.log("uploaded", from, "->", to);
  }
}

main()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
