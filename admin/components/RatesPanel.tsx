"use client";

import { RefreshCw, Store, Wand2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useState, useTransition } from "react";
import { saveRates } from "@/app/(panel)/actions";
import type { GoldRatesResponse } from "../../backend/src/lib/gold-rates";
import type { ContentMap } from "../../website/shared/content";
import { formatValue, formatWhen } from "@/lib/leads";
import { useToast } from "./Toast";
import { useUnsavedGuard } from "./useUnsavedGuard";

const ROWS = [
  { key: "price24k", market: "price_gram_24k", label: "Gold 24K" },
  { key: "price22k", market: "price_gram_22k", label: "Gold 22K" },
  { key: "price18k", market: "price_gram_18k", label: "Gold 18K" },
  { key: "price14k", market: "price_gram_14k", label: "Gold 14K" },
  { key: "silver", market: "price_gram_silver", label: "Silver 999" },
] as const;

export default function RatesPanel({ saved, market }: { saved: ContentMap["rates"]; market: GoldRatesResponse | null }) {
  const toast = useToast();
  const router = useRouter();
  const [refreshing, startRefresh] = useTransition();
  const [form, setForm] = useState(saved);
  const [stored, setStored] = useState(saved);
  const [busy, setBusy] = useState(false);
  const [adjust, setAdjust] = useState(0);
  const [weight, setWeight] = useState(10);
  const dirty = JSON.stringify(form) !== JSON.stringify(stored);
  const live = stored.enabled && stored.price24k > 0;

  const fill = () => {
    if (!market) return;
    const next = { ...form };
    ROWS.forEach((r) => { next[r.key] = Math.round((market[r.market] ?? 0) * (1 + adjust / 100)); });
    setForm(next);
  };

  const save = useCallback(async () => {
    setBusy(true);
    const result = await saveRates(form);
    setBusy(false);
    if (!result.ok) return toast(result.error, true);
    setStored(form);
    toast(form.enabled ? "Store rates published (website can take up to 5 minutes)" : "Website is using live market rates");
  }, [form, toast]);

  useUnsavedGuard(dirty, busy, save);

  const shown24 = form.enabled && form.price24k ? form.price24k : market?.price_gram_24k ?? 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end gap-3">
        <div className="mr-auto">
          <h1 className="font-display text-3xl font-bold">Gold Rates</h1>
          <p className="text-sm text-gray-500">Per gram, excluding GST. The website is showing <strong className="text-amber-700">{live ? "your store rates" : "live market rates"}</strong>.</p>
        </div>
        <button className="btn-ghost" onClick={() => startRefresh(() => router.refresh())}>
          <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />Get latest market rate
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card overflow-hidden">
          <div className="gold-bar p-4 text-white">
            <h2 className="font-display text-xl font-bold drop-shadow">Market reference</h2>
            <p className="text-xs">{market ? `${market.source === "IBJA" ? `IBJA ${market.session ?? ""} ${market.rateDate ?? ""}` : "International spot"} · fetched ${formatWhen(market.fetchedAt)}` : "Unavailable right now"}</p>
          </div>
          <ul className="divide-y divide-amber-50">
            {ROWS.map((r) => (
              <li key={r.key} className="flex justify-between px-4 py-3">
                <span className="text-gray-600">{r.label}</span>
                <span className="font-bold">{formatValue(market?.[r.market], "money")}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="card p-5">
          <label className="flex cursor-pointer items-center justify-between gap-3">
            <span className="flex items-center gap-2 font-display text-xl font-bold"><Store className="h-5 w-5 text-amber-600" />Set my own rates</span>
            <input type="checkbox" className="peer sr-only" checked={form.enabled} onChange={(e) => setForm({ ...form, enabled: e.target.checked })} />
            <span className="relative h-6 w-11 shrink-0 rounded-full bg-gray-300 transition after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition peer-checked:bg-amber-500 peer-checked:after:translate-x-5 peer-focus-visible:ring-4 peer-focus-visible:ring-amber-200" />
          </label>
          <p className="mt-1 text-sm text-gray-500">Switch on, type your rates and press Save. Switch off to show market rates.</p>

          <div className="mt-4 flex items-end gap-2 rounded-xl bg-amber-50 p-3">
            <label className="flex-1 text-xs font-medium text-gray-600">Add or reduce % (optional)
              <input type="number" step="0.1" className="input mt-1" value={adjust} onChange={(e) => setAdjust(Number(e.target.value))} />
            </label>
            <button className="btn-ghost" onClick={fill} disabled={!market}><Wand2 className="h-4 w-4" />Copy market rate</button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {ROWS.map((r) => (
              <label key={r.key} className="text-sm font-medium">{r.label}
                <input type="number" min={0} className="input mt-1" value={form[r.key] || ""} placeholder="Auto"
                  onChange={(e) => setForm({ ...form, [r.key]: Number(e.target.value) })} />
              </label>
            ))}
          </div>
          <p className="mt-2 text-xs text-gray-400">Blank 22K, 18K and 14K are worked out from 24K. Blank silver is hidden.</p>
          <button className="btn-gold mt-4 w-full" disabled={!dirty || busy} onClick={save}>{busy ? "Saving…" : "Save"}</button>
        </section>
      </div>

      <section className="card p-5">
        <h2 className="font-display text-xl font-bold">Quick counter calculator</h2>
        <p className="text-sm text-gray-500">Pure-metal value for a weight, using the 24K rate above.</p>
        <label className="mt-3 block text-sm font-medium">Weight: <span className="gold-text text-lg font-bold">{weight} g</span>
          <input type="range" min={1} max={200} value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="mt-1 block w-full accent-amber-600" />
        </label>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[["24K", 0.999], ["22K", 0.916], ["18K", 0.75], ["14K", 0.585]].map(([label, purity]) => (
            <div key={label as string} className="rounded-xl bg-amber-50 p-3">
              <p className="text-xs text-gray-500">{label}</p>
              <p className="text-xl font-bold">{formatValue(shown24 * weight * (purity as number), "money")}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
