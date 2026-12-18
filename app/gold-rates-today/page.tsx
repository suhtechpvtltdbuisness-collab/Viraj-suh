"use client";

import { Clock, RefreshCw, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface GoldRate {
  purity: string;
  price: string;
  priceNum: number;
}

export default function GoldRatesTodayPage() {
  const [rates, setRates] = useState<GoldRate[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [rateSource, setRateSource] = useState("Indian market rates");
  // Set after mount: the server's date can differ from the visitor's.
  const [today, setToday] = useState("");
  useEffect(() => {
    setToday(new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" }));
  }, []);

  // Fetch live gold prices from Gold-API in INR
  const fetchLiveGoldPrices = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/gold-rates", {
        method: "GET",
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch gold prices");
      }

      const data = await response.json();

      if (
        data &&
        (typeof data.price === "number" ||
          typeof data.price_gram_24k === "number")
      ) {
        // Fallback to ounce-to-gram conversion when gram price is not returned.
        const pricePerGram24k =
          typeof data.price_gram_24k === "number"
            ? data.price_gram_24k
            : data.price / 31.1034768;

        const pricePerGram22k =
          typeof data.price_gram_22k === "number"
            ? data.price_gram_22k
            : pricePerGram24k * (22 / 24);

        const pricePerGram18k =
          typeof data.price_gram_18k === "number"
            ? data.price_gram_18k
            : pricePerGram24k * (18 / 24);

        const newRates: GoldRate[] = [
          {
            purity: "24K",
            price: `₹${Math.round(pricePerGram24k).toLocaleString("en-IN")}`,
            priceNum: Math.round(pricePerGram24k),
          },
          {
            purity: "22K",
            price: `₹${Math.round(pricePerGram22k).toLocaleString("en-IN")}`,
            priceNum: Math.round(pricePerGram22k),
          },
          {
            purity: "18K",
            price: `₹${Math.round(pricePerGram18k).toLocaleString("en-IN")}`,
            priceNum: Math.round(pricePerGram18k),
          },
        ];
        if (typeof data.price_gram_14k === "number") {
          newRates.push({
            purity: "14K",
            price: `₹${data.price_gram_14k.toLocaleString("en-IN")}`,
            priceNum: data.price_gram_14k,
          });
        }
        setRateSource(
          data.source === "store"
            ? "Store rate • excl. GST"
            : data.source === "IBJA"
            ? `IBJA ${data.session ?? ""} rate${data.rateDate ? ` (${data.rateDate})` : ""} • excl. GST`
            : "International spot rate (IBJA unavailable)",
        );

        setRates(newRates);
        setLastUpdated(new Date());
      }
    } catch (error) {
      if (process.env.NODE_ENV === "development") {
        console.error("Failed to fetch gold prices:", error);
      }
      toast.error("Live rates are temporarily unavailable");
    } finally {
      setLoading(false);
    }
  };

  // Fetch prices on mount and set up auto-refresh
  useEffect(() => {
    fetchLiveGoldPrices();

    // Auto-refresh every 5 minutes
    const interval = setInterval(
      () => {
        fetchLiveGoldPrices();
      },
      5 * 60 * 1000,
    );

    return () => clearInterval(interval);
  }, []);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Gold Rates Today - Lajpat Nagar",
    description: "Live gold rate per gram for 24K/22K in Lajpat Nagar, Delhi",
    // Added after rates load: a render-time clock differs between server and browser.
    ...(lastUpdated && {
      dateModified: lastUpdated.toISOString(),
      temporalCoverage: lastUpdated.toISOString().split("T")[0],
    }),
    creator: { "@type": "Organization", name: "Viraj Jewellers" },
    about: {
      "@type": "Product",
      name: "Gold",
      offers: rates.map((r) => ({
        "@type": "Offer",
        price: r.priceNum,
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        description: `${r.purity} Gold per gram`,
      })),
    },
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50">
      <section className="mx-auto max-w-5xl px-4 py-12">
        <div className="bg-white rounded-2xl shadow-2xl border border-yellow-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-yellow-400 to-amber-500 p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-3">
                  <TrendingUp className="h-8 w-8" />
                  Gold Rates Today — Lajpat Nagar
                </h1>
                <p className="mt-2 text-amber-100 flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Updated:{" "}
                  {lastUpdated ? lastUpdated.toLocaleString("en-IN") : today}
                </p>
              </div>
              <button
                onClick={fetchLiveGoldPrices}
                disabled={loading}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full p-3 transition-all duration-300 hover:scale-110 disabled:opacity-50"
                title="Refresh prices"
              >
                <RefreshCw
                  className={`h-6 w-6 ${loading ? "animate-spin" : ""}`}
                />
              </button>
            </div>
          </div>

          {/* Live Indicator */}
          <div className="bg-green-50 border-b border-green-200 px-6 py-3">
            <div className="flex items-center justify-center gap-2">
              <span
                className={`inline-block w-2 h-2 rounded-full ${
                  loading ? "bg-yellow-500" : "bg-green-500"
                } animate-pulse`}
              ></span>
              <span className="text-sm font-medium text-green-700">
                {loading
                  ? "Updating live prices..."
                  : rateSource}
              </span>
            </div>
          </div>

          {/* Rates Grid */}
          <div className="p-6">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {rates.map((r) => (
                <div
                  key={r.purity}
                  className="relative rounded-xl border-2 border-amber-200 bg-gradient-to-br from-amber-50 to-yellow-50 p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  {/* Purity Badge */}
                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center px-2 py-1 rounded-full bg-amber-600 text-white text-xs font-bold">
                      {r.purity}
                    </span>
                  </div>

                  <p className="text-gray-900 font-bold text-lg mb-2">
                    {r.purity} Gold
                  </p>
                  <p className="text-amber-700 text-3xl font-bold mb-2">
                    {r.price}
                  </p>
                  <p className="text-gray-600 text-sm mb-2">per gram</p>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="/services/cash-for-gold"
                className="flex-1 text-center rounded-lg border-2 border-amber-600 px-6 py-4 font-bold text-amber-700 hover:bg-amber-50 transition-all duration-300 hover:scale-105"
              >
                💰 Compare the rate reference
              </a>
              <a
                href="/contact"
                className="flex-1 text-center rounded-lg bg-gradient-to-r from-yellow-500 to-amber-600 px-6 py-4 font-bold text-white hover:from-yellow-600 hover:to-amber-700 transition-all duration-300 hover:scale-105 shadow-lg"
              >
                🚀 Get Instant Cash Today
              </a>
            </div>

            {/* Additional Info */}
            <div className="mt-8 grid md:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <p className="text-blue-900 font-semibold mb-1">
                  ✓ XRF Testing
                </p>
                <p className="text-blue-700 text-sm">
                  On-spot purity verification
                </p>
              </div>
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <p className="text-green-900 font-semibold mb-1">
                  ✓ Instant Payment
                </p>
                <p className="text-green-700 text-sm">Cash/UPI/Bank transfer</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <p className="text-purple-900 font-semibold mb-1">
                  ✓ Rate basis to confirm
                </p>
                <p className="text-purple-700 text-sm">Market-linked pricing</p>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
              <p className="text-xs text-gray-600 text-center">
                {rateSource.startsWith("Store")
                  ? "Rates are set by the store"
                  : "Rates are IBJA (India Bullion and Jewellers Association) benchmark rates"}
                , excluding GST and making charges. Final rates determined after
                purity testing. Auto-refreshes every 5 minutes.
              </p>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
    </main>
  );
}
