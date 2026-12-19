"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { pageview } from "@/lib/analytics";

export default function PageViewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (pathname) {
      const query = searchParams?.toString();
      pageview(query ? `${pathname}?${query}` : pathname);
    }
  }, [pathname, searchParams]);

  return null;
}
