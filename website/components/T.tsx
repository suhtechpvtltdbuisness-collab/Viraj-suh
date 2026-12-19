"use client";

import type { ReactNode } from "react";
import { useSiteContent } from "@/components/SiteContent";
import { replaceText } from "@/lib/replace-text";

/** Returns the admin's replacement for a piece of page text or an image path. */
export function useT() {
  const { pages } = useSiteContent();
  return <V,>(value: V) => replaceText(pages.text, value);
}

/** Page text that can be changed from the admin panel. Anything but a string passes through. */
export default function T({ children }: { children?: ReactNode }) {
  const t = useT();
  return <>{t(children)}</>;
}
