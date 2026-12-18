import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Refund Policy | Viraj Jewellers",
  description: "Information about refunds and cancellations for Viraj Jewellers services.",
  path: "/refund-policy",
  noIndex: true,
});

export default function RefundPolicyPage() {
  return <LegalPage page="refund" />;
}
