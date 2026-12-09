import { NextResponse } from "next/server";
import { getGoldRates } from "@/lib/gold-rates";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const rates = await getGoldRates();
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
