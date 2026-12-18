import { getDb } from "./db";
import { LEAD_TYPES, type Lead, type LeadType } from "./leads";

export const MAX_LEADS = 1000;

export async function listLeads(type: LeadType, limit = MAX_LEADS): Promise<Lead[]> {
  const db = await getDb();
  const docs = await db
    .collection(LEAD_TYPES[type].collection)
    .find()
    .sort({ timestamp: -1 })
    .limit(limit)
    .toArray();

  return docs.map(({ _id, status, timestamp, adminNotes, __v, ...rest }) => ({
    id: String(_id),
    status: String(status || LEAD_TYPES[type].statuses[0]),
    createdAt: timestamp ? new Date(timestamp).toISOString() : "",
    notes: String(adminNotes || ""),
    data: Object.fromEntries(
      Object.entries(rest).map(([k, v]) => [k, typeof v === "number" ? v : String(v ?? "")]),
    ),
  }));
}
