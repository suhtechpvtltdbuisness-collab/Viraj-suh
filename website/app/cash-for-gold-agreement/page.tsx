import { getT } from "@/lib/text";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LegalPage from "@/components/LegalPage";

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return pageMetadata({
  title: tx("Cash for Gold Agreement | Viraj Jewellers"),
  description: tx("Information about the cash-for-gold transaction agreement."),
  path: "/cash-for-gold-agreement",
  noIndex: true,
});
}

export default function CashForGoldAgreementPage() {
  return <LegalPage page="agreement" />;
}
