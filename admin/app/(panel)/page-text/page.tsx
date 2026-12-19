import catalogue from "../../../../website/shared/page-text.json";
import PageTextEditor from "@/components/PageTextEditor";
import { savedContent } from "@/lib/api";
import { requireAuth } from "@/lib/auth";

export default async function PageTextPage() {
  await requireAuth();
  const { data, updatedAt } = await savedContent<{ text?: { from: string; to: string }[] }>("pages");
  return (
    <PageTextEditor
      key={updatedAt ?? "original"}
      pages={catalogue}
      initial={data?.text ?? []}
      websiteUrl={process.env.NEXT_PUBLIC_WEBSITE_URL || "http://localhost:3000"}
    />
  );
}
