"use client";

import { RotateCcw, Save, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { savePageText, uploadImage } from "@/app/(panel)/actions";
import { useToast } from "./Toast";

type Entry = { from: string; to: string };
const isImage = (value: string) => /^\/images\/.+\.(jpe?g|png|webp)$/i.test(value);

const pageName = (file: string) =>
  file.replace(/^app\/page$/, "Home").replace(/^app\/layout$/, "Site layout").replace(/^app\//, "").replace(/\/(page|layout)$/, "").replace(/^components\/(sections\/)?/, "Section: ");

export default function PageTextEditor({ pages, initial, websiteUrl }: {
  pages: { file: string; strings: string[] }[]; initial: Entry[]; websiteUrl: string;
}) {
  const router = useRouter();
  const toast = useToast();
  const [values, setValues] = useState<Record<string, string>>(() => Object.fromEntries(initial.map((e) => [e.from, e.to])));
  const [saved, setSaved] = useState(() => JSON.stringify(values));
  const [file, setFile] = useState(pages[0]?.file ?? "");
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const dirty = JSON.stringify(values) !== saved;

  useEffect(() => {
    const onLeave = (e: BeforeUnloadEvent) => { if (dirty) e.preventDefault(); };
    window.addEventListener("beforeunload", onLeave);
    return () => window.removeEventListener("beforeunload", onLeave);
  }, [dirty]);

  const q = query.trim().toLowerCase();
  const shown = q
    ? Array.from(new Set(pages.flatMap((p) => p.strings))).filter((s) => `${s} ${values[s] ?? ""}`.toLowerCase().includes(q)).slice(0, 80)
    : pages.find((p) => p.file === file)?.strings ?? [];

  const set = (from: string, to: string | undefined) =>
    setValues((old) => {
      const next = { ...old };
      if (to === undefined) delete next[from];
      else next[from] = to;
      return next;
    });

  const save = async () => {
    setBusy(true);
    const result = await savePageText(Object.entries(values).map(([from, to]) => ({ from, to })));
    setBusy(false);
    if (!result.ok) return toast(result.error, true);
    setSaved(JSON.stringify(values));
    toast("Saved. The website updates within a minute or two.");
    router.refresh();
  };

  const upload = async (from: string, chosen: File | undefined) => {
    if (!chosen) return;
    if (chosen.size > 2 * 1024 * 1024) return toast("Image must be 2 MB or smaller", true);
    const form = new FormData();
    form.set("file", chosen);
    setBusy(true);
    const result = await uploadImage(form);
    setBusy(false);
    if (!result.ok) return toast(result.error, true);
    set(from, result.url);
    toast("Image uploaded. Press Save to publish it.");
  };

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">Pages</p>
        <h1 className="font-display text-3xl font-bold">Page Text &amp; Images</h1>
        <p className="text-sm text-gray-500">Change the headings, paragraphs, buttons and pictures on any page. The same text used in several places changes everywhere.</p>
      </div>

      <div className="card flex flex-wrap gap-3 p-3">
        <select className="input w-auto flex-1" value={file} disabled={Boolean(q)} onChange={(e) => setFile(e.target.value)} aria-label="Page">
          {pages.map((p) => <option key={p.file} value={p.file}>{pageName(p.file)} ({p.strings.length})</option>)}
        </select>
        <input className="input w-auto flex-1" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search all pages…" aria-label="Search all pages" />
      </div>

      <ul className="space-y-3">
        {shown.map((from) => {
          const value = values[from];
          return (
            <li key={from} className={`card p-4 ${value !== undefined ? "border-amber-300" : ""}`}>
              <div className="mb-2 flex items-start justify-between gap-3">
                <p className="text-xs text-gray-400">Original: {from}</p>
                {value !== undefined && (
                  <button className="flex shrink-0 items-center gap-1 text-xs font-semibold text-amber-700" onClick={() => set(from, undefined)}>
                    <RotateCcw className="h-3 w-3" />Restore
                  </button>
                )}
              </div>
              {isImage(from) ? (
                <div className="flex flex-wrap items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${websiteUrl}${value ?? from}`} alt="" className="h-24 w-36 rounded-lg border object-contain" />
                  <label className="btn-ghost cursor-pointer">
                    <Upload className="h-4 w-4" />Upload new image
                    <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" disabled={busy}
                      onChange={(e) => { upload(from, e.target.files?.[0]); e.target.value = ""; }} />
                  </label>
                </div>
              ) : (
                <textarea className="input" rows={from.length > 90 ? 3 : 1} value={value ?? from} aria-label={from}
                  onChange={(e) => set(from, e.target.value === from ? undefined : e.target.value)} />
              )}
            </li>
          );
        })}
      </ul>
      {!shown.length && <p className="card p-4 text-center text-sm text-gray-400">Nothing matches your search.</p>}

      <div className="card sticky bottom-3 flex items-center gap-3 p-3 shadow-lg">
        <span className="mr-auto text-sm text-gray-500">{dirty ? <span className="font-semibold text-amber-700">● Unsaved changes</span> : `${Object.keys(values).length} changed from original`}</span>
        <button className="btn-gold" disabled={!dirty || busy} onClick={save}><Save className="h-4 w-4" />{busy ? "Working…" : "Save & publish"}</button>
      </div>
    </div>
  );
}
