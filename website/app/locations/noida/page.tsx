import T from "@/components/T";
import { getT } from "@/lib/text";
import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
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
import { getBusiness } from "@/lib/business";

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return pageMetadata({
  title: tx("Gold, Silver and Diamond Evaluation in Noida | Viraj Jewellers"),
  description:
    tx("Noida service coverage is pending business confirmation. Contact Viraj Jewellers before relying on this page for a local visit or appointment."),
  path: "/locations/noida",
  noIndex: true,
});
}

export default async function NoidaLocationPage() {
  const tx = await getT();
  const business = await getBusiness();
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
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"><T>{"Cash for Gold, Silver & Diamond in Noida"}</T></h1>
          <p className="text-xl text-gray-700 mb-6 max-w-3xl"><T>{"Noida coverage for gold, silver, and diamond evaluation must be confirmed with the team before you rely on this page for a visit."}</T></p>
          <div className="flex flex-wrap gap-4">
            <a
              href={business.telHref}
              className="inline-flex items-center gap-2 bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-700 transition"
            >
              <Phone className="h-5 w-5" /><T>{"Call: "}</T><T>{business.phoneDisplay}</T>
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 border-2 border-yellow-600 text-yellow-700 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-50 transition"
            ><T>{"Schedule Home Visit"}</T></a>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center"><T>{"Our Services in Noida"}</T></h2>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition"
              >
                <service.icon className="h-12 w-12 text-yellow-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  <T>{service.title}</T>
                </h3>
                <p className="text-gray-700 mb-4"><T>{service.description}</T></p>
                <a
                  href={service.link}
                  className="text-yellow-600 font-semibold hover:text-yellow-700"
                ><T>{"Learn More →"}</T></a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cash for Gold in Noida - Detailed Section */}
      <section id="cash-for-gold-noida" className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6"><T>{"Cash for Gold in Noida"}</T></h2>
          <div className="prose max-w-none text-gray-700 space-y-4">
            <p className="text-lg">
              <strong><T>{"Viraj Jewellers"}</T></strong><T>{" provides this informational service-area page for customers comparing "}</T><strong><T>{"Cash for Gold in Noida"}</T></strong><T>{". Confirm current coverage, address, hours, and appointment availability before travelling."}</T></p>
            <p><T>{"Ask whether old jewellery, broken ornaments, coins, or inherited items can be evaluated, which testing method is used, and how the result is recorded."}</T></p>
            <div className="bg-yellow-50 border-l-4 border-yellow-600 p-6 my-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4"><T>{"Why Choose Us for Cash for Gold in Noida"}</T></h3>
              <ul className="space-y-2">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <span><T>{benefit}</T></span>
                  </li>
                ))}
              </ul>
            </div>
            <p><T>{"Payment timing, method, documents, and verification steps must be confirmed with the team before proceeding."}</T></p>
          </div>
        </div>
      </section>

      {/* Cash for Silver in Noida */}
      <section id="cash-for-silver-noida" className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6"><T>{"Cash for Silver in Noida"}</T></h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="prose max-w-none text-gray-700 space-y-4">
              <p><T>{"Viraj Jewellers provides information about"}</T>{" "}
                <strong><T>{"Cash for Silver in Noida"}</T></strong><T>{", helping customers how silver items may be evaluated and what information affects a transaction value."}</T></p>
              <p><T>{"We buy all types of silver items including:"}</T></p>
              <ul className="list-disc pl-6 space-y-2">
                <li><T>{"Silver jewelry and ornaments"}</T></li>
                <li><T>{"Silver coins and bars"}</T></li>
                <li><T>{"Silver utensils and articles"}</T></li>
                <li><T>{"Silver idols and decorative items"}</T></li>
                <li><T>{"Antique silver pieces"}</T></li>
              </ul>
              <p><T>{"Ask how weight, purity, the rate source, non-silver components, and deductions are handled before accepting an offer."}</T></p>
            </div>
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6"><T>{"Silver Selling Process"}</T></h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="bg-yellow-600 text-white rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1"><T>{"Bring Your Silver"}</T></h4>
                    <p className="text-gray-700 text-sm"><T>{"Visit our store or request doorstep service"}</T></p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-yellow-600 text-white rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1"><T>{"Purity Testing"}</T></h4>
                    <p className="text-gray-700 text-sm"><T>{"Accurate weight and purity assessment"}</T></p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-yellow-600 text-white rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1"><T>{"Instant Payment"}</T></h4>
                    <p className="text-gray-700 text-sm"><T>{"Receive cash, UPI, or bank transfer immediately"}</T></p>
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
          <h2 className="text-3xl font-bold text-gray-900 mb-6"><T>{"Diamond Buyers in Noida"}</T></h2>
          <div className="prose max-w-none text-gray-700 space-y-4">
            <p className="text-lg">
              <strong><T>{"Viraj Jewellers"}</T></strong><T>{" is listed here as a service-area"}</T>{" "}
              <strong><T>{"Diamond Buyer in Noida"}</T></strong><T>{", offering customers a service page for customers asking about diamond jewellery evaluation. Confirm coverage and current terms with the team."}</T></p>
            <div className="grid md:grid-cols-2 gap-8 my-8">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4"><T>{"We Purchase"}</T></h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <span><T>{"Certified and non-certified diamonds"}</T></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <span><T>{"Solitaire rings and engagement rings"}</T></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <span><T>{"Bridal diamond jewelry sets"}</T></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <span><T>{"Loose diamonds of all sizes"}</T></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <span><T>{"Inherited and antique diamond pieces"}</T></span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4"><T>{"Evaluation questions"}</T></h3>
                <p className="text-gray-700 mb-4"><T>{"Ask how the 4Cs, condition, documentation, and current market demand are considered:"}</T></p>
                <ul className="space-y-2 text-gray-700">
                  <li>
                    <strong><T>{"Cut:"}</T></strong><T>{" Quality and symmetry of diamond cut"}</T></li>
                  <li>
                    <strong><T>{"Clarity:"}</T></strong><T>{" Internal and external characteristics"}</T></li>
                  <li>
                    <strong><T>{"Color:"}</T></strong><T>{" Diamond color grading scale"}</T></li>
                  <li>
                    <strong><T>{"Carat:"}</T></strong><T>{" Precise weight measurement"}</T></li>
                </ul>
              </div>
            </div>
            <p><T>{"Ask how the diamond's value is calculated from the 4Cs, condition, documentation, and current market demand, including any charges or deductions."}</T></p>
            <p><T>{"Payment timing, method, and documentation depend on the agreed transaction and should be confirmed in advance."}</T></p>
          </div>
        </div>
      </section>

      {/* Coverage Areas */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center"><T>{"Service Coverage Across Noida"}</T></h2>
          <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl p-8">
            <p className="text-gray-700 text-center mb-6"><T>{"We provide doorstep and in-store services across all major sectors and localities in Noida:"}</T></p>
            <div className="grid md:grid-cols-4 gap-4 text-center">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <p className="font-semibold text-gray-900"><T>{"Sectors 1-62"}</T></p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <p className="font-semibold text-gray-900"><T>{"Greater Noida"}</T></p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <p className="font-semibold text-gray-900"><T>{"Noida Extension"}</T></p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <p className="font-semibold text-gray-900"><T>{"Noida Expressway"}</T></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-yellow-600 to-amber-600">
        <div className="mx-auto max-w-4xl px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4"><T>{"Ready to Sell Your Gold, Silver, or Diamond in Noida?"}</T></h2>
          <p className="text-xl mb-8 opacity-90"><T>{"Understand the valuation process and confirm current payment options with the team"}</T></p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={business.telHref}
              className="inline-flex items-center gap-2 bg-white text-yellow-700 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition text-lg"
            >
              <Phone className="h-6 w-6" /><T>{"Call: "}</T><T>{business.phoneDisplay}</T>
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-yellow-700 transition text-lg"
            >
              <MapPin className="h-6 w-6" /><T>{"Schedule Visit"}</T></a>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center"><T>{"Visit Our Main Branch"}</T></h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2"><T>{"Address"}</T></h3>
                  <p className="text-gray-700">
                    <T>{business.address}</T>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2"><T>{"Business Hours"}</T></h3>
                  <p className="text-gray-700">
                    <T>{business.hours}</T>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2"><T>{"Contact"}</T></h3>
                  <p className="text-gray-700"><T>{"Phone: "}</T><T>{business.phoneDisplay}</T>
                    <br /><T>{"Email: "}</T><T>{business.email}</T>
                  </p>
                </div>
              </div>
            </div>
            <div className="h-96 rounded-xl overflow-hidden shadow-lg">
              <iframe
                src={business.mapEmbedUrl}
                width="100%"
                height="100%"
                loading="lazy"
                style={{ border: 0 }}
                title={tx("Map showing the Viraj Jewellers service location")}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Related Links */}
      <section className="py-12 bg-white border-t">
        <div className="mx-auto max-w-6xl px-4">
          <h3 className="text-xl font-bold text-gray-900 mb-6"><T>{"Related Services"}</T></h3>
          <div className="grid md:grid-cols-4 gap-4">
            <Link
              href="/services/cash-for-gold"
              className="text-yellow-600 hover:text-yellow-700 hover:underline"
            ><T>{"Cash for Gold Delhi"}</T></Link>
            <Link
              href="/locations/lajpat-nagar"
              className="text-yellow-600 hover:text-yellow-700 hover:underline"
            ><T>{"Cash for Gold Lajpat Nagar"}</T></Link>
            <Link
              href="/services/diamond-buyers"
              className="text-yellow-600 hover:text-yellow-700 hover:underline"
            ><T>{"Diamond Buyers Delhi"}</T></Link>
            <Link
              href="/gold-rates-today"
              className="text-yellow-600 hover:text-yellow-700 hover:underline"
            ><T>{"Gold Rates Today"}</T></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
