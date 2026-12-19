import { getT } from "@/lib/text";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LegalPage from "@/components/LegalPage";

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return pageMetadata({
  title: tx("Refund Policy | Viraj Jewellers"),
  description: tx("Information about refunds and cancellations for Viraj Jewellers services."),
  path: "/refund-policy",
  noIndex: true,
});
}

export default function RefundPolicyPage() {
  return <LegalPage page="refund" />;
}
