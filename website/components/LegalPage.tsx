import T from "@/components/T";
import { getContent } from "@/lib/content";

export default async function LegalPage({ page }: { page: "privacy" | "terms" | "refund" | "agreement" }) {
  const { title, intro, sections } = await getContent(page);

  return (
    <main className="min-h-screen bg-white">
      <article className="mx-auto max-w-3xl px-4 py-12 text-gray-700 sm:px-6">
        <h1 className="text-3xl font-bold text-gray-900"><T>{title}</T></h1>
        <p className="mt-4 whitespace-pre-line"><T>{intro}</T></p>
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="mt-8 text-2xl font-semibold text-gray-900"><T>{section.heading}</T></h2>
            <p className="mt-3 whitespace-pre-line"><T>{section.body}</T></p>
          </section>
        ))}
      </article>
    </main>
  );
}
