import { NextResponse } from "next/server";
import { isSignedIn } from "@/lib/auth";
import { listLeads } from "@/lib/lead-store";
import { isLeadType, LEAD_TYPES } from "@/lib/leads";

export const dynamic = "force-dynamic";

// Form text comes from the public, so stop spreadsheets running it as a formula.
function cell(value: unknown) {
  let text = String(value ?? "");
  if (typeof value === "string" && /^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

export async function GET(_: Request, { params }: { params: { type: string } }) {
  if (!(await isSignedIn())) return new NextResponse("Unauthorised", { status: 401 });
  if (!isLeadType(params.type)) return new NextResponse("Not found", { status: 404 });

  const def = LEAD_TYPES[params.type];
  const fields = [
    { key: def.nameKey, label: "Name" },
    { key: def.phoneKey, label: "Phone" },
    { key: def.emailKey, label: "Email" },
    ...def.details,
  ];
  const leads = await listLeads(params.type, 0);
  const rows = [
    ["Received", "Status", ...fields.map((f) => f.label), "Admin notes"],
    ...leads.map((lead) => [lead.createdAt, lead.status, ...fields.map((f) => lead.data[f.key]), lead.notes]),
  ];

  return new NextResponse("\uFEFF" + rows.map((row) => row.map(cell).join(",")).join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${params.type}-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
