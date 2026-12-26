"use server";

import { revalidatePath } from "next/cache";
import { requireAuth } from "@/lib/auth";
import { cleanContent, isSectionKey } from "@/lib/content-schema";
import { CONTENT_DEFAULTS } from "../../../website/shared/content";
import catalogue from "../../../website/shared/page-text.json";
import { api, jsonBody } from "@/lib/api";
import { isLeadType } from "@/lib/leads";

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

function leadPath(type: string, id: string) {
  if (!isLeadType(type) || !/^[a-f0-9]{24}$/i.test(id)) throw new Error("Unknown record");
  return `/leads/${type}/${id}`;
}

export async function updateLead(type: string, id: string, change: { status?: string; notes?: string }) {
  return run(async () => {
    await api(leadPath(type, id), jsonBody("PATCH", change));
  });
}

export async function deleteLead(type: string, id: string) {
  return run(async () => {
    await api(leadPath(type, id), { method: "DELETE" });
  });
}

async function writeContent(key: string, data: unknown) {
  await api(`/content/${key}`, jsonBody("PUT", { data }));
  await refreshWebsite();
}

/** Tells the website to drop its cached pages. If this fails the save still stands. */
async function refreshWebsite() {
  const url = process.env.NEXT_PUBLIC_WEBSITE_URL;
  const secret = process.env.REVALIDATE_SECRET;
  if (!url || !secret) return;
  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/api/revalidate`, {
      method: "POST",
      headers: { Authorization: `Bearer ${secret}` },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`Website responded ${res.status}`);
  } catch (error) {
    console.error("Could not refresh the website:", error instanceof Error ? error.message : error);
  }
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
    // Written back rather than deleted, so the database always holds the content.
    await writeContent(key, CONTENT_DEFAULTS[key]);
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

const catalogued = new Set(catalogue.flatMap((page) => page.strings));
const isImagePath = (value: string) => /^\/images\/.+\.(jpe?g|png|webp)$/i.test(value);

export async function savePageText(input: { from: string; to: string }[]) {
  return run(async () => {
    const changes = new Map<string, string>();
    for (const entry of Array.isArray(input) ? input : []) {
      const from = String(entry?.from ?? "");
      const to = String(entry?.to ?? "").trim().slice(0, 6000);
      // Text that has since changed in the website code is dropped.
      if (!catalogued.has(from) || !to || to === from) continue;
      if (isImagePath(from) && !/^(https:\/\/ik\.imagekit\.io\/\S+|\/api\/media\/[a-f0-9]{24})$/.test(to)) throw new Error("Upload the replacement image again");
      changes.set(from, to);
    }
    // Every string is stored, changed or not, so the database holds the whole site's content.
    const text = Array.from(catalogued, (from) => ({ from, to: changes.get(from) ?? from }));
    await writeContent("pages", { text });
  });
}

export async function uploadImage(form: FormData): Promise<{ ok: true; url: string } | { ok: false; error: string }> {
  await requireAuth();
  try {
    const file = form.get("file");
    if (!(file instanceof File) || !file.size) throw new Error("Choose an image");
    if (file.size > 2 * 1024 * 1024) throw new Error("Image must be 2 MB or smaller");
    const { url } = await api<{ url: string }>("/media", {
      method: "POST",
      headers: { "Content-Type": "application/octet-stream" },
      body: Buffer.from(await file.arrayBuffer()),
    });
    return { ok: true, url };
  } catch (error) {
    console.error(error);
    return { ok: false, error: error instanceof Error ? error.message : "Upload failed" };
  }
}
