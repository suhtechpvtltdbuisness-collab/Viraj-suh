"use client";

import { ArrowDown, ArrowUp, ChevronDown, ExternalLink, Plus, RotateCcw, Save, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { resetContent, saveContent } from "@/app/(panel)/actions";
import { SECTIONS, type Field, type SectionKey } from "@/lib/content-schema";
import { formatWhen } from "@/lib/leads";
import Preview from "./Preview";
import RichEditor from "./RichEditor";
import { useToast } from "./Toast";
import { useUnsavedGuard } from "./useUnsavedGuard";

type Data = Record<string, unknown>;

export default function ContentEditor({ sectionKey, initial, updatedAt, websiteUrl }: {
  sectionKey: SectionKey; initial: Data; updatedAt: string | null; websiteUrl: string;
}) {
  const section = SECTIONS[sectionKey];
  const router = useRouter();
  const toast = useToast();
  const [data, setData] = useState(initial);
  const [saved, setSaved] = useState(JSON.stringify(initial));
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const dirty = JSON.stringify(data) !== saved;

  const save = useCallback(async () => {
    setBusy(true);
    const result = await saveContent(sectionKey, data);
    setBusy(false);
    if (!result.ok) return toast(result.error, true);
    setSaved(JSON.stringify(data));
    toast("Saved. The website updates within a minute or two.");
    router.refresh();
  }, [sectionKey, data, toast, router]);

  const reset = async () => {
    setBusy(true);
    const result = await resetContent(sectionKey);
    setBusy(false);
    setConfirming(false);
    if (!result.ok) return toast(result.error, true);
    toast("Original content restored");
    router.refresh();
  };

  useUnsavedGuard(dirty, busy, save);

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end gap-3">
        <div className="mr-auto">
          <Link href="/content" className="text-sm font-semibold text-amber-700">← Edit website</Link>
          <h1 className="font-display text-3xl font-bold">{section.title}</h1>
          <p className="text-sm text-gray-500">{section.description}</p>
        </div>
        <a href={`${websiteUrl}${section.path}`} target="_blank" rel="noreferrer" className="btn-ghost"><ExternalLink className="h-4 w-4" />See on website</a>
      </div>

      <div className={sectionKey === "custom" ? "space-y-6" : "grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]"}>
        <div>
          <div className="card space-y-4 p-5">
            <Fields fields={section.fields} value={data} onChange={setData} />
          </div>

          <div className="card sticky bottom-3 mt-4 flex flex-wrap items-center gap-3 p-3 shadow-lg">
            <span className="mr-auto text-sm text-gray-500">
              {dirty ? <span className="font-semibold text-amber-700">● Not saved yet</span>
                : updatedAt ? `Last saved ${formatWhen(updatedAt)}` : "Showing the original website content"}
            </span>
            {confirming ? (
              <>
                <span className="text-sm font-medium text-red-700">Discard your saved version?</span>
                <button className="btn-ghost" onClick={() => setConfirming(false)}>Keep</button>
                <button className="btn bg-red-600 text-white" disabled={busy} onClick={reset}>Restore original</button>
              </>
            ) : (
              <>
                {updatedAt && <button className="btn-ghost" onClick={() => setConfirming(true)}><RotateCcw className="h-4 w-4" />Restore original</button>}
                {dirty && <button className="btn-ghost" onClick={() => setData(JSON.parse(saved))}>Undo edits</button>}
              </>
            )}
            <button className="btn-gold" disabled={!dirty || busy} onClick={save}><Save className="h-4 w-4" />{busy ? "Saving…" : "Save"}</button>
          </div>
        </div>

        <aside className="xl:sticky xl:top-20 xl:self-start">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gray-400">How it will look</p>
          <div className="card max-h-[75vh] overflow-y-auto p-4">
            <Preview sectionKey={sectionKey} data={data} />
          </div>
        </aside>
      </div>
    </div>
  );
}

function Fields({ fields, value, onChange }: { fields: Field[]; value: Data; onChange: (next: Data) => void }) {
  return (
    <>
      {fields.map((field) => {
        const set = (next: unknown) => onChange({ ...value, [field.key]: next });
        const current = value[field.key];

        if (field.type === "group") return <Group key={field.key} field={field} items={(current as Data[]) ?? []} onChange={set} />;

        if (field.type === "toggle") {
          return (
            <label key={field.key} className="flex cursor-pointer items-center gap-3 text-sm font-medium">
              <input type="checkbox" className="peer sr-only" checked={current === true} onChange={(e) => set(e.target.checked)} />
              <span className="relative h-6 w-11 rounded-full bg-gray-300 transition after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition peer-checked:bg-amber-500 peer-checked:after:translate-x-5 peer-focus-visible:ring-4 peer-focus-visible:ring-amber-200" />
              {field.label}
            </label>
          );
        }

        if (field.type === "select") {
          return (
            <label key={field.key} className="block">
              <span className="mb-1 block text-sm font-medium text-gray-700">{field.label}</span>
              <select className="input" value={String(current ?? field.options[0][0])} onChange={(e) => set(e.target.value)}>
                {field.options.map(([v, label]) => <option key={v} value={v}>{label}</option>)}
              </select>
            </label>
          );
        }

        if (field.type === "html") {
          return (
            <div key={field.key}>
              <p className="mb-1 text-sm font-medium text-gray-700">{field.label}</p>
              <RichEditor value={String(current ?? "")} onChange={set} />
            </div>
          );
        }

        const text = field.type === "lines" ? ((current as string[]) ?? []).join("\n") : String(current ?? "");
        return (
          <label key={field.key} className="block">
            <span className="mb-1 block text-sm font-medium text-gray-700">{field.label}</span>
            {field.type === "textarea" || field.type === "lines" ? (
              <textarea className="input" rows={field.type === "lines" ? 4 : 3} value={text}
                onChange={(e) => set(field.type === "lines" ? e.target.value.split("\n") : e.target.value)} />
            ) : (
              <input className="input" type={field.type} value={text} onChange={(e) => set(e.target.value)} />
            )}
            {field.hint && <span className="mt-1 block text-xs text-gray-400">{field.hint}</span>}
          </label>
        );
      })}
    </>
  );
}

const emptyItem = (fields: Field[]): Data =>
  Object.fromEntries(fields.map((f) => [f.key,
    f.type === "toggle" ? f.default ?? false : f.type === "select" ? f.options[0][0] : f.type === "lines" || f.type === "group" ? [] : f.type === "date" ? new Date().toLocaleDateString("en-CA") : ""]));

function Group({ field, items, onChange }: { field: Extract<Field, { type: "group" }>; items: Data[]; onChange: (next: Data[]) => void }) {
  const [open, setOpen] = useState<number | null>(null);
  const [removing, setRemoving] = useState<number | null>(null);

  const move = (from: number, to: number) => {
    const next = [...items];
    next.splice(to, 0, ...next.splice(from, 1));
    onChange(next);
    setOpen(open === from ? to : open === to ? from : open);
    setRemoving(null);
  };

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <p className="text-sm font-semibold">{field.label} <span className="text-gray-400">({items.length})</span></p>
        {!field.fixed && (
          <button className="btn-ghost py-1" onClick={() => { onChange([...items, emptyItem(field.fields)]); setOpen(items.length); setRemoving(null); }}>
            <Plus className="h-4 w-4" />Add {field.item.toLowerCase()}
          </button>
        )}
      </div>
      <ul className="space-y-2">
        {items.map((item, i) => {
          const title = String(item.title ?? item.q ?? item.heading ?? "") || `New ${field.item.toLowerCase()}`;
          return (
            <li key={i} className={`rounded-xl border transition ${open === i ? "border-amber-300 bg-amber-50/40" : "border-gray-200"}`}>
              <div className="flex items-center gap-1 p-2">
                <button className="flex min-w-0 flex-1 items-center gap-2 text-left text-sm font-medium" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                  <ChevronDown className={`h-4 w-4 shrink-0 text-amber-600 transition ${open === i ? "rotate-180" : ""}`} />
                  <span className="truncate">{title}</span>
                  {item.published === false && <span className="rounded-full bg-gray-200 px-2 text-xs text-gray-600">Hidden</span>}
                </button>
                {!field.fixed && removing !== i && (
                  <>
                    <button className="p-1 text-gray-400 hover:text-amber-700 disabled:opacity-30" aria-label="Move up" disabled={i === 0} onClick={() => move(i, i - 1)}><ArrowUp className="h-4 w-4" /></button>
                    <button className="p-1 text-gray-400 hover:text-amber-700 disabled:opacity-30" aria-label="Move down" disabled={i === items.length - 1} onClick={() => move(i, i + 1)}><ArrowDown className="h-4 w-4" /></button>
                    <button className="p-1 text-gray-400 hover:text-red-600" aria-label={`Remove ${title}`} onClick={() => setRemoving(i)}><Trash2 className="h-4 w-4" /></button>
                  </>
                )}
                {removing === i && (
                  <span className="flex items-center gap-2 text-xs">
                    <button className="font-semibold text-red-600" onClick={() => { onChange(items.filter((_, n) => n !== i)); setRemoving(null); setOpen(null); }}>Remove</button>
                    <button onClick={() => setRemoving(null)}>Cancel</button>
                  </span>
                )}
              </div>
              {open === i && (
                <div className="space-y-3 border-t border-amber-100 p-3">
                  <Fields fields={field.fields} value={item} onChange={(next) => onChange(items.map((old, n) => (n === i ? next : old)))} />
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {!items.length && <p className="rounded-xl border border-dashed p-4 text-center text-sm text-gray-400">Nothing added yet.</p>}
    </div>
  );
}
