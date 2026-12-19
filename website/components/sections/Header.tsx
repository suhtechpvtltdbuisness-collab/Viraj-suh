"use client";

import T, { useT } from "@/components/T";
import { Button } from "@/components/ui/button";
import {
  DollarSign,
  MapPin,
  Menu,
  Phone,
  RefreshCw,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { trackPhoneClick } from "@/lib/analytics";
import { useBusiness, useSiteContent } from "@/components/SiteContent";

type NavItem = { name: string; href: string };

const navItems: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "Gold Check", href: "/#gold-check" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const tx = useT();
  const business = useBusiness();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { custom } = useSiteContent();
  const menu: NavItem[] = [
    ...navItems,
    ...custom.items.filter((i) => i.place === "own" && i.inMenu).map((i) => ({ name: i.title, href: `/p/${i.slug}` })),
  ];
  const [liveGoldPrice, setLiveGoldPrice] = useState("₹—");
  const [pricesLoading, setPricesLoading] = useState(false);

  const fetchLiveGoldPrice = async () => {
    setPricesLoading(true);
    try {
      const response = await fetch("/api/gold-rates", {
        cache: "no-store",
      });
      if (!response.ok) throw new Error("Failed to fetch gold prices");
      const data = await response.json();
      const pricePerGram24k =
        typeof data?.price_gram_24k === "number"
          ? data.price_gram_24k
          : typeof data?.price === "number"
            ? data.price / 31.1034768
            : null;

      if (pricePerGram24k) {
        setLiveGoldPrice(`₹${Math.round(pricePerGram24k).toLocaleString("en-IN")}`);
      }
    } catch (error) {
      if (process.env.NODE_ENV === "development") {
        console.error("Failed to fetch gold prices:", error);
      }
    } finally {
      setPricesLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveGoldPrice();
    const interval = window.setInterval(fetchLiveGoldPrice, 5 * 60 * 1000);
    return () => window.clearInterval(interval);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-yellow-200 bg-white/95 shadow-sm backdrop-blur-sm">
      <div className="bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-600 py-2 text-xs text-white sm:text-sm">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4">
          <div className="flex items-center gap-3 text-[11px] sm:text-sm">
            <a href={business.telHref} onClick={trackPhoneClick} className="flex items-center gap-1 hover:underline">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span><T>{business.phoneDisplay}</T></span>
            </a>
            <a
              href={business.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 hover:underline md:flex"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span><T>{"Lajpat Nagar, New Delhi"}</T></span>
            </a>
          </div>
          <div className="hidden items-center gap-2 text-xs sm:text-sm md:flex">
            <span className={pricesLoading ? "animate-pulse" : ""}><T>{"Gold rate today: "}</T><T>{liveGoldPrice}</T><T>{"/gram"}</T></span>
            <button
              type="button"
              onClick={fetchLiveGoldPrice}
              disabled={pricesLoading}
              aria-label={tx("Refresh live gold rate")}
              className="hover:scale-110 disabled:opacity-50"
            >
              <RefreshCw
                aria-hidden="true"
                className={`h-3 w-3 ${pricesLoading ? "animate-spin" : ""}`}
              />
            </button>
          </div>
        </div>
      </div>

      <nav aria-label={tx("Main navigation")} className="container mx-auto px-3 py-3 sm:px-4 sm:py-4">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2" onClick={closeMenu}>
            <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-yellow-500 shadow sm:h-14 sm:w-14">
              <Image
                src={tx("/images/viraj-jewellers-logo.jpg")}
                alt={tx("Viraj Jewellers logo")}
                fill
                sizes="56px"
                priority
                className="object-cover"
              />
            </div>
            <span className="hidden sm:block">
              <span className="block bg-gradient-to-r from-yellow-600 to-amber-600 bg-clip-text text-base font-bold text-transparent sm:text-lg"><T>{"Viraj Jewellers"}</T></span>
              <span className="block text-xs text-gray-600 sm:text-sm"><T>{"Gold evaluation in Delhi"}</T></span>
            </span>
          </Link>

          <div className="hidden items-center gap-5 md:flex lg:gap-7">
            {menu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-medium text-gray-700 transition-colors hover:text-yellow-700"
              >
                <T>{item.name}</T>
              </Link>
            ))}
            <Button asChild className="bg-gradient-to-r from-yellow-500 to-amber-600 text-white hover:from-yellow-600 hover:to-amber-700">
              <Link href="/services/sell-gold-lajpat-nagar">
                <DollarSign className="mr-2 h-4 w-4" aria-hidden="true" /><T>{"Sell Gold"}</T></Link>
            </Button>
          </div>

          <button
            type="button"
            className="rounded p-2 text-gray-700 hover:bg-yellow-50 md:hidden"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={tx(isMenuOpen ? "Close menu" : "Open menu")}
          >
            {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>

        {isMenuOpen && (
          <div id="mobile-navigation" className="mt-3 space-y-2 rounded-lg border border-yellow-200 bg-white p-3 shadow-lg md:hidden">
            <div className="rounded bg-yellow-50 p-3 text-sm text-gray-700"><T>{"Gold rate today: "}</T><strong><T>{liveGoldPrice}</T>/g</strong>
            </div>
            {menu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="block rounded px-2 py-3 font-medium text-gray-700 hover:bg-yellow-50 hover:text-yellow-700"
              >
                <T>{item.name}</T>
              </Link>
            ))}
            <Button asChild className="w-full bg-gradient-to-r from-yellow-500 to-amber-600 text-white">
              <Link href="/services/sell-gold-lajpat-nagar" onClick={closeMenu}>
                <DollarSign className="mr-2 h-4 w-4" aria-hidden="true" /><T>{"Sell Gold"}</T></Link>
            </Button>
          </div>
        )}
      </nav>
    </header>
  );
}
