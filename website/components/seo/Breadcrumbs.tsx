import T from "@/components/T";
import { getT } from "@/lib/text";
import Link from "next/link";
import { breadcrumbJsonLd } from "@/lib/seo";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default async function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const tx = await getT();
  const jsonLd = breadcrumbJsonLd(
    items.map((item) => ({ name: item.label, path: item.href ?? "" })),
  );

  return (
    <>
      <nav aria-label={tx("Breadcrumb")} className="border-b border-amber-100 bg-amber-50/60">
        <ol className="mx-auto flex max-w-7xl flex-wrap gap-2 px-4 py-2 text-sm text-gray-600">
          {items.map((item, index) => (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {item.href && index < items.length - 1 ? (
                <Link className="hover:text-amber-700 hover:underline" href={item.href}>
                  <T>{item.label}</T>
                </Link>
              ) : (
                <span aria-current={index === items.length - 1 ? "page" : undefined}>
                  <T>{item.label}</T>
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, (_, v) => tx(v)) }}
      />
    </>
  );
}
