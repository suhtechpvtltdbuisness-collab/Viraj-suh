import { NextRequest, NextResponse } from "next/server";
import { isSignedIn } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { LEAD_KEYS, LEAD_TYPES } from "@/lib/leads";

export const dynamic = "force-dynamic";

/** Open-lead counts for the sidebar, or a customer search when ?q= is given. */
export async function GET(request: NextRequest) {
  if (!(await isSignedIn())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });

  try {
    const db = await getDb();
    const q = request.nextUrl.searchParams.get("q")?.trim().slice(0, 60);

    if (q) {
      const pattern = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      const hits = await Promise.all(LEAD_KEYS.map(async (type) => {
        const def = LEAD_TYPES[type];
        const docs = await db.collection(def.collection)
          .find({ $or: [{ [def.nameKey]: pattern }, { [def.phoneKey]: pattern }] })
          .sort({ timestamp: -1 }).limit(4).toArray();
        return docs.map((d) => ({ type, id: String(d._id), name: String(d[def.nameKey]), phone: String(d[def.phoneKey]) }));
      }));
      return NextResponse.json({ hits: hits.flat() });
    }

    const entries = await Promise.all(LEAD_KEYS.map(async (type) => {
      const def = LEAD_TYPES[type];
      const collection = db.collection(def.collection);
      const [open, total] = await Promise.all([
        collection.countDocuments({ status: def.statuses[0] }),
        collection.countDocuments(),
      ]);
      return [type, { open, total }] as const;
    }));
    return NextResponse.json({ counts: Object.fromEntries(entries) });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
}
