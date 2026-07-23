import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import {
  BUSINESS_ADDRESS,
  BUSINESS_EMAIL,
  BUSINESS_HOURS,
  BUSINESS_MAP_URL,
  BUSINESS_PHONE_DISPLAY,
  telHref,
} from "@/lib/site-config";
import {
  MapPin,
  Clock,
  Award,
  CheckCircle,
  Phone,
  Shield,
  TrendingUp,
  Zap,
} from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: "Gold, Silver and Diamond Evaluation in Noida | Viraj Jewellers",
  description:
    "Noida service coverage is pending business confirmation. Contact Viraj Jewellers before relying on this page for a local visit or appointment.",
  path: "/locations/noida",
  noIndex: true,
});

export default function NoidaLocationPage() {
  const services = [
    {
      title: "Cash for Gold in Noida",
      description:
        "Ask about gold items, purity testing, rate source, documentation, and appointment availability in Noida.",
      icon: Award,
      link: "#cash-for-gold-noida",
    },
    {
      title: "Cash for Silver in Noida",
      description:
        "Ask whether silver articles, utensils, coins, or jewellery can be evaluated in your area.",
      icon: Shield,
      link: "#cash-for-silver-noida",
    },
    {
      title: "Diamond Buyers in Noida",
      description:
        "Ask about diamond evaluation, certificates, 4Cs documentation, and service availability.",
      icon: TrendingUp,
      link: "#diamond-buyers-noida",
    },
  ];

  const benefits = [
    "Ask for the current testing method",
    "Confirm payment methods before visiting",
    "Request a written rate calculation",
    "Confirm Noida coverage and appointment timing",
    "Ask which documents are required",
    "Review terms before deciding",
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-yellow-50 to-amber-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Cash for Gold, Silver & Diamond in Noida
          </h1>
          <p className="text-xl text-gray-700 mb-6 max-w-3xl">
            Noida coverage for gold, silver, and diamond evaluation must be
            confirmed with the team before you rely on this page for a visit.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={telHref}
              className="inline-flex items-center gap-2 bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-700 transition"
            >
              <Phone className="h-5 w-5" />
              Call: {BUSINESS_PHONE_DISPLAY}
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 border-2 border-yellow-600 text-yellow-700 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-50 transition"
            >
              Schedule Home Visit
            </a>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Our Services in Noida
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition"
              >
                <service.icon className="h-12 w-12 text-yellow-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-700 mb-4">{service.description}</p>
                <a
                  href={service.link}
                  className="text-yellow-600 font-semibold hover:text-yellow-700"
                >
                  Learn More →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cash for Gold in Noida - Detailed Section */}
      <section id="cash-for-gold-noida" className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Cash for Gold in Noida
          </h2>
          <div className="prose max-w-none text-gray-700 space-y-4">
            <p className="text-lg">
              <strong>Viraj Jewellers</strong> provides this informational
              service-area page for customers comparing <strong>Cash for Gold in
              Noida</strong>. Confirm current coverage, address, hours, and
              appointment availability before travelling.
            </p>
            <p>
              Ask whether old jewellery, broken ornaments, coins, or inherited
              items can be evaluated, which testing method is used, and how the
              result is recorded.
            </p>
            <div className="bg-yellow-50 border-l-4 border-yellow-600 p-6 my-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Why Choose Us for Cash for Gold in Noida
              </h3>
              <ul className="space-y-2">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p>
              Payment timing, method, documents, and verification steps must be
              confirmed with the team before proceeding.
            </p>
          </div>
        </div>
      </section>

      {/* Cash for Silver in Noida */}
      <section id="cash-for-silver-noida" className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Cash for Silver in Noida
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="prose max-w-none text-gray-700 space-y-4">
              <p>
                Viraj Jewellers provides information about{" "}
                <strong>Cash for Silver in Noida</strong>, helping customers
                how silver items may be evaluated and what information affects a
                transaction value.
              </p>
              <p>We buy all types of silver items including:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Silver jewelry and ornaments</li>
                <li>Silver coins and bars</li>
                <li>Silver utensils and articles</li>
                <li>Silver idols and decorative items</li>
                <li>Antique silver pieces</li>
              </ul>
              <p>
                Ask how weight, purity, the rate source, non-silver components,
                and deductions are handled before accepting an offer.
              </p>
            </div>
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Silver Selling Process
              </h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="bg-yellow-600 text-white rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Bring Your Silver
                    </h4>
                    <p className="text-gray-700 text-sm">
                      Visit our store or request doorstep service
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-yellow-600 text-white rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Purity Testing
                    </h4>
                    <p className="text-gray-700 text-sm">
                      Accurate weight and purity assessment
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-yellow-600 text-white rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Instant Payment
                    </h4>
                    <p className="text-gray-700 text-sm">
                      Receive cash, UPI, or bank transfer immediately
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diamond Buyers in Noida */}
      <section id="diamond-buyers-noida" className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Diamond Buyers in Noida
          </h2>
          <div className="prose max-w-none text-gray-700 space-y-4">
            <p className="text-lg">
              <strong>Viraj Jewellers</strong> is listed here as a service-area{" "}
              <strong>Diamond Buyer in Noida</strong>, offering customers a
              service page for customers asking about diamond jewellery
              evaluation. Confirm coverage and current terms with the team.
            </p>
            <div className="grid md:grid-cols-2 gap-8 my-8">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  We Purchase
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <span>Certified and non-certified diamonds</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <span>Solitaire rings and engagement rings</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <span>Bridal diamond jewelry sets</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <span>Loose diamonds of all sizes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <span>Inherited and antique diamond pieces</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Evaluation questions
                </h3>
                <p className="text-gray-700 mb-4">
                  Ask how the 4Cs, condition, documentation, and current market
                  demand are considered:
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li>
                    <strong>Cut:</strong> Quality and symmetry of diamond cut
                  </li>
                  <li>
                    <strong>Clarity:</strong> Internal and external
                    characteristics
                  </li>
                  <li>
                    <strong>Color:</strong> Diamond color grading scale
                  </li>
                  <li>
                    <strong>Carat:</strong> Precise weight measurement
                  </li>
                </ul>
              </div>
            </div>
            <p>
              Ask how the diamond&apos;s value is calculated from the 4Cs, condition,
              documentation, and current market demand, including any charges or
              deductions.
            </p>
            <p>
              Payment timing, method, and documentation depend on the agreed
              transaction and should be confirmed in advance.
            </p>
          </div>
        </div>
      </section>

      {/* Coverage Areas */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Service Coverage Across Noida
          </h2>
          <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl p-8">
            <p className="text-gray-700 text-center mb-6">
              We provide doorstep and in-store services across all major sectors
              and localities in Noida:
            </p>
            <div className="grid md:grid-cols-4 gap-4 text-center">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <p className="font-semibold text-gray-900">Sectors 1-62</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <p className="font-semibold text-gray-900">Greater Noida</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <p className="font-semibold text-gray-900">Noida Extension</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <p className="font-semibold text-gray-900">Noida Expressway</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-yellow-600 to-amber-600">
        <div className="mx-auto max-w-4xl px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Sell Your Gold, Silver, or Diamond in Noida?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Understand the valuation process and confirm current payment
            options with the team
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={telHref}
              className="inline-flex items-center gap-2 bg-white text-yellow-700 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition text-lg"
            >
              <Phone className="h-6 w-6" />
              Call: {BUSINESS_PHONE_DISPLAY}
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-yellow-700 transition text-lg"
            >
              <MapPin className="h-6 w-6" />
              Schedule Visit
            </a>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Visit Our Main Branch
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">
                    Address
                  </h3>
                  <p className="text-gray-700">
                    {BUSINESS_ADDRESS}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">
                    Business Hours
                  </h3>
                  <p className="text-gray-700">
                    {BUSINESS_HOURS}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">
                    Contact
                  </h3>
                  <p className="text-gray-700">
                    Phone: {BUSINESS_PHONE_DISPLAY}
                    <br />
                    Email: {BUSINESS_EMAIL}
                  </p>
                </div>
              </div>
            </div>
            <div className="h-96 rounded-xl overflow-hidden shadow-lg">
              <iframe
                src={`${BUSINESS_MAP_URL}&output=embed`}
                width="100%"
                height="100%"
                loading="lazy"
                style={{ border: 0 }}
                title="Map showing the Viraj Jewellers service location"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Related Links */}
      <section className="py-12 bg-white border-t">
        <div className="mx-auto max-w-6xl px-4">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            Related Services
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            <Link
              href="/services/cash-for-gold"
              className="text-yellow-600 hover:text-yellow-700 hover:underline"
            >
              Cash for Gold Delhi
            </Link>
            <Link
              href="/locations/lajpat-nagar"
              className="text-yellow-600 hover:text-yellow-700 hover:underline"
            >
              Cash for Gold Lajpat Nagar
            </Link>
            <Link
              href="/services/diamond-buyers"
              className="text-yellow-600 hover:text-yellow-700 hover:underline"
            >
              Diamond Buyers Delhi
            </Link>
            <Link
              href="/gold-rates-today"
              className="text-yellow-600 hover:text-yellow-700 hover:underline"
            >
              Gold Rates Today
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
