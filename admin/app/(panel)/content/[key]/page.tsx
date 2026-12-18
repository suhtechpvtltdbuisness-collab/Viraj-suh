import { notFound } from "next/navigation";
import { CONTENT_COLLECTION, CONTENT_DEFAULTS } from "../../../../../shared/content";
import ContentEditor from "@/components/ContentEditor";
import { requireAuth } from "@/lib/auth";
import { isSectionKey } from "@/lib/content-schema";
import { getDb } from "@/lib/db";

export default async function ContentPage({ params }: { params: { key: string } }) {
  await requireAuth();
  if (!isSectionKey(params.key)) notFound();
  const doc = await (await getDb()).collection(CONTENT_COLLECTION).findOne({ key: params.key });
  const data = { ...CONTENT_DEFAULTS[params.key], ...doc?.data };

  return (
    <ContentEditor
      key={`${params.key}-${doc?.updatedAt?.getTime() ?? 0}`}
      sectionKey={params.key}
      initial={data as Record<string, unknown>}
      updatedAt={doc?.updatedAt ? doc.updatedAt.toISOString() : null}
      websiteUrl={process.env.NEXT_PUBLIC_WEBSITE_URL || "http://localhost:3000"}
    />
  );
}
