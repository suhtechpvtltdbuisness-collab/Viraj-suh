import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy | Viraj Jewellers",
  description: "Privacy information for visitors and people contacting Viraj Jewellers.",
  path: "/privacy-policy",
  noIndex: true,
});

export default function PrivacyPolicyPage() {
  return <LegalPage page="privacy" />;
}
