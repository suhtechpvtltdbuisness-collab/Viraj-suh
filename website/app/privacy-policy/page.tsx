import { getT } from "@/lib/text";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LegalPage from "@/components/LegalPage";

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return pageMetadata({
  title: tx("Privacy Policy | Viraj Jewellers"),
  description: tx("Privacy information for visitors and people contacting Viraj Jewellers."),
  path: "/privacy-policy",
  noIndex: true,
});
}

export default function PrivacyPolicyPage() {
  return <LegalPage page="privacy" />;
}
