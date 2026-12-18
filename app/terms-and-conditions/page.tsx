import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Terms and Conditions | Viraj Jewellers",
  description: "Terms for using Viraj Jewellers website tools and contact services.",
  path: "/terms-and-conditions",
  noIndex: true,
});

export default function TermsPage() {
  return <LegalPage page="terms" />;
}
