import { notFound } from "next/navigation";
import LeadsBoard from "@/components/LeadsBoard";
import { requireAuth } from "@/lib/auth";
import { listLeads, MAX_LEADS } from "@/lib/lead-store";
import { isLeadType } from "@/lib/leads";

export default async function LeadsPage({ params, searchParams }: { params: { type: string }; searchParams: { open?: string } }) {
  await requireAuth();
  if (!isLeadType(params.type)) notFound();
  const leads = await listLeads(params.type);

  return <LeadsBoard key={params.type} type={params.type} leads={leads} openId={searchParams.open} capped={leads.length === MAX_LEADS} />;
}
