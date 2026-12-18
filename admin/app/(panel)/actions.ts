"use server";

import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";
import { CONTENT_COLLECTION } from "../../../shared/content";
import { requireAuth } from "@/lib/auth";
import { cleanContent, isSectionKey } from "@/lib/content-schema";
import { getDb } from "@/lib/db";
import { isLeadType, LEAD_TYPES } from "@/lib/leads";

type Result = { ok: true } | { ok: false; error: string };

async function run(work: () => Promise<void>): Promise<Result> {
  await requireAuth();
  try {
    await work();
    revalidatePath("/", "layout");
    return { ok: true };
  } catch (error) {
    console.error(error);
    return { ok: false, error: error instanceof Error ? error.message : "Something went wrong" };
  }
}

async function leadRef(type: string, id: string) {
  if (!isLeadType(type) || !ObjectId.isValid(id)) throw new Error("Unknown record");
  const collection = (await getDb()).collection(LEAD_TYPES[type].collection);
  return { collection, filter: { _id: new ObjectId(id) }, def: LEAD_TYPES[type] };
}

export async function updateLead(type: string, id: string, change: { status?: string; notes?: string }) {
  return run(async () => {
    const { collection, filter, def } = await leadRef(type, id);
    const set: Record<string, string> = {};
    if (change.status !== undefined) {
      if (!def.statuses.includes(change.status)) throw new Error("Unknown status");
      set.status = change.status;
    }
    if (change.notes !== undefined) set.adminNotes = String(change.notes).slice(0, 2000);
    const result = await collection.updateOne(filter, { $set: set });
    if (!result.matchedCount) throw new Error("This record no longer exists");
  });
}

export async function deleteLead(type: string, id: string) {
  return run(async () => {
    const { collection, filter } = await leadRef(type, id);
    await collection.deleteOne(filter);
  });
}

async function writeContent(key: string, data: unknown) {
  await (await getDb())
    .collection(CONTENT_COLLECTION)
    .updateOne({ key }, { $set: { key, data, updatedAt: new Date() } }, { upsert: true });
}

export async function saveContent(key: string, input: unknown) {
  return run(async () => {
    if (!isSectionKey(key)) throw new Error("Unknown section");
    await writeContent(key, cleanContent(key, input));
  });
}

export async function resetContent(key: string) {
  return run(async () => {
    if (!isSectionKey(key)) throw new Error("Unknown section");
    await (await getDb()).collection(CONTENT_COLLECTION).deleteOne({ key });
  });
}

export async function saveRates(input: Record<string, unknown>) {
  return run(async () => {
    const num = (key: string) => {
      const value = Math.round(Number(input[key] || 0));
      if (!Number.isFinite(value) || value < 0 || value > 10_000_000) throw new Error("Enter valid rates");
      return value;
    };
    const rates = {
      enabled: input.enabled === true,
      price24k: num("price24k"),
      price22k: num("price22k"),
      price18k: num("price18k"),
      price14k: num("price14k"),
      silver: num("silver"),
    };
    if (rates.enabled && !rates.price24k) throw new Error("Enter the 24K rate before switching on store rates");
    await writeContent("rates", rates);
  });
}
