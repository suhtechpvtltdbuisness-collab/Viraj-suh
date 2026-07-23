import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Cash for Gold in Lajpat Nagar, Delhi | Viraj Jewellers",
  description:
    "Learn how Viraj Jewellers evaluates gold in Lajpat Nagar, Delhi, including purity testing, rate estimates, documents, and ways to contact the store.",
  path: "/",
});

export default function Page() {
  return <HomePage />;
}
