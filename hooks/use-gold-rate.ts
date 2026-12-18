"use client";

import { useEffect, useState } from "react";

/** Today's 24K price per gram (live or store rate); null until it loads. */
export function useGoldRate24k() {
  const [rate, setRate] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/gold-rates", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (typeof data?.price_gram_24k === "number") setRate(data.price_gram_24k);
      })
      .catch(() => {}); // The price field stays empty for manual entry.
  }, []);

  return rate;
}
