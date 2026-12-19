import T from "@/components/T";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { getBusiness } from "@/lib/business";
import { directionsUrl } from "@/lib/maps";

const serviceLinks = [
  { name: "All services", href: "/services" },
  { name: "Cash for Gold", href: "/services/cash-for-gold" },
  { name: "Sell Gold in Lajpat Nagar", href: "/services/sell-gold-lajpat-nagar" },
  { name: "Sell Silver", href: "/services/instant-cash-silver" },
  { name: "Diamond Buyers", href: "/services/diamond-buyers" },
  { name: "Gold Rates Today", href: "/gold-rates-today" },
  { name: "Doorstep Service", href: "/#doorstep-service" },
];

const policyLinks = [
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms & Conditions", href: "/terms-and-conditions" },
  { name: "Cash for Gold Agreement", href: "/cash-for-gold-agreement" },
  { name: "Refund Policy", href: "/refund-policy" },
];

export default async function Footer() {
  const business = await getBusiness();
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-10 md:grid-cols-3 lg:grid-cols-4">
          <div className="space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 text-xl font-bold text-white">
                V
              </span>
              <span>
                <span className="block text-2xl font-bold text-white"><T>{"Viraj Jewellers"}</T></span>
                <span className="text-sm text-amber-200"><T>{"Gold evaluation in Delhi"}</T></span>
              </span>
            </Link>
            <p className="leading-relaxed text-gray-300"><T>{"Learn about gold, silver, and diamond evaluation and contact the Viraj Jewellers team for the next step."}</T></p>
          </div>

          <div>
            <h2 className="mb-5 text-lg font-bold text-amber-300"><T>{"Services"}</T></h2>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link className="text-gray-300 transition-colors hover:text-amber-300" href={link.href}>
                    <T>{link.name}</T>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-5 text-lg font-bold text-amber-300"><T>{"Information"}</T></h2>
            <ul className="space-y-3">
              <li><Link className="text-gray-300 hover:text-amber-300" href="/about"><T>{"About us"}</T></Link></li>
              <li><Link className="text-gray-300 hover:text-amber-300" href="/faq"><T>{"FAQs"}</T></Link></li>
              <li><Link className="text-gray-300 hover:text-amber-300" href="/blog"><T>{"Gold-selling guides"}</T></Link></li>
              <li><Link className="text-gray-300 hover:text-amber-300" href="/contact"><T>{"Contact and directions"}</T></Link></li>
              {policyLinks.map((link) => (
                <li key={link.href}><Link className="text-gray-300 hover:text-amber-300" href={link.href}><T>{link.name}</T></Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-5 text-lg font-bold text-amber-300"><T>{"Contact"}</T></h2>
            <address className="space-y-4 not-italic text-gray-300">
              <p className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-amber-500" aria-hidden="true" />
                <span><T>{business.address}</T></span>
              </p>
              {business.branches.map((branch, i) => (
                <p key={i} className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-amber-500" aria-hidden="true" />
                  <a href={directionsUrl(branch)} target="_blank" rel="noopener noreferrer" className="hover:text-amber-300">
                    <strong className="block text-white">{branch.title}</strong>{branch.address}
                    {branch.phone && <span className="block">{branch.phone}</span>}
                  </a>
                </p>
              ))}
              <p className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-amber-500" aria-hidden="true" />
                <a href={business.telHref} className="hover:text-amber-300"><T>{business.phoneDisplay}</T></a>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-amber-500" aria-hidden="true" />
                <a href={business.mailHref} className="break-all hover:text-amber-300"><T>{business.email}</T></a>
              </p>
              <p className="flex items-start gap-3">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-amber-500" aria-hidden="true" />
                <span><T>{business.hours}</T></span>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-6 border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()}<T>{" Viraj Jewellers. All rights reserved."}</T></p>
          <p className="mt-2"><T>{"Please confirm rates, documents, and payment options with the team before visiting."}</T></p>
        </div>
      </div>
    </footer>
  );
}
