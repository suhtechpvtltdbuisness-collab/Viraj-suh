"use client";

import { usePathname } from "next/navigation";
import { useSiteContent } from "@/components/SiteContent";

/** Blocks the admin added to the bottom of this page. */
export default function CustomBlocks() {
  const pathname = usePathname();
  const { custom } = useSiteContent();
  const blocks = custom.items.filter((i) => i.place === pathname || i.place === "all");

  return (
    <>
      {blocks.map((block, i) => (
        <section key={`${block.slug}-${i}`} className="mx-auto max-w-4xl px-4 py-6">
          <h2 className="text-3xl font-bold text-gray-900">{block.title}</h2>
          <div className="rich mt-4 text-gray-700" dangerouslySetInnerHTML={{ __html: block.body }} />
        </section>
      ))}
    </>
  );
}
