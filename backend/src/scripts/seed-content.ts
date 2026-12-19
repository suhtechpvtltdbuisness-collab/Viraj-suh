// Copies all of the website's content into MongoDB so it can be managed from the admin panel.
// Only adds what is missing: anything already edited in the admin panel is left alone.
import mongoose from "mongoose";
import { CONTENT_DEFAULTS } from "../../../website/shared/content";
import catalogue from "../../../website/shared/page-text.json";
import { contentCollection } from "../lib/content";

async function main() {
  const content = await contentCollection();

  for (const [key, data] of Object.entries(CONTENT_DEFAULTS)) {
    if (key === "pages") continue;
    const result = await content.updateOne({ key }, { $setOnInsert: { key, data, updatedAt: new Date() } }, { upsert: true });
    console.log(result.upsertedCount ? "added  " : "kept   ", key);
  }

  const doc = await content.findOne({ key: "pages" });
  const text: { from: string; to: string }[] = doc?.data?.text ?? [];
  const known = new Set(text.map((entry) => entry.from));
  const missing = Array.from(new Set(catalogue.flatMap((page) => page.strings))).filter((s) => !known.has(s));
  if (missing.length) {
    text.push(...missing.map((from) => ({ from, to: from })));
    await content.updateOne({ key: "pages" }, { $set: { key: "pages", data: { ...doc?.data, text }, updatedAt: new Date() } }, { upsert: true });
  }
  console.log(`pages: added ${missing.length} strings, ${text.length} in the database`);
}

main()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
