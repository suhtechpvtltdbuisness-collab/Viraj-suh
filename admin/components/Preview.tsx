// A compact, website-styled rendering of what is being edited.
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { SectionKey } from "@/lib/content-schema";
import { cleanHtml } from "@/lib/html";

type Item = Record<string, any>;

export default function Preview({ sectionKey, data }: { sectionKey: SectionKey; data: Record<string, any> }) {
  const items: Item[] = data.items ?? [];

  if (sectionKey === "custom") {
    return (
      <div className="space-y-6">
        {items.map((item, i) => (
          <article key={i} className={item.published === false ? "opacity-40" : ""}>
            <p className="font-display text-2xl font-bold text-gray-900">{item.title}</p>
            <div className="rich" dangerouslySetInnerHTML={{ __html: cleanHtml(String(item.body ?? "")) }} />
          </article>
        ))}
        {!items.length && <p className="text-sm text-gray-400">Press “Add page or block” to create your first one.</p>}
      </div>
    );
  }

  if (sectionKey === "business") {
    const rows = [[MapPin, data.address], [Phone, data.phoneDisplay], [Mail, data.email], [Clock, data.hours]] as const;
    return (
      <div className="rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 p-5 text-sm text-gray-300">
        <p className="mb-3 text-lg font-bold text-amber-300">Contact</p>
        {rows.map(([Icon, text], i) => <p key={i} className="mb-2 flex gap-2"><Icon className="h-4 w-4 shrink-0 text-amber-500" />{text}</p>)}
        {(data.branches as Item[] | undefined)?.map((b, i) => (
          <div key={i} className="mt-3 border-t border-white/10 pt-3">
            <p className="font-semibold text-amber-200">{b.title}</p>
            <p>{b.address}</p>
            <p>{[b.phone, b.hours].filter(Boolean).join(" · ")}</p>
          </div>
        ))}
      </div>
    );
  }

  if (sectionKey === "banners") {
    return (
      <div className="space-y-3">
        {items.map((s, i) => (
          <div key={i} className="rounded-xl bg-gradient-to-r from-yellow-50 to-orange-50 p-5 text-center">
            <p className="font-display text-xl font-bold">{s.title}</p>
            <p className="text-sm text-gray-600">{s.subtitle}</p>
          </div>
        ))}
      </div>
    );
  }

  if (sectionKey === "about") {
    return (
      <div className="space-y-3 text-sm text-gray-600">
        <p className="text-center font-display text-2xl font-bold text-gray-800">About <span className="gold-text">Viraj Jewellers</span></p>
        <p>{data.intro}</p>
        <p className="font-display text-lg font-bold text-gray-800">{data.processTitle}</p>
        <p>{data.processText1}</p>
        <p>{data.processText2}</p>
        {(["mission", "vision"] as const).map((k) => (
          <div key={k} className="rounded-xl bg-gradient-to-br from-amber-500 to-yellow-600 p-4 text-white">
            <p className="font-bold capitalize">Our {k}</p><p>{data[k]}</p>
          </div>
        ))}
      </div>
    );
  }

  if (data.sections) {
    return (
      <article className="text-sm text-gray-700">
        <p className="text-2xl font-bold text-gray-900">{data.title}</p>
        <p className="mt-2 whitespace-pre-line">{data.intro}</p>
        {data.sections.map((s: Item, i: number) => (
          <section key={i}><p className="mt-4 text-lg font-semibold text-gray-900">{s.heading}</p><p className="mt-1 whitespace-pre-line">{s.body}</p></section>
        ))}
      </article>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className={`rounded-xl border-2 border-amber-100 p-4 ${item.published === false ? "opacity-40" : ""}`}>
          {item.date && <p className="text-xs text-gray-400">{item.date}</p>}
          <p className="font-semibold text-gray-900">{item.title ?? item.q}</p>
          <p className="mt-1 text-sm text-gray-600">{item.text ?? item.a ?? item.summary ?? item.description}</p>
          {item.focus && <p className="mt-2 rounded-lg bg-amber-50 p-2 text-sm">{item.focus}</p>}
          <ul className="mt-2 list-disc pl-5 text-sm text-gray-600">
            {(item.points ?? item.features ?? []).map((p: string, n: number) => <li key={n}>{p}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}
