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
  Phone,
  CheckCircle,
  Award,
  Shield,
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: "Diamond Buyers in Delhi | Expert Valuation | Viraj Jewellers",
  description:
    "Understand diamond valuation, certification, the 4Cs, documents, and secure payment before requesting an evaluation in Delhi.",
  path: "/services/diamond-buyers",
});

export default function DiamondBuyersPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Diamond Buyers in Delhi
          </h1>
          <p className="text-xl text-gray-700 mb-6 max-w-3xl">
            <strong>Viraj Jewellers</strong> provides information about diamond
            evaluation, the 4Cs, documentation, and questions to ask before a
            transaction. Confirm current service availability with the team.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={telHref}
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              <Phone className="h-5 w-5" />
              Call: {BUSINESS_PHONE_DISPLAY}
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 border-2 border-blue-600 text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              Schedule Evaluation
            </a>
            <a
              href="/locations/noida"
              className="inline-flex items-center gap-2 border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50 transition"
            >
              Diamond Buyers Noida
            </a>
          </div>
        </div>
      </section>

      {/* Diamond Types We Buy */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Diamonds We Purchase
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {diamondTypes.map((type, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 hover:shadow-lg transition"
              >
                <type.icon className="h-12 w-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {type.title}
                </h3>
                <p className="text-gray-700">{type.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-blue-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Diamond items to ask about
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Certified diamonds (GIA, IGI, HRD)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Non-certified diamonds with in-house grading
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Solitaire engagement and wedding rings
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Diamond necklaces, earrings, and bracelets
                  </span>
                </li>
              </ul>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Loose diamonds of all sizes
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Bridal diamond jewelry sets
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Inherited and antique diamond pieces
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Designer diamond jewelry
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* The 4Cs Evaluation */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Expert Diamond Evaluation - The 4Cs
          </h2>
          <p className="text-center text-gray-700 mb-12 max-w-3xl mx-auto">
            Ask how the 4Cs - the common framework for describing diamond
            quality - are considered alongside condition, documentation, and
            current market demand.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="bg-blue-600 text-white text-2xl font-bold w-12 h-12 rounded-full flex items-center justify-center mb-4">
                C
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Cut</h3>
              <p className="text-gray-700">
                Evaluates the diamond&apos;s proportions, symmetry, and polish. A
                well-cut diamond maximizes brilliance and sparkle.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="bg-blue-600 text-white text-2xl font-bold w-12 h-12 rounded-full flex items-center justify-center mb-4">
                C
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Clarity</h3>
              <p className="text-gray-700">
                Assesses internal characteristics (inclusions) and external
                blemishes. Higher clarity means fewer visible imperfections.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="bg-blue-600 text-white text-2xl font-bold w-12 h-12 rounded-full flex items-center justify-center mb-4">
                C
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Color</h3>
              <p className="text-gray-700">
                Grades the diamond&apos;s color from D (colorless) to Z (light
                color). Colorless diamonds are rarer and more valuable.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="bg-blue-600 text-white text-2xl font-bold w-12 h-12 rounded-full flex items-center justify-center mb-4">
                C
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Carat</h3>
              <p className="text-gray-700">
                Measures the diamond&apos;s weight. One carat equals 200 milligrams.
                Larger diamonds are rarer and command higher prices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Why Sell Diamonds to Viraj Jewellers
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-start gap-3 bg-gradient-to-br from-gray-50 to-blue-50 p-6 rounded-lg shadow-sm"
              >
                <CheckCircle className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                <p className="text-gray-700">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Diamond Selling Process */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
            How to Sell Diamonds in Delhi
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Visit or Contact
              </h3>
              <p className="text-gray-700">
                Visit our Lajpat Nagar store or call us to schedule an
                appointment. Bring your diamonds and any certificates if
                available.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Expert Evaluation
              </h3>
              <p className="text-gray-700">
                Our gemologist evaluates your diamond using the 4Cs and explains
                the grading process transparently in your presence.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Instant Payment
              </h3>
              <p className="text-gray-700">
                Once you approve the valuation, receive immediate payment via
                cash, UPI, or bank transfer with full documentation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="mx-auto max-w-4xl px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Sell Your Diamonds?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Review the evaluation questions and confirm payment terms before proceeding
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={telHref}
              className="inline-flex items-center gap-2 bg-white text-blue-700 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition text-lg"
            >
              <Phone className="h-6 w-6" />
              Call: {BUSINESS_PHONE_DISPLAY}
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-blue-700 transition text-lg"
            >
              Schedule Evaluation
            </a>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Visit Our Store
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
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
                <Clock className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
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
                <Phone className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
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
                title="Map showing Viraj Jewellers in Lajpat Nagar Delhi"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-12 bg-white border-t">
        <div className="mx-auto max-w-6xl px-4">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            Related Services
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            <Link
              href="/services/cash-for-gold"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              Cash for Gold
            </Link>
            <Link
              href="/services/instant-cash-silver"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              Cash for Silver
            </Link>
            <Link
              href="/locations/noida"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              Diamond Buyers Noida
            </Link>
            <Link
              href="/gold-rates-today"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              Gold Rates Today
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
