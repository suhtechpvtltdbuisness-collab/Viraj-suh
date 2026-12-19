"use client";

import { Columns3, Download, Mail, MessageCircle, Phone, Rows3, Search, Trash2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { deleteLead, updateLead } from "@/app/(panel)/actions";
import { formatValue, formatWhen, LEAD_TYPES, whatsappNumber, type Lead, type LeadType } from "@/lib/leads";
import { useToast } from "./Toast";

export default function LeadsBoard({ type, leads, openId, capped }: { type: LeadType; leads: Lead[]; openId?: string; capped: boolean }) {
  const def = LEAD_TYPES[type];
  const router = useRouter();
  const toast = useToast();
  const [, startTransition] = useTransition();
  const [rows, setRows] = useState(leads);
  const [view, setView] = useState<"board" | "table">("table");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<string | null>(openId ?? null);
  const [dragOver, setDragOver] = useState<string | null>(null);

  useEffect(() => setRows(leads), [leads]);
  useEffect(() => { if (openId) setSelected(openId); }, [openId]);
  useEffect(() => {
    if (localStorage.getItem("leadView") === "board") setView("board");
  }, []);

  const changeView = (next: "board" | "table") => { setView(next); localStorage.setItem("leadView", next); };
  const name = (l: Lead) => String(l.data[def.nameKey] ?? "Unknown");
  const phone = (l: Lead) => String(l.data[def.phoneKey] ?? "");

  const visible = rows.filter(
    (l) =>
      (filter === "all" || l.status === filter) &&
      `${Object.values(l.data).join(" ")} ${l.notes}`.toLowerCase().includes(query.toLowerCase()),
  );
  // Records with a status the panel does not know still need a column.
  const statuses = [...def.statuses, ...Array.from(new Set(rows.map((r) => r.status))).filter((s) => !def.statuses.includes(s))];

  const setStatus = (id: string, status: string) => {
    const before = rows.find((r) => r.id === id);
    if (!before || before.status === status || !def.statuses.includes(status)) return;
    setRows((list) => list.map((r) => (r.id === id ? { ...r, status } : r)));
    startTransition(async () => {
      const result = await updateLead(type, id, { status });
      if (result.ok) toast(`${name(before)} moved to ${status}`);
      else {
        setRows((list) => list.map((r) => (r.id === id ? before : r)));
        toast(result.error, true);
      }
    });
  };

  const current = rows.find((r) => r.id === selected);
  const close = () => { setSelected(null); if (openId) router.replace(`/leads/${type}`); };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="mr-auto">
          <h1 className="font-display text-3xl font-bold">{def.label}</h1>
          <p className="text-sm text-gray-500">{visible.length} of {rows.length}{capped && " (latest only; export for all)"}</p>
        </div>
        <label className="relative">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input className="input w-56 pl-9" placeholder="Search name, phone…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <select className="input w-auto capitalize" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by status">
          <option value="all">All statuses</option>
          {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <div className="flex rounded-xl border border-amber-200 bg-white p-1">
          {([["table", Rows3, "List"], ["board", Columns3, "Board"]] as const).map(([v, Icon, label]) => (
            <button key={v} onClick={() => changeView(v)} aria-label={`${label} view`} aria-pressed={view === v}
              className={`flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold ${view === v ? "bg-amber-500 text-white" : "text-gray-500 hover:bg-amber-50"}`}>
              <Icon className="h-4 w-4" />{label}
            </button>
          ))}
        </div>
        <a href={`/api/export/${type}`} className="btn-ghost"><Download className="h-4 w-4" />Download list</a>
      </div>

      {!rows.length ? (
        <div className="card p-12 text-center text-gray-500">Nothing here yet. Submissions from the website will appear automatically.</div>
      ) : view === "board" ? (
        <>
          <p className="mb-2 hidden text-xs text-gray-400 sm:block">Drag a card to another column to change its status.</p>
          <div className="flex gap-3 overflow-x-auto pb-4">
            {statuses.filter((s) => filter === "all" || s === filter).map((status) => {
              const cards = visible.filter((l) => l.status === status);
              return (
                <section key={status}
                  onDragOver={(e) => { e.preventDefault(); setDragOver(status); }}
                  onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragOver(null); }}
                  onDrop={(e) => { setDragOver(null); setStatus(e.dataTransfer.getData("text/plain"), status); }}
                  className={`w-72 shrink-0 rounded-2xl p-2 transition ${dragOver === status ? "bg-amber-200/70 ring-2 ring-amber-400" : "bg-amber-50/70"}`}>
                  <h2 className="flex justify-between px-2 py-1 text-sm font-semibold capitalize text-amber-900">
                    {status}<span className="rounded-full bg-white px-2">{cards.length}</span>
                  </h2>
                  <div className="mt-1 max-h-[62vh] min-h-24 space-y-2 overflow-y-auto">
                    {cards.map((l) => (
                      <button key={l.id} draggable onDragStart={(e) => e.dataTransfer.setData("text/plain", l.id)} onClick={() => setSelected(l.id)}
                        className="card block w-full cursor-grab p-3 text-left transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md active:cursor-grabbing">
                        <p className="font-semibold">{name(l)}</p>
                        <p className="text-xs text-gray-500">{phone(l)}</p>
                        <dl className="mt-2 space-y-0.5 text-xs">
                          {def.summary.map((f) => (
                            <div key={f.key} className="flex gap-1"><dt className="text-gray-400">{f.label}:</dt><dd className="truncate">{formatValue(l.data[f.key], f.format)}</dd></div>
                          ))}
                        </dl>
                        <p className="mt-2 text-[11px] text-gray-400">{formatWhen(l.createdAt)}</p>
                      </button>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="border-b bg-amber-50/70 text-left text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="p-3">Customer</th>
                {def.summary.map((f) => <th key={f.key} className="p-3">{f.label}</th>)}
                <th className="p-3">Received</th><th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-amber-50">
              {visible.map((l) => (
                <tr key={l.id} onClick={() => setSelected(l.id)} className="cursor-pointer hover:bg-amber-50/60">
                  <td className="p-3"><button className="text-left"><span className="block font-semibold">{name(l)}</span><span className="text-xs text-gray-500">{phone(l)}</span></button></td>
                  {def.summary.map((f) => <td key={f.key} className="max-w-48 truncate p-3">{formatValue(l.data[f.key], f.format)}</td>)}
                  <td className="whitespace-nowrap p-3 text-gray-500">{formatWhen(l.createdAt)}</td>
                  <td className="p-3" onClick={(e) => e.stopPropagation()}>
                    <select className="input py-1 capitalize" value={l.status} onChange={(e) => setStatus(l.id, e.target.value)} aria-label={`Status of ${name(l)}`}>
                      {statuses.map((s) => <option key={s} value={s} disabled={!def.statuses.includes(s)}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!visible.length && <p className="p-8 text-center text-gray-500">No matching records.</p>}
        </div>
      )}

      {current && (
        <Drawer key={current.id} type={type} lead={current} onClose={close}
          onStatus={(s) => setStatus(current.id, s)}
          onNotes={(notes) => setRows((list) => list.map((r) => (r.id === current.id ? { ...r, notes } : r)))}
          onDeleted={() => { setRows((list) => list.filter((r) => r.id !== current.id)); close(); }} />
      )}
    </div>
  );
}

function Drawer({ type, lead, onClose, onStatus, onNotes, onDeleted }: {
  type: LeadType; lead: Lead; onClose: () => void; onStatus: (s: string) => void; onNotes: (n: string) => void; onDeleted: () => void;
}) {
  const def = LEAD_TYPES[type];
  const toast = useToast();
  const [notes, setNotes] = useState(lead.notes);
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const name = String(lead.data[def.nameKey] ?? "Unknown");
  const phone = String(lead.data[def.phoneKey] ?? "");
  const email = String(lead.data[def.emailKey] ?? "");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const saveNotes = async () => {
    setBusy(true);
    const result = await updateLead(type, lead.id, { notes });
    setBusy(false);
    if (result.ok) { onNotes(notes); toast("Note saved"); } else toast(result.error, true);
  };

  const remove = async () => {
    setBusy(true);
    const result = await deleteLead(type, lead.id);
    setBusy(false);
    if (result.ok) { toast("Record deleted"); onDeleted(); } else toast(result.error, true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/30" onClick={onClose}>
      <aside role="dialog" aria-modal="true" aria-label={name} onClick={(e) => e.stopPropagation()}
        className="ml-auto flex h-full w-full max-w-md animate-slide flex-col bg-white shadow-2xl">
        <div className="gold-bar p-5 text-white">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-amber-50">{def.single}</p>
              <h2 className="font-display text-2xl font-bold drop-shadow">{name}</h2>
              <p className="text-sm">{formatWhen(lead.createdAt)}</p>
            </div>
            <button onClick={onClose} aria-label="Close" className="rounded-lg p-1 hover:bg-white/20"><X className="h-5 w-5" /></button>
          </div>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          <div className="grid grid-cols-3 gap-2">
            <a href={`tel:${phone}`} className="btn-ghost"><Phone className="h-4 w-4 text-amber-600" />Call</a>
            <a href={`https://wa.me/${whatsappNumber(phone)}?text=${encodeURIComponent(`Namaste ${name}, this is Viraj Jewellers regarding your ${def.single.toLowerCase()}.`)}`} target="_blank" rel="noreferrer" className="btn-ghost">
              <MessageCircle className="h-4 w-4 text-green-600" />WhatsApp
            </a>
            {email
              ? <a href={`mailto:${encodeURIComponent(email)}`} className="btn-ghost"><Mail className="h-4 w-4 text-blue-600" />Email</a>
              : <span className="btn-ghost opacity-40"><Mail className="h-4 w-4" />No email</span>}
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold">Status</p>
            <div className="flex flex-wrap gap-2">
              {def.statuses.map((s) => (
                <button key={s} onClick={() => onStatus(s)} aria-pressed={lead.status === s}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize transition ${lead.status === s ? "border-amber-600 bg-amber-600 text-white" : "border-amber-200 hover:bg-amber-50"}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <dl className="divide-y divide-amber-50 rounded-xl border border-amber-100">
            {[{ key: def.phoneKey, label: "Phone", format: undefined }, { key: def.emailKey, label: "Email", format: undefined }, ...def.details].map((f) => (
              <div key={f.key} className="flex gap-3 px-3 py-2 text-sm">
                <dt className="w-32 shrink-0 text-gray-500">{f.label}</dt>
                <dd className="min-w-0 whitespace-pre-line break-words font-medium">{formatValue(lead.data[f.key], f.format)}</dd>
              </div>
            ))}
          </dl>

          <div>
            <label htmlFor="notes" className="mb-1 block text-sm font-semibold">Private notes</label>
            <textarea id="notes" rows={4} maxLength={2000} className="input" placeholder="Call summary, quoted price, next step…" value={notes} onChange={(e) => setNotes(e.target.value)} />
            <button className="btn-gold mt-2" disabled={busy || notes === lead.notes} onClick={saveNotes}>Save note</button>
          </div>
        </div>

        <div className="border-t p-4">
          {confirming ? (
            <div className="flex items-center gap-2 text-sm">
              <span className="mr-auto font-medium text-red-700">Delete permanently?</span>
              <button className="btn-ghost" onClick={() => setConfirming(false)}>Keep</button>
              <button className="btn bg-red-600 text-white hover:bg-red-700" disabled={busy} onClick={remove}>Delete</button>
            </div>
          ) : (
            <button className="btn text-red-600 hover:bg-red-50" onClick={() => setConfirming(true)}><Trash2 className="h-4 w-4" />Delete record</button>
          )}
        </div>
      </aside>
    </div>
  );
}
