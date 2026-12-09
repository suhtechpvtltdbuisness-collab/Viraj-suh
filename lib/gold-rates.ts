// Indian market gold rates from IBJA (India Bullion and Jewellers Association).
// IBJA publishes the benchmark rates twice a day (AM and PM sessions) on
// Indian trading days. The rates exclude GST and making charges.
// If IBJA cannot be reached, we fall back to the international spot price
// and mark the response with source: "spot".

const IBJA_URL = "https://ibjarates.com/";
const SPOT_URL = "https://api.gold-api.com/price/XAU/INR";
const TROY_OUNCE_GRAMS = 31.1034768;
const CACHE_TTL_MS = 10 * 60 * 1000;
const FETCH_TIMEOUT_MS = 8000;

export type GoldRatesResponse = {
  source: "IBJA" | "spot";
  session: "AM" | "PM" | null;
  /** IBJA rate date as DD/MM/YYYY, when known. */
  rateDate: string | null;
  fetchedAt: string;
  currency: "INR";
  /** Per-gram prices in INR. */
  price_gram_24k: number; // 999
  price_gram_22k: number; // 916
  price_gram_18k: number; // 750
  price_gram_14k: number; // 585
  price_gram_10k: number; // 417, derived from 585
  price_gram_silver: number | null; // 999 silver
  /** % change of 24K vs the previous trading day's same session. */
  chp: number | null;
};

let cache: { data: GoldRatesResponse; expires: number } | null = null;

function readLabel(html: string, id: string): number | null {
  const match = html.match(new RegExp(`id="${id}"[^>]*>\\s*([\\d,]+)\\s*<`));
  if (!match) return null;
  const value = Number(match[1].replace(/,/g, ""));
  return Number.isFinite(value) && value > 0 ? value : null;
}

/** First row of the "Previous Dates Rate" table for a session. */
function readPreviousGold999(html: string, session: "AM" | "PM"): number | null {
  const pane = html.split(`id="tab-${session.toLowerCase()}"`)[1];
  if (!pane) return null;
  const match = pane.match(/data-label="Gold 999">\s*([\d,]+)\s*</);
  return match ? Number(match[1].replace(/,/g, "")) : null;
}

function readRateDate(html: string): string | null {
  // The daily PDF link carries the publish date, e.g. Pdf_8934_20261209124505751_...
  const match = html.match(/30DaysPdf\/Pdf_\d+_(\d{4})(\d{2})(\d{2})\d*_/);
  return match ? `${match[3]}/${match[2]}/${match[1]}` : null;
}

async function fetchWithTimeout(url: string, init?: RequestInit) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    return await fetch(url, { ...init, signal: controller.signal, cache: "no-store" });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchIbja(): Promise<GoldRatesResponse> {
  const res = await fetchWithTimeout(IBJA_URL, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; GoldRateFetcher/1.0)" },
  });
  if (!res.ok) throw new Error(`IBJA responded ${res.status}`);
  const html = await res.text();

  // Use the PM session when it has been published, otherwise AM.
  const session: "AM" | "PM" = readLabel(html, "lblGold999_PM") ? "PM" : "AM";
  const per10g = (purity: string) => readLabel(html, `lblGold${purity}_${session}`);

  const g999 = per10g("999");
  const g916 = per10g("916");
  const g750 = per10g("750");
  const g585 = per10g("585");
  if (!g999 || !g916 || !g750 || !g585) {
    throw new Error("IBJA page format changed: gold rates not found");
  }

  // Silver is published per kg.
  const silverPerKg = readLabel(html, `lblSilver999_${session}`);
  const prev999 = readPreviousGold999(html, session);
  const chp = prev999 ? ((g999 - prev999) / prev999) * 100 : null;

  return {
    source: "IBJA",
    session,
    rateDate: readRateDate(html),
    fetchedAt: new Date().toISOString(),
    currency: "INR",
    price_gram_24k: Math.round(g999 / 10),
    price_gram_22k: Math.round(g916 / 10),
    price_gram_18k: Math.round(g750 / 10),
    price_gram_14k: Math.round(g585 / 10),
    price_gram_10k: Math.round((g585 / 10) * (417 / 585)),
    price_gram_silver: silverPerKg ? Math.round(silverPerKg / 1000) : null,
    chp: chp === null ? null : Math.round(chp * 100) / 100,
  };
}

async function fetchSpot(): Promise<GoldRatesResponse> {
  const res = await fetchWithTimeout(SPOT_URL);
  if (!res.ok) throw new Error(`Spot API responded ${res.status}`);
  const data = await res.json();
  if (typeof data?.price !== "number") throw new Error("Spot API returned no price");
  const g24 = data.price / TROY_OUNCE_GRAMS;
  return {
    source: "spot",
    session: null,
    rateDate: null,
    fetchedAt: new Date().toISOString(),
    currency: "INR",
    price_gram_24k: Math.round(g24),
    price_gram_22k: Math.round(g24 * 0.916),
    price_gram_18k: Math.round(g24 * 0.75),
    price_gram_14k: Math.round(g24 * 0.585),
    price_gram_10k: Math.round(g24 * 0.417),
    price_gram_silver: null,
    chp: null,
  };
}

export async function getGoldRates(): Promise<GoldRatesResponse> {
  if (cache && cache.expires > Date.now()) return cache.data;

  let data: GoldRatesResponse;
  try {
    data = await fetchIbja();
  } catch (ibjaError) {
    if (process.env.NODE_ENV === "development") {
      console.error("IBJA fetch failed, using spot fallback:", ibjaError);
    }
    // Prefer a stale IBJA rate over a spot rate.
    if (cache?.data.source === "IBJA") return cache.data;
    data = await fetchSpot();
  }

  cache = { data, expires: Date.now() + CACHE_TTL_MS };
  return data;
}
