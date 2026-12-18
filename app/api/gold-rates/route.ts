import { NextResponse } from "next/server";
import { getContent } from "@/lib/content";
import { getGoldRates, type GoldRatesResponse } from "@/lib/gold-rates";

export const dynamic = "force-dynamic";

/** Rates typed into the admin panel replace the live feed while enabled. */
async function getStoreRates(): Promise<GoldRatesResponse | null> {
  const rates = await getContent("rates");
  if (!rates.enabled || !(rates.price24k > 0)) return null;

  const derive = (saved: number, ratio: number) =>
    saved > 0 ? saved : Math.round(rates.price24k * ratio);

  return {
    source: "store",
    session: null,
    rateDate: null,
    fetchedAt: new Date().toISOString(),
    currency: "INR",
    price_gram_24k: rates.price24k,
    price_gram_22k: derive(rates.price22k, 0.916),
    price_gram_18k: derive(rates.price18k, 0.75),
    price_gram_14k: derive(rates.price14k, 0.585),
    price_gram_10k: Math.round(rates.price24k * 0.417),
    price_gram_silver: rates.silver > 0 ? rates.silver : null,
    chp: null,
  };
}

export async function GET() {
  try {
    const rates = (await getStoreRates()) ?? (await getGoldRates());
    return NextResponse.json(rates, {
      headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" },
    });
  } catch {
    return NextResponse.json(
      { error: "Gold rates are temporarily unavailable" },
      { status: 503 },
    );
  }
}
