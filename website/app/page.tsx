import { getT } from "@/lib/text";
import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return pageMetadata({
  title: tx("Cash for Gold in Lajpat Nagar, Delhi | Viraj Jewellers"),
  description:
    tx("Learn how Viraj Jewellers evaluates gold in Lajpat Nagar, Delhi, including purity testing, rate estimates, documents, and ways to contact the store."),
  path: "/",
});
}

export default function Page() {
  return <HomePage />;
}
