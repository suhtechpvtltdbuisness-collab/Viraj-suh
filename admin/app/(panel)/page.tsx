import { ArrowRight, CalendarClock, Image as ImageIcon, IndianRupee, MessageCircle, FilePlus2, Type } from "lucide-react";
import Link from "next/link";
import { CountUp, TrendChart } from "@/components/Dashboard";
import { requireAuth } from "@/lib/auth";
import { listLeads } from "@/lib/lead-store";
import { formatValue, formatWhen, LEAD_KEYS, LEAD_TYPES, whatsappNumber } from "@/lib/leads";
import { currentRates } from "@/lib/rates";

const dayKey = (date: Date) => date.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

export default async function DashboardPage() {
  await requireAuth();
  const [lists, rates] = await Promise.all([
    Promise.all(LEAD_KEYS.map((type) => listLeads(type))),
    currentRates(),
  ]);
  const byType = LEAD_KEYS.map((type, i) => ({ type, def: LEAD_TYPES[type], leads: lists[i] }));
  const all = byType.flatMap(({ type, def, leads }) => leads.map((lead) => ({ ...lead, type, def })));
  const today = dayKey(new Date());

  const days = Array.from({ length: 14 }, (_, i) => {
    const date = new Date(Date.now() - (13 - i) * 86_400_000);
    const key = dayKey(date);
    const parts = byType
      .map(({ def, leads }) => ({ name: def.label, n: leads.filter((l) => l.createdAt && dayKey(new Date(l.createdAt)) === key).length }))
      .filter((p) => p.n);
    return {
      label: date.toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" }),
      total: parts.reduce((sum, p) => sum + p.n, 0),
      parts: parts.map((p) => `${p.n} ${p.name}`).join(", "),
    };
  });

  const visits = byType
    .find((t) => t.type === "doorstep")!
    .leads.filter((l) => String(l.data.preferredDate) >= today && !["completed", "cancelled", "visited"].includes(l.status))
    .sort((a, b) => `${a.data.preferredDate} ${a.data.preferredTime}`.localeCompare(`${b.data.preferredDate} ${b.data.preferredTime}`))
    .slice(0, 5);
  const recent = [...all].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 7);
  const waiting = all.filter((l) => l.status === l.def.statuses[0] && l.type !== "checks").length;

  return (
    <div className="space-y-6">
      <div className="animate-rise">
        <h1 className="font-display text-3xl font-bold">Namaste <span className="gold-text">🙏</span></h1>
        <p className="text-gray-600">
          {waiting ? `${waiting} customer ${waiting === 1 ? "request is" : "requests are"} waiting for a follow-up.` : "No customer requests are waiting."}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { href: "/rates", icon: IndianRupee, label: "Change gold rate" },
          { href: "/page-text", icon: Type, label: "Change website text" },
          { href: "/page-text?tab=photos", icon: ImageIcon, label: "Change photos" },
          { href: "/content/custom", icon: FilePlus2, label: "Add new page" },
        ].map(({ href, icon: Icon, label }) => (
          <Link key={href} href={href} className="card flex items-center gap-3 p-4 font-semibold transition hover:border-amber-300 hover:shadow-md">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700"><Icon className="h-5 w-5" /></span>
            {label}
          </Link>
        ))}
      </div>

      <Link href="/rates" className="gold-bar flex flex-wrap items-center gap-x-8 gap-y-2 rounded-2xl p-5 text-white shadow-lg shadow-amber-200">
        <span className="flex items-center gap-2 font-semibold">
          <IndianRupee className="h-5 w-5" />
          {rates ? (rates.store ? "Store rates (manual)" : "Live market rates") : "Rates unavailable right now"}
        </span>
        {rates?.items.map((r) => (
          <span key={r.label}>
            <span className="block text-xs text-amber-50">{r.label} / gram</span>
            <span className="text-xl font-bold drop-shadow">{formatValue(r.value, "money")}</span>
          </span>
        ))}
        <ArrowRight className="ml-auto h-5 w-5" />
      </Link>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
        {byType.map(({ type, def, leads }, i) => {
          const open = leads.filter((l) => l.status === def.statuses[0]).length;
          return (
            <Link key={type} href={`/leads/${type}`} style={{ animationDelay: `${i * 60}ms` }}
              className="card group animate-rise p-4 transition hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg">
              <p className="text-sm text-gray-500">{def.label}</p>
              <p className="mt-1 font-display text-4xl font-bold text-gray-900"><CountUp value={leads.length} /></p>
              <p className="mt-1 text-xs font-semibold text-amber-700">{open} {type === "checks" ? "to follow up" : def.statuses[0]}</p>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="card p-5 lg:col-span-2">
          <h2 className="mb-3 font-display text-xl font-bold">Recent activity</h2>
          {!recent.length && <p className="text-sm text-gray-500">Submissions from the website forms will appear here.</p>}
          <ul className="divide-y divide-amber-50">
            {recent.map((l) => (
              <li key={l.id} className="flex items-center gap-3 py-2.5">
                <Link href={`/leads/${l.type}?open=${l.id}`} className="min-w-0 flex-1 hover:text-amber-700">
                  <p className="truncate font-medium">{l.data[l.def.nameKey]}</p>
                  <p className="text-xs text-gray-500">{l.def.single} · {formatWhen(l.createdAt)}</p>
                </Link>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold capitalize text-amber-800">{l.status}</span>
                <a href={`https://wa.me/${whatsappNumber(String(l.data[l.def.phoneKey]))}`} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${l.data[l.def.nameKey]}`} className="btn-ghost px-2">
                  <MessageCircle className="h-4 w-4 text-green-600" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="card p-5">
          <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-bold"><CalendarClock className="h-5 w-5 text-amber-600" />Upcoming visits</h2>
          {!visits.length && <p className="text-sm text-gray-500">No doorstep visits scheduled.</p>}
          <ul className="space-y-3">
            {visits.map((v) => (
              <li key={v.id} className="rounded-xl bg-amber-50 p-3">
                <Link href={`/leads/doorstep?open=${v.id}`} className="block">
                  <p className="font-semibold">{v.data.customerName}</p>
                  <p className="text-sm text-gray-600">{v.data.preferredDate === today ? "Today" : formatValue(v.data.preferredDate, "date")} · {v.data.preferredTime}</p>
                  <p className="truncate text-xs text-gray-500">{v.data.address}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="card p-5">
        <h2 className="mb-1 font-display text-xl font-bold">Last 14 days</h2>
        <TrendChart days={days} />
      </section>
    </div>
  );
}
