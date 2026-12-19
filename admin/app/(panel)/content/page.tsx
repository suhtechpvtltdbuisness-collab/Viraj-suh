import { ChevronRight, FilePlus2, Image as ImageIcon, Type } from "lucide-react";
import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { SECTIONS } from "@/lib/content-schema";

const GROUPS = [
  ["Home page", "Home page"],
  ["Pages", "Other pages"],
  ["Business", "Your business"],
  ["Legal", "Policies"],
] as const;

export default async function EditWebsitePage() {
  await requireAuth();
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold">Edit website</h1>
        <p className="text-gray-600">Choose what you want to change. Nothing changes on the website until you press Save.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {[
          { href: "/content/custom", icon: FilePlus2, title: "Add a new page or block", text: "Write like in Notepad or paste HTML. Delete it any time." },
          { href: "/page-text", icon: Type, title: "Change any text", text: "Headings, paragraphs and buttons on any page." },
          { href: "/page-text?tab=photos", icon: ImageIcon, title: "Change photos", text: "Logo and pictures shown on the website." },
        ].map(({ href, icon: Icon, title, text }) => (
          <Link key={href} href={href} className="card flex items-center gap-4 border-amber-300 p-5 transition hover:shadow-lg">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700"><Icon className="h-6 w-6" /></span>
            <span className="mr-auto">
              <span className="block text-lg font-semibold">{title}</span>
              <span className="text-sm text-gray-500">{text}</span>
            </span>
            <ChevronRight className="h-5 w-5 text-amber-600" />
          </Link>
        ))}
      </div>

      {GROUPS.map(([group, heading]) => (
        <section key={group}>
          <h2 className="mb-3 font-display text-xl font-bold">{heading}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(SECTIONS).filter(([, s]) => s.group === group && s !== SECTIONS.custom).map(([key, s]) => (
              <Link key={key} href={`/content/${key}`} className="card p-4 transition hover:border-amber-300 hover:shadow-md">
                <span className="block font-semibold">{s.title}</span>
                <span className="text-sm text-gray-500">{s.description}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
