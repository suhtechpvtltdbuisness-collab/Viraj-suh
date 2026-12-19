"use client";

import {
  BookOpen, Building2, Calculator, ChevronRight, Coins, ExternalLink, FileText, Gem, Globe, Home, IndianRupee,
  LayoutDashboard, LogOut, Mail, MapPin, Menu, Newspaper, Scale, Search, Truck, X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { logout } from "@/app/login/actions";
import { SECTIONS } from "@/lib/content-schema";
import { LEAD_KEYS, LEAD_TYPES, type LeadType } from "@/lib/leads";
import { ToastProvider, useToast } from "./Toast";

const leadIcons = { inquiries: Mail, doorstep: Truck, sell: Coins, loans: Calculator, checks: Scale };
const groupIcons = { "Home page": Home, Pages: BookOpen, Legal: FileText, Business: Building2 };
const sectionIcon = (key: string, group: keyof typeof groupIcons) => (key === "news" ? Newspaper : groupIcons[group]);

type Item = { href: string; label: string; group: string; icon: typeof Home; lead?: LeadType; hint?: string };

const NAV: Item[] = [
  { href: "/", label: "Home", group: "Overview", icon: LayoutDashboard },
  { href: "/content", label: "Edit website", group: "Overview", icon: Globe },
  { href: "/content/business", label: "Contact & addresses", group: "Overview", icon: MapPin },
  { href: "/rates", label: "Gold rates", group: "Overview", icon: IndianRupee },
  { href: "/page-text", label: "Website text", group: "Pages", icon: FileText },
  { href: "/page-text?tab=photos", label: "Photos", group: "Pages", icon: FileText },
  ...LEAD_KEYS.map((key) => ({ href: `/leads/${key}`, label: LEAD_TYPES[key].label, group: "Customers", icon: leadIcons[key], lead: key })),
  ...Object.entries(SECTIONS).filter(([key]) => key !== "business").map(([key, s]) => ({ href: `/content/${key}`, label: s.title, group: s.group, icon: sectionIcon(key, s.group) })),
];
// The sidebar stays short; website sections are reached through "Edit website" or search.
const GROUPS = ["Overview", "Customers"];

type Counts = Partial<Record<LeadType, { open: number; total: number }>>;

export default function Shell({ children, websiteUrl }: { children: React.ReactNode; websiteUrl: string }) {
  return (
    <ToastProvider>
      <Frame websiteUrl={websiteUrl}>{children}</Frame>
    </ToastProvider>
  );
}

function Frame({ children, websiteUrl }: { children: React.ReactNode; websiteUrl: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [palette, setPalette] = useState(false);
  const [counts, setCounts] = useState<Counts>({});
  const totals = useRef<Counts | null>(null);

  // Check for new website submissions while the panel is open.
  useEffect(() => {
    const poll = async () => {
      if (document.hidden) return;
      const res = await fetch("/api/pulse").catch(() => null);
      if (res?.status === 401) return router.push("/login");
      if (!res?.ok) return;
      const next: Counts = (await res.json()).counts;
      const before = totals.current;
      if (before) {
        const fresh = LEAD_KEYS.filter((k) => (next[k]?.total ?? 0) > (before[k]?.total ?? 0));
        fresh.forEach((k) => toast(`New in ${LEAD_TYPES[k].label}`));
        if (fresh.length) router.refresh();
      }
      totals.current = next;
      setCounts(next);
    };
    poll();
    const timer = setInterval(poll, 30_000);
    return () => clearInterval(timer);
  }, [pathname, router, toast]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="min-h-screen lg:pl-64">
      {open && <button aria-label="Close menu" className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-gradient-to-b from-gray-900 to-gray-800 text-gray-300 transition-transform lg:translate-x-0 ${open ? "" : "-translate-x-full"}`}>
        <div className="gold-bar h-1" />
        <Link href="/" className="flex items-center gap-3 px-5 py-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 text-white"><Gem className="h-5 w-5" /></span>
          <span>
            <span className="block font-display text-lg font-bold text-white">Viraj Jewellers</span>
            <span className="text-xs text-amber-200">Admin panel</span>
          </span>
        </Link>
        <nav className="flex-1 space-y-4 overflow-y-auto px-3 pb-4">
          {GROUPS.map((group) => (
            <div key={group}>
              {group === "Customers" && <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-widest text-gray-500">{group}</p>}
              {NAV.filter((i) => i.group === group).map(({ href, label, icon: Icon, lead }) => {
                const active = pathname === href || (href === "/content" && /^\/(content|page-text)/.test(pathname) && pathname !== "/content/business");
                const pending = lead && lead !== "checks" ? counts[lead]?.open : 0;
                return (
                  <Link key={href} href={href} aria-current={active ? "page" : undefined}
                    className={`group flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${active ? "bg-gradient-to-r from-amber-500 to-yellow-600 font-semibold text-white shadow-lg shadow-amber-900/30" : "hover:bg-white/5 hover:text-amber-200"}`}>
                    <Icon className="h-4 w-4 shrink-0 transition group-hover:scale-110" />
                    <span className="truncate">{label}</span>
                    {!!pending && <span className={`ml-auto rounded-full px-2 text-xs font-bold ${active ? "bg-white text-amber-700" : "bg-amber-500 text-white"}`}>{pending}</span>}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
        <form action={logout} className="border-t border-white/10 p-3">
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm hover:bg-white/5 hover:text-amber-200"><LogOut className="h-4 w-4" />Sign out</button>
        </form>
      </aside>

      <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-amber-100 bg-white/90 px-4 py-3 backdrop-blur sm:px-6">
        <button className="btn-ghost px-2 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu className="h-5 w-5" /></button>
        <button onClick={() => setPalette(true)} className="flex w-full max-w-md items-center gap-2 rounded-xl border border-amber-100 bg-amber-50/60 px-3 py-2 text-sm text-gray-500 hover:border-amber-300">
          <Search className="h-4 w-4" />
          <span className="truncate">Search a customer or setting</span>
          <kbd className="ml-auto hidden rounded border bg-white px-1.5 text-xs sm:block">⌘K</kbd>
        </button>
        <a href={websiteUrl} target="_blank" rel="noreferrer" className="btn-ghost ml-auto shrink-0">
          <ExternalLink className="h-4 w-4" /><span className="hidden sm:inline">View website</span>
        </a>
      </header>

      <main className="mx-auto max-w-7xl p-4 sm:p-6">{children}</main>
      {palette && <Palette close={() => setPalette(false)} />}
    </div>
  );
}

function Palette({ close }: { close: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [hits, setHits] = useState<{ type: LeadType; id: string; name: string; phone: string }[]>([]);

  useEffect(() => {
    if (query.trim().length < 2) return setHits([]);
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      const res = await fetch(`/api/pulse?q=${encodeURIComponent(query)}`, { signal: controller.signal }).catch(() => null);
      if (res?.ok) setHits((await res.json()).hits);
    }, 250);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [query]);

  const results = useMemo(() => {
    const q = query.toLowerCase();
    return [
      ...hits.map((h) => ({ href: `/leads/${h.type}?open=${h.id}`, label: h.name, hint: `${LEAD_TYPES[h.type].single} · ${h.phone}`, icon: leadIcons[h.type] })),
      ...NAV.filter((i) => `${i.label} ${i.group}`.toLowerCase().includes(q)).map((i) => ({ ...i, hint: i.group })),
    ];
  }, [query, hits]);

  const go = (href: string) => { router.push(href); close(); };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 pt-[12vh]" onClick={close}>
      <div role="dialog" aria-modal="true" aria-label="Search" className="w-full max-w-lg animate-rise overflow-hidden rounded-2xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2 border-b px-4">
          <Search className="h-4 w-4 text-amber-600" />
          <input autoFocus value={query} placeholder="Name, phone number or setting…" className="w-full py-3 text-sm outline-none"
            onChange={(e) => { setQuery(e.target.value); setActive(0); }}
            onKeyDown={(e) => {
              if (e.key === "Escape") close();
              if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
              if (e.key === "Enter" && results[active]) go(results[active].href);
            }} />
          <button onClick={close} aria-label="Close search"><X className="h-4 w-4 text-gray-400" /></button>
        </div>
        <ul className="max-h-80 overflow-y-auto p-2">
          {results.map(({ href, label, hint, icon: Icon }, i) => (
            <li key={href}>
              <button onClick={() => go(href)} onMouseEnter={() => setActive(i)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm ${i === active ? "bg-amber-50 text-amber-900" : ""}`}>
                <Icon className="h-4 w-4 text-amber-600" />
                <span className="font-medium">{label}</span>
                <span className="ml-auto truncate text-xs text-gray-400">{hint}</span>
                <ChevronRight className="h-3 w-3 text-gray-300" />
              </button>
            </li>
          ))}
          {!results.length && <li className="px-3 py-6 text-center text-sm text-gray-500">Nothing found</li>}
        </ul>
      </div>
    </div>
  );
}
