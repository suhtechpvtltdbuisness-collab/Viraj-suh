"use client";

import { createContext, useContext, type ReactNode } from "react";
import { CONTENT_DEFAULTS, type ContentMap } from "@/shared/content";

type SiteContent = Pick<
  ContentMap,
  "business" | "banners" | "services" | "about" | "homeChecklist" | "pages" | "custom"
>;

const Context = createContext<SiteContent>(CONTENT_DEFAULTS);

export function SiteContentProvider({ value, children }: { value: SiteContent; children: ReactNode }) {
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export const useSiteContent = () => useContext(Context);

export function useBusiness() {
  const { business } = useContext(Context);
  return {
    ...business,
    telHref: `tel:${business.phone}`,
    mailHref: `mailto:${business.email}`,
  };
}
