import T from "@/components/T";
import { getT } from "@/lib/text";
import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import {
  MapPin,
  Clock,
  Phone,
  CheckCircle,
  Award,
  Shield,
  TrendingUp,
} from "lucide-react";
import { getBusiness } from "@/lib/business";

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return pageMetadata({
  title: tx("Diamond Buyers in Delhi | Expert Valuation | Viraj Jewellers"),
  description:
    tx("Understand diamond valuation, certification, the 4Cs, documents, and secure payment before requesting an evaluation in Delhi."),
  path: "/services/diamond-buyers",
});
}

export default async function DiamondBuyersPage() {
  const tx = await getT();
  const business = await getBusiness();
  const benefits = [
    "Evaluation explained using the 4Cs",
    "Bring certificates and purchase documents if available",
    "Ask about payment methods and timing",
    "Discuss privacy and transaction documentation",
    "Compare more than one written valuation",
    "Confirm the current service and KYC process",
  ];

  const diamondTypes = [
    {
      title: "Certified Diamonds",
      description: "Diamonds with available grading reports or purchase documentation",
      icon: Award,
    },
    {
      title: "Solitaire Rings",
      description: "Engagement rings and solitaire diamond jewelry",
      icon: TrendingUp,
    },
    {
      title: "Loose Diamonds",
      description: "Unset diamonds of all sizes and qualities",
      icon: Shield,
    },
  ];

  const faqs = [
    {
      question: "How do you evaluate diamonds?",
      answer:
        "Ask how the 4Cs - Cut, Clarity, Color, and Carat weight - plus condition, documentation, and market demand are considered. Request an explanation of the calculation.",
    },
    {
      question: "Do you buy non-certified diamonds?",
      answer:
        "Ask whether both certified and non-certified diamonds can be evaluated, what documentation is useful, and how the absence of a third-party report affects the calculation.",
    },
    {
      question: "What documents do I need to sell diamonds in Delhi?",
      answer:
        "Confirm which identity documents are required. Bring certificates, purchase bills, and grading reports if available, and ask whether an item can be reviewed without them.",
    },
    {
      question: "How is the payment processed?",
      answer:
        "Confirm the payment methods, timing, applicable limits, and transaction documentation before approving a diamond valuation.",
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"><T>{"Diamond Buyers in Delhi"}</T></h1>
          <p className="text-xl text-gray-700 mb-6 max-w-3xl">
            <strong><T>{"Viraj Jewellers"}</T></strong><T>{" provides information about diamond evaluation, the 4Cs, documentation, and questions to ask before a transaction. Confirm current service availability with the team."}</T></p>
          <div className="flex flex-wrap gap-4">
            <a
              href={business.telHref}
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              <Phone className="h-5 w-5" /><T>{"Call: "}</T><T>{business.phoneDisplay}</T>
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 border-2 border-blue-600 text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
            ><T>{"Schedule Evaluation"}</T></a>
            <a
              href="/locations/noida"
              className="inline-flex items-center gap-2 border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50 transition"
            ><T>{"Diamond Buyers Noida"}</T></a>
          </div>
        </div>
      </section>

      {/* Diamond Types We Buy */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center"><T>{"Diamonds We Purchase"}</T></h2>
          <div className="grid md:grid-cols-3 gap-8">
            {diamondTypes.map((type, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 hover:shadow-lg transition"
              >
                <type.icon className="h-12 w-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  <T>{type.title}</T>
                </h3>
                <p className="text-gray-700"><T>{type.description}</T></p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-blue-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center"><T>{"Diamond items to ask about"}</T></h3>
            <div className="grid md:grid-cols-2 gap-6">
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700"><T>{"Certified diamonds (GIA, IGI, HRD)"}</T></span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700"><T>{"Non-certified diamonds with in-house grading"}</T></span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700"><T>{"Solitaire engagement and wedding rings"}</T></span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700"><T>{"Diamond necklaces, earrings, and bracelets"}</T></span>
                </li>
              </ul>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700"><T>{"Loose diamonds of all sizes"}</T></span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700"><T>{"Bridal diamond jewelry sets"}</T></span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700"><T>{"Inherited and antique diamond pieces"}</T></span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700"><T>{"Designer diamond jewelry"}</T></span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* The 4Cs Evaluation */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center"><T>{"Expert Diamond Evaluation - The 4Cs"}</T></h2>
          <p className="text-center text-gray-700 mb-12 max-w-3xl mx-auto"><T>{"Ask how the 4Cs - the common framework for describing diamond quality - are considered alongside condition, documentation, and current market demand."}</T></p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="bg-blue-600 text-white text-2xl font-bold w-12 h-12 rounded-full flex items-center justify-center mb-4">
                C
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3"><T>{"Cut"}</T></h3>
              <p className="text-gray-700"><T>{"Evaluates the diamond's proportions, symmetry, and polish. A well-cut diamond maximizes brilliance and sparkle."}</T></p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="bg-blue-600 text-white text-2xl font-bold w-12 h-12 rounded-full flex items-center justify-center mb-4">
                C
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3"><T>{"Clarity"}</T></h3>
              <p className="text-gray-700"><T>{"Assesses internal characteristics (inclusions) and external blemishes. Higher clarity means fewer visible imperfections."}</T></p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="bg-blue-600 text-white text-2xl font-bold w-12 h-12 rounded-full flex items-center justify-center mb-4">
                C
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3"><T>{"Color"}</T></h3>
              <p className="text-gray-700"><T>{"Grades the diamond's color from D (colorless) to Z (light color). Colorless diamonds are rarer and more valuable."}</T></p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="bg-blue-600 text-white text-2xl font-bold w-12 h-12 rounded-full flex items-center justify-center mb-4">
                C
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3"><T>{"Carat"}</T></h3>
              <p className="text-gray-700"><T>{"Measures the diamond's weight. One carat equals 200 milligrams. Larger diamonds are rarer and command higher prices."}</T></p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center"><T>{"Why Sell Diamonds to Viraj Jewellers"}</T></h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-start gap-3 bg-gradient-to-br from-gray-50 to-blue-50 p-6 rounded-lg shadow-sm"
              >
                <CheckCircle className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                <p className="text-gray-700"><T>{benefit}</T></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Diamond Selling Process */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center"><T>{"How to Sell Diamonds in Delhi"}</T></h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3"><T>{"Visit or Contact"}</T></h3>
              <p className="text-gray-700"><T>{"Visit our Lajpat Nagar store or call us to schedule an appointment. Bring your diamonds and any certificates if available."}</T></p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3"><T>{"Expert Evaluation"}</T></h3>
              <p className="text-gray-700"><T>{"Our gemologist evaluates your diamond using the 4Cs and explains the grading process transparently in your presence."}</T></p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3"><T>{"Instant Payment"}</T></h3>
              <p className="text-gray-700"><T>{"Once you approve the valuation, receive immediate payment via cash, UPI, or bank transfer with full documentation."}</T></p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center"><T>{"Frequently Asked Questions"}</T></h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  <T>{faq.question}</T>
                </h3>
                <p className="text-gray-700 leading-relaxed"><T>{faq.answer}</T></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="mx-auto max-w-4xl px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4"><T>{"Ready to Sell Your Diamonds?"}</T></h2>
          <p className="text-xl mb-8 opacity-90"><T>{"Review the evaluation questions and confirm payment terms before proceeding"}</T></p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={business.telHref}
              className="inline-flex items-center gap-2 bg-white text-blue-700 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition text-lg"
            >
              <Phone className="h-6 w-6" /><T>{"Call: "}</T><T>{business.phoneDisplay}</T>
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-blue-700 transition text-lg"
            ><T>{"Schedule Evaluation"}</T></a>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center"><T>{"Visit Our Store"}</T></h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2"><T>{"Address"}</T></h3>
                  <p className="text-gray-700">
                    <T>{business.address}</T>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2"><T>{"Business Hours"}</T></h3>
                  <p className="text-gray-700">
                    <T>{business.hours}</T>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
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
                title={tx("Map showing Viraj Jewellers in Lajpat Nagar Delhi")}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-12 bg-white border-t">
        <div className="mx-auto max-w-6xl px-4">
          <h3 className="text-xl font-bold text-gray-900 mb-6"><T>{"Related Services"}</T></h3>
          <div className="grid md:grid-cols-4 gap-4">
            <Link
              href="/services/cash-for-gold"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            ><T>{"Cash for Gold"}</T></Link>
            <Link
              href="/services/instant-cash-silver"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            ><T>{"Cash for Silver"}</T></Link>
            <Link
              href="/locations/noida"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            ><T>{"Diamond Buyers Noida"}</T></Link>
            <Link
              href="/gold-rates-today"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            ><T>{"Gold Rates Today"}</T></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
