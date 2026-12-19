import { notFound } from "next/navigation";
import { CONTENT_DEFAULTS } from "../../../../../website/shared/content";
import ContentEditor from "@/components/ContentEditor";
import { requireAuth } from "@/lib/auth";
import { isSectionKey } from "@/lib/content-schema";
import { savedContent } from "@/lib/api";

export default async function ContentPage({ params }: { params: { key: string } }) {
  await requireAuth();
  if (!isSectionKey(params.key)) notFound();
  const doc = await savedContent(params.key);
  const data = { ...CONTENT_DEFAULTS[params.key], ...doc.data };

  return (
    <ContentEditor
      key={`${params.key}-${doc.updatedAt ?? 0}`}
      sectionKey={params.key}
      initial={data as Record<string, unknown>}
      updatedAt={doc.updatedAt}
      websiteUrl={process.env.NEXT_PUBLIC_WEBSITE_URL || "http://localhost:3000"}
    />
  );
}
