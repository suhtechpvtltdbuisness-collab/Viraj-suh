import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Cash for Gold Agreement | Viraj Jewellers",
  description: "Information about the cash-for-gold transaction agreement.",
  path: "/cash-for-gold-agreement",
  noIndex: true,
});

export default function CashForGoldAgreementPage() {
  return <LegalPage page="agreement" />;
}
