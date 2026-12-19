import { getT } from "@/lib/text";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return pageMetadata({
  title: tx("Gold Rate Today in Delhi | 24K, 22K and 18K per Gram"),
  description:
    tx("Check the latest displayed 24K, 22K, and 18K gold rates per gram, source timestamp, calculation assumptions, and evaluation disclaimer."),
  path: "/gold-rates-today",
});
}

export default function GoldRatesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
