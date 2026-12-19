import type { GoldRatesResponse } from "../../backend/src/lib/gold-rates";
import { CONTENT_DEFAULTS } from "../../website/shared/content";
import { api, savedContent } from "./api";

export async function savedRates() {
  const { data } = await savedContent<Partial<typeof CONTENT_DEFAULTS.rates>>("rates");
  return { ...CONTENT_DEFAULTS.rates, ...data };
}

export async function marketRates() {
  return api<GoldRatesResponse | null>("/market-rates").catch(() => null);
}

/** What visitors currently see on the website. */
export async function currentRates() {
  const [saved, market] = await Promise.all([savedRates(), marketRates()]);
  const store = saved.enabled && saved.price24k > 0;
  if (!store && !market) return null;
  const price24 = store ? saved.price24k : market!.price_gram_24k;
  const price22 = store ? saved.price22k || Math.round(price24 * 0.916) : market!.price_gram_22k;
  const price18 = store ? saved.price18k || Math.round(price24 * 0.75) : market!.price_gram_18k;
  return {
    store,
    items: [{ label: "24K", value: price24 }, { label: "22K", value: price22 }, { label: "18K", value: price18 }],
  };
}
