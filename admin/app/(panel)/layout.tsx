import Shell from "@/components/Shell";
import { requireAuth } from "@/lib/auth";
import { DEMO } from "@/lib/demo";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAuth();
  return (
    <Shell websiteUrl={process.env.NEXT_PUBLIC_WEBSITE_URL || "http://localhost:3000"}>
      {DEMO && (
        <p className="mb-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-sm text-amber-900">
          Demo mode: the backend is not connected, so data is empty and changes are not saved.
        </p>
      )}
      {children}
    </Shell>
  );
}
