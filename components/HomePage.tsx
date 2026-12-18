"use client";

import Hero from "@/components/sections/Hero";
import Banner from "@/components/sections/Banner";
import { scrollToSection } from "@/lib/utils";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useBusiness } from "@/components/SiteContent";

const About = dynamic(() => import("@/components/sections/About"));
const Contact = dynamic(() => import("@/components/sections/Contact"));
const DoorStepService = dynamic(() => import("@/components/sections/DoorStepService"));
const GoldCheck = dynamic(() => import("@/components/sections/GoldCheck"));
const LoanCalculatorPage = dynamic(() => import("@/components/sections/Loan"));
const SellGoldPage = dynamic(() => import("@/components/sections/SellGold"));
const Services = dynamic(() => import("@/components/sections/Services"));
const Testimonials = dynamic(() => import("@/components/sections/Testimonials"));

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0);
  const business = useBusiness();

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    (window as Window & { scrollToSection?: typeof scrollToSection }).scrollToSection = scrollToSection;
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      <Hero scrollY={scrollY} />
      <Banner />
      <section className="mx-auto max-w-5xl px-4 py-10" aria-labelledby="local-service-heading">
        <h2 id="local-service-heading" className="text-3xl font-bold text-gray-900">
          Gold Evaluation in Lajpat Nagar, Delhi
        </h2>
        <p className="mt-3 text-lg text-gray-700">
          Understand how gold purity, weight, rate source, and payment method
          affect an evaluation. Contact the Viraj Jewellers team to confirm
          current details before visiting.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="/services/cash-for-gold" className="rounded bg-yellow-600 px-5 py-3 font-medium text-white hover:bg-yellow-700">
            Cash for Gold Service
          </a>
          <a href="/best-gold-buyer-lajpat-nagar" className="rounded border border-yellow-600 px-5 py-3 font-medium hover:bg-yellow-50">
            How to Choose a Buyer
          </a>
          <a href="/gold-rates-today" className="rounded border px-5 py-3 hover:bg-gray-50">
            Gold Rates Today
          </a>
          <a href="/blog/cash-for-gold-lajpat-nagar-delhi-guide" className="rounded border px-5 py-3 hover:bg-gray-50">
            Gold-Selling Guide
          </a>
        </div>
      </section>
      <section id="gold-check"><GoldCheck /></section>
      <section id="doorstep-service"><DoorStepService /></section>
      <section id="loan-calculator"><LoanCalculatorPage /></section>
      <section id="sell-gold"><SellGoldPage /></section>
      <section id="services"><Services /></section>
      <section id="about"><About /></section>
      <section id="testimonials"><Testimonials /></section>
      <section id="contact"><Contact /></section>
      <section className="mx-auto max-w-5xl px-4 pb-8" aria-labelledby="map-heading">
        <h2 id="map-heading" className="sr-only">Find Viraj Jewellers</h2>
        <div className="h-80 w-full overflow-hidden rounded border">
          <iframe
            src={business.mapEmbedUrl}
            width="100%"
            height="100%"
            loading="lazy"
            title="Map showing Viraj Jewellers in Lajpat Nagar"
            style={{ border: 0 }}
          />
        </div>
      </section>
    </div>
  );
}
