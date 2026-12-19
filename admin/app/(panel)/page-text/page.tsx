import catalogue from "../../../../website/shared/page-text.json";
import PageTextEditor from "@/components/PageTextEditor";
import { savedContent } from "@/lib/api";
import { requireAuth } from "@/lib/auth";

export default async function PageTextPage({ searchParams }: { searchParams: { tab?: string } }) {
  await requireAuth();
  const { data } = await savedContent<{ text?: { from: string; to: string }[] }>("pages");
  return (
    <PageTextEditor
      tab={searchParams.tab === "photos" ? "photos" : "text"}
      pages={catalogue}
      initial={(data?.text ?? []).filter((entry) => entry.to !== entry.from)}
      websiteUrl={process.env.NEXT_PUBLIC_WEBSITE_URL || "http://localhost:3000"}
    />
  );
}
