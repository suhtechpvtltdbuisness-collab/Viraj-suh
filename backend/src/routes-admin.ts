// Admin-only endpoints. The admin panel calls these from its server, never the browser.
import { createHash, timingSafeEqual } from "crypto";
import express, { Router, type RequestHandler } from "express";
import mongoose from "mongoose";
import { ObjectId } from "mongodb";
import connectDB from "./lib/db";
import { contentCollection } from "./lib/content";
import { getGoldRates } from "./lib/gold-rates";
import { isLeadType, LEAD_TYPES } from "./lib/leads";
import { ImageKitError, saveImage } from "./lib/imagekit";
import { detectImage, MAX_IMAGE_BYTES } from "./lib/media";

const hash = (value: string) => createHash("sha256").update(value).digest();

const requireKey: RequestHandler = (req, res, next) => {
  const key = process.env.ADMIN_API_KEY;
  if (!key || key.length < 32) {
    res.status(503).json({ error: "ADMIN_API_KEY (32+ characters) is not set in backend/.env" });
    return;
  }
  const given = req.get("authorization")?.replace(/^Bearer /, "") ?? "";
  if (!timingSafeEqual(hash(given), hash(key))) {
    res.status(401).json({ error: "Unauthorised" });
    return;
  }
  next();
};

async function database() {
  await connectDB();
  return mongoose.connection.db!;
}

export const admin = Router();
admin.use(requireKey);

const CONTENT_KEY = /^[a-zA-Z]{2,40}$/;

admin.param("key", (_req, res, next, key) => {
  if (CONTENT_KEY.test(key)) return next();
  res.status(400).json({ error: "Unknown section" });
});

admin.get("/content/:key", async (req, res) => {
  const doc = await (await contentCollection()).findOne({ key: req.params.key });
  res.json({ data: doc?.data ?? null, updatedAt: doc?.updatedAt ?? null });
});

admin.put("/content/:key", express.json({ limit: "2mb" }), async (req, res) => {
  const data = req.body?.data;
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    res.status(400).json({ error: "Content must be an object" });
    return;
  }
  const { key } = req.params;
  await (await contentCollection()).updateOne({ key }, { $set: { key, data, updatedAt: new Date() } }, { upsert: true });
  res.json({ ok: true });
});

admin.delete("/content/:key", async (req, res) => {
  await (await contentCollection()).deleteOne({ key: req.params.key });
  res.json({ ok: true });
});

admin.get("/market-rates", async (_req, res) => {
  res.json(await getGoldRates().catch(() => null));
});

admin.get("/leads/:type", async (req, res) => {
  const { type } = req.params;
  if (!isLeadType(type)) {
    res.status(404).json({ error: "Unknown record" });
    return;
  }
  const limit = Math.max(0, Number(req.query.limit) || 0);
  const docs = await (await database())
    .collection(LEAD_TYPES[type].collection)
    .find()
    .sort({ timestamp: -1 })
    .limit(limit)
    .toArray();
  res.json(docs);
});

const leadTarget = async (type: string, id: string) => {
  if (!isLeadType(type) || !ObjectId.isValid(id)) return null;
  const def = LEAD_TYPES[type];
  return { def, collection: (await database()).collection(def.collection), filter: { _id: new ObjectId(id) } };
};

admin.patch("/leads/:type/:id", express.json(), async (req, res) => {
  const target = await leadTarget(req.params.type, req.params.id);
  if (!target) {
    res.status(404).json({ error: "Unknown record" });
    return;
  }
  const { status, notes } = req.body ?? {};
  const set: Record<string, string> = {};
  if (status !== undefined) {
    if (!target.def.statuses.includes(status)) {
      res.status(400).json({ error: "Unknown status" });
      return;
    }
    set.status = status;
  }
  if (notes !== undefined) set.adminNotes = String(notes).slice(0, 2000);
  if (!Object.keys(set).length) {
    res.status(400).json({ error: "Nothing to change" });
    return;
  }
  const result = await target.collection.updateOne(target.filter, { $set: set });
  if (!result.matchedCount) {
    res.status(404).json({ error: "This record no longer exists" });
    return;
  }
  res.json({ ok: true });
});

admin.delete("/leads/:type/:id", async (req, res) => {
  const target = await leadTarget(req.params.type, req.params.id);
  if (!target) {
    res.status(404).json({ error: "Unknown record" });
    return;
  }
  await target.collection.deleteOne(target.filter);
  res.json({ ok: true });
});

/** Open-lead counts, or a customer search when ?q= is given. */
admin.get("/pulse", async (req, res) => {
  const db = await database();
  const q = String(req.query.q ?? "").trim().slice(0, 60);
  const types = Object.entries(LEAD_TYPES);

  if (q) {
    const pattern = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    const hits = await Promise.all(types.map(async ([type, def]) => {
      const docs = await db.collection(def.collection)
        .find({ $or: [{ [def.nameKey]: pattern }, { [def.phoneKey]: pattern }] })
        .sort({ timestamp: -1 }).limit(4).toArray();
      return docs.map((d) => ({ type, id: String(d._id), name: String(d[def.nameKey]), phone: String(d[def.phoneKey]) }));
    }));
    res.json({ hits: hits.flat() });
    return;
  }

  const counts = await Promise.all(types.map(async ([type, def]) => {
    const collection = db.collection(def.collection);
    const [open, total] = await Promise.all([
      collection.countDocuments({ status: def.statuses[0] }),
      collection.countDocuments(),
    ]);
    return [type, { open, total }] as const;
  }));
  res.json({ counts: Object.fromEntries(counts) });
});

admin.post("/media", express.raw({ type: () => true, limit: MAX_IMAGE_BYTES }), async (req, res) => {
  const body = Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0);
  const contentType = detectImage(body);
  if (!contentType) {
    res.status(400).json({ error: "Upload a JPG, PNG or WebP image" });
    return;
  }
  const name = `viraj-${Date.now()}.${contentType.split("/")[1].replace("jpeg", "jpg")}`;
  try {
    res.json({ url: await saveImage(body, contentType, name) });
  } catch (error) {
    if (!(error instanceof ImageKitError)) throw error;
    console.error(error.message);
    res.status(502).json({ error: error.message });
  }
});
