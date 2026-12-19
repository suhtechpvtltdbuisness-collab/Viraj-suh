import Breadcrumbs from "@/components/seo/Breadcrumbs";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Gold-selling guides", href: "/blog" }]} />
      {children}
    </>
  );
}
