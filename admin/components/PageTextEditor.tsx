"use client";

import { Image as ImageIcon, RotateCcw, Save, Trash2, Type, Upload } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { savePageText, uploadImage } from "@/app/(panel)/actions";
import { useToast } from "./Toast";
import { useUnsavedGuard } from "./useUnsavedGuard";

type Entry = { from: string; to: string };
const REMOVED = "\u200B";
const isImage = (value: string) => /^\/images\/.+\.(jpe?g|png|webp)$/i.test(value);

const NAMES: Record<string, string> = {
  "app/page": "Home page",
  "components/HomePage": "Home page",
  "app/layout": "Shown on every page",
  "app/loading": "Loading screen",
  "app/not-found": "Page not found",
  "app/blog/[slug]/page": "Blog guide page",
  "components/sections/Header": "Top menu",
  "components/sections/Hero": "Home: top area",
  "components/sections/Banner": "Home: rotating banner",
  "components/sections/Services": "Home: services",
  "components/sections/About": "Home: about us",
  "components/sections/Testimonials": "Home: testimonials",
  "components/sections/Footer": "Bottom of every page",
  "components/sections/FloatingActions": "Call and WhatsApp buttons",
  "components/sections/Contact": "Contact form",
  "components/sections/DoorStepService": "Doorstep visit form",
  "components/sections/GoldCheck": "Gold check form",
  "components/sections/Loan": "Loan calculator",
  "components/sections/SellGold": "Sell gold form",
  "components/seo/Breadcrumbs": "Page path links",
  "components/seo/LocalBusinessJsonLd": "Google search details",
};
const FIRST = ["Home page", "Home: top area", "Top menu", "Bottom of every page", "Shown on every page"];

/** "app/locations/south-delhi/page" → "Locations: South delhi" */
const pageName = (file: string) =>
  NAMES[file] ??
  file.replace(/^app\//, "").replace(/\/(page|layout)$/, "").split("/")
    .map((part) => (part.charAt(0).toUpperCase() + part.slice(1)).replace(/-/g, " "))
    .join(": ");

/** One entry per friendly name, most used pages first. */
function groupPages(pages: { file: string; strings: string[] }[]) {
  const groups = new Map<string, string[]>();
  for (const page of pages) {
    const name = pageName(page.file);
    groups.set(name, Array.from(new Set([...(groups.get(name) ?? []), ...page.strings])));
  }
  const rank = (name: string) => (FIRST.includes(name) ? FIRST.indexOf(name) : FIRST.length);
  return Array.from(groups, ([name, strings]) => ({ name, strings: strings.filter((s) => !isImage(s)) }))
    .filter((g) => g.strings.length)
    .sort((a, b) => rank(a.name) - rank(b.name) || a.name.localeCompare(b.name));
}

export default function PageTextEditor({ pages, initial, tab, websiteUrl }: {
  pages: { file: string; strings: string[] }[]; initial: Entry[]; tab: "text" | "photos"; websiteUrl: string;
}) {
  const router = useRouter();
  const toast = useToast();
  const groups = groupPages(pages);
  const photos = Array.from(new Set(pages.flatMap((p) => p.strings))).filter(isImage);
  const [values, setValues] = useState<Record<string, string>>(() => Object.fromEntries(initial.map((e) => [e.from, e.to])));
  const [saved, setSaved] = useState(() => JSON.stringify(values));
  const [page, setPage] = useState(groups[0]?.name ?? "");
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const dirty = JSON.stringify(values) !== saved;

  const q = query.trim().toLowerCase();
  const matches = q
    ? Array.from(new Set(groups.flatMap((g) => g.strings))).filter((s) => `${s} ${values[s] ?? ""}`.toLowerCase().includes(q))
    : groups.find((g) => g.name === page)?.strings ?? [];
  const shown = q ? matches.slice(0, 80) : matches;

  const set = (from: string, to: string | undefined) =>
    setValues((old) => {
      const next = { ...old };
      if (to === undefined) delete next[from];
      else next[from] = to;
      return next;
    });

  const save = useCallback(async () => {
    setBusy(true);
    const result = await savePageText(Object.entries(values).map(([from, to]) => ({ from, to })));
    setBusy(false);
    if (!result.ok) return toast(result.error, true);
    setSaved(JSON.stringify(values));
    toast("Saved. The website updates within a minute or two.");
    router.refresh();
  }, [values, toast, router]);

  useUnsavedGuard(dirty, busy, save);

  const upload = async (from: string, chosen: File | undefined) => {
    if (!chosen) return;
    if (chosen.size > 2 * 1024 * 1024) return toast("Please choose a photo smaller than 2 MB", true);
    const form = new FormData();
    form.set("file", chosen);
    setBusy(true);
    const result = await uploadImage(form);
    setBusy(false);
    if (!result.ok) return toast(result.error, true);
    set(from, result.url);
    toast("Photo uploaded. Now press Save.");
  };

  const undo = (from: string, label = "Use original") => (
    <button className="flex shrink-0 items-center gap-1 text-xs font-semibold text-amber-700" onClick={() => set(from, undefined)}>
      <RotateCcw className="h-3 w-3" />{label}
    </button>
  );

  return (
    <div className="space-y-4">
      <div>
        <Link href="/content" className="text-sm font-semibold text-amber-700">← Edit website</Link>
        <h1 className="font-display text-3xl font-bold">{tab === "photos" ? "Photos" : "Website text"}</h1>
        <p className="text-sm text-gray-500">
          {tab === "photos" ? "Choose a new photo, then press Save. Use JPG, PNG or WebP under 2 MB."
            : "Type over any line, then press Save. If the same line appears in several places, all of them change."}
        </p>
      </div>

      <div className="flex gap-2">
        {([["text", "Text", Type, "/page-text"], ["photos", "Photos", ImageIcon, "/page-text?tab=photos"]] as const).map(([id, label, Icon, href]) => (
          // replace, not push: switching tabs keeps unsaved edits, so no warning is needed.
          <button key={id} className={tab === id ? "btn-gold" : "btn-ghost"} aria-pressed={tab === id} onClick={() => router.replace(href)}>
            <Icon className="h-4 w-4" />{label}
          </button>
        ))}
      </div>

      {tab === "photos" ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((from) => {
            const value = values[from];
            return (
              <li key={from} className={`card space-y-3 p-4 ${value !== undefined ? "border-amber-300" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={value?.startsWith("https://") ? value : `${websiteUrl}${value ?? from}`} alt="" className="h-40 w-full rounded-lg border object-contain" />
                <p className="truncate text-sm font-medium">{from.split("/").pop()?.replace(/\.\w+$/, "").replace(/-/g, " ")}</p>
                <div className="flex items-center justify-between gap-2">
                  <label className="btn-ghost cursor-pointer">
                    <Upload className="h-4 w-4" />Choose new photo
                    <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" disabled={busy}
                      onChange={(e) => { upload(from, e.target.files?.[0]); e.target.value = ""; }} />
                  </label>
                  {value !== undefined && undo(from)}
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <>
          <div className="card grid gap-3 p-4 sm:grid-cols-2">
            <label className="text-sm font-medium">1. Choose a page
              <select className="input mt-1" value={page} disabled={Boolean(q)} onChange={(e) => setPage(e.target.value)}>
                {groups.map((g) => <option key={g.name} value={g.name}>{g.name}</option>)}
              </select>
            </label>
            <label className="text-sm font-medium">Or find a line on any page
              <input className="input mt-1" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type a few words you see on the website" />
            </label>
          </div>
          {q && matches.length > shown.length && <p className="text-sm text-gray-500">Showing the first {shown.length} of {matches.length}. Type more words to narrow it down.</p>}

          <ul className="space-y-3">
            {shown.map((from) => {
              const value = values[from];
              if (value === REMOVED) {
                return (
                  <li key={from} className="card flex items-center justify-between gap-3 border-red-200 bg-red-50 p-3">
                    <p className="text-sm text-gray-500"><span className="font-semibold text-red-700">Removed from website: </span><s>{from}</s></p>
                    {undo(from, "Put back")}
                  </li>
                );
              }
              return (
                <li key={from} className={`card p-3 ${value !== undefined ? "border-amber-300 bg-amber-50/40" : ""}`}>
                  <textarea className="input" rows={Math.min(6, Math.ceil((value ?? from).length / 80) || 1)} value={value ?? from} aria-label={from}
                    onChange={(e) => set(from, e.target.value === from ? undefined : e.target.value)}
                    // An emptied box would leave the website showing the original, so show that.
                    onBlur={() => { if (value !== undefined && !value.trim()) set(from, undefined); }} />
                  <div className="mt-2 flex items-start gap-3">
                    <p className="mr-auto text-xs text-gray-500">{value !== undefined && <>Original: {from}</>}</p>
                    {value !== undefined && undo(from)}
                    <button className="flex shrink-0 items-center gap-1 text-xs font-semibold text-red-600" onClick={() => set(from, REMOVED)}>
                      <Trash2 className="h-3 w-3" />Delete line
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
          {!shown.length && <p className="card p-4 text-center text-sm text-gray-400">Nothing matches your search.</p>}
        </>
      )}

      <div className="card sticky bottom-3 flex items-center gap-3 p-3 shadow-lg">
        <span className="mr-auto text-sm text-gray-500">{dirty ? <span className="font-semibold text-amber-700">● Not saved yet</span> : "All changes saved"}</span>
        <button className="btn-gold px-6" disabled={!dirty || busy} onClick={save}><Save className="h-4 w-4" />{busy ? "Please wait…" : "Save"}</button>
      </div>
    </div>
  );
}
