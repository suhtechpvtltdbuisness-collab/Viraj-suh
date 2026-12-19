import { getT } from "@/lib/text";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LegalPage from "@/components/LegalPage";

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return pageMetadata({
  title: tx("Terms and Conditions | Viraj Jewellers"),
  description: tx("Terms for using Viraj Jewellers website tools and contact services."),
  path: "/terms-and-conditions",
  noIndex: true,
});
}

export default function TermsPage() {
  return <LegalPage page="terms" />;
}
