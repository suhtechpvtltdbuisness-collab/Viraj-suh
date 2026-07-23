import Breadcrumbs from "@/components/seo/Breadcrumbs";

export default function LocationsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Locations", href: "/locations" }]} />
      {children}
    </>
  );
}
