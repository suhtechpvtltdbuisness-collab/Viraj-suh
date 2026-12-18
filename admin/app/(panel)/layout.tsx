import Shell from "@/components/Shell";
import { requireAuth } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAuth();
  return <Shell websiteUrl={process.env.NEXT_PUBLIC_WEBSITE_URL || "http://localhost:3000"}>{children}</Shell>;
}
