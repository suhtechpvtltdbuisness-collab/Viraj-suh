import type { Metadata } from "next";
import { MapPin, Clock, CheckCircle, Phone } from "lucide-react";
import { pageMetadata, faqJsonLd } from "@/lib/seo";
import LocalBusinessJsonLd from "@/components/seo/LocalBusinessJsonLd";
import {
  BUSINESS_ADDRESS,
  BUSINESS_EMAIL,
  BUSINESS_HOURS,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_MAP_URL,
  telHref,
} from "@/lib/site-config";

export const metadata: Metadata = pageMetadata({
  title: "Cash for Gold in Lajpat Nagar, Delhi | Transparent Evaluation",
  description:
    "Learn how gold is tested, valued, documented, and paid for at Viraj Jewellers in Lajpat Nagar, Delhi.",
  path: "/services/cash-for-gold",
});

export default function CashForGoldPage() {
  const benefits = [
    "Ask for the current rate source and written calculation",
    "Review purity and weight before accepting a quote",
    "Ask whether testing can be observed during evaluation",
    "Confirm documents, payment methods, and any deductions",
    "Keep a copy of the final transaction documentation",
    "Contact the team before visiting to confirm current details",
  ];

  const faqs = [
    {
      question: "How much cash will I get for gold in Lajpat Nagar Delhi?",
      answer: "The amount depends on the item's purity, net weight, current rate source, condition, stones, deductions, and the agreed transaction terms. Ask for a written calculation before deciding."
    },
    {
      question: "Which documents do I need to sell gold in Lajpat Nagar?",
      answer: "Ask the team which identity and ownership documents are required for your transaction. Keep original purchase documents available if you have them, but confirm the current KYC process before visiting."
    },
    {
      question: "Why choose Viraj Jewellers for cash for gold in Lajpat Nagar Delhi?",
      answer: "Choose a buyer who explains testing, weight, rate source, deductions, documents, payment, and privacy clearly. Contact Viraj Jewellers to confirm the current process and available services."
    }
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-4xl font-bold text-gray-900">Cash for Gold in Lajpat Nagar Delhi</h1>
        <p className="mt-4 text-xl text-gray-700">
          Gold evaluation in Lajpat Nagar with a clear explanation of testing,
          rate source, documentation, and payment options.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="/contact" className="rounded bg-yellow-600 px-5 py-3 text-white font-medium hover:bg-yellow-700">Get Instant Cash Quote</a>
          <a href={telHref} className="rounded border border-yellow-600 px-5 py-3 font-medium hover:bg-yellow-50">Call: {BUSINESS_PHONE_DISPLAY}</a>
          <a href="/services/sell-gold-lajpat-nagar" className="rounded border px-5 py-3 hover:bg-gray-50">Sell Gold Lajpat Nagar</a>
          <a href="/best-gold-buyer-lajpat-nagar" className="rounded border px-5 py-3 hover:bg-gray-50">Best Gold Buyer in Lajpat Nagar</a>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gray-50 py-12">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Why Choose Us for Cash for Gold in Lajpat Nagar Delhi</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3 bg-white p-5 rounded-lg shadow-sm">
                <CheckCircle className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                <p className="text-gray-700">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">How to Get Cash for Gold in Lajpat Nagar Delhi</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-100">
              <div className="bg-yellow-600 text-white w-10 h-10 rounded-full flex items-center justify-center mb-4">1</div>
              <h3 className="text-xl font-semibold mb-3">Visit Our Store</h3>
              <p className="text-gray-700">Bring your gold items to our Lajpat Nagar store for a free evaluation with no obligation.</p>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-100">
              <div className="bg-yellow-600 text-white w-10 h-10 rounded-full flex items-center justify-center mb-4">2</div>
              <h3 className="text-xl font-semibold mb-3">Transparent Testing</h3>
              <p className="text-gray-700">Watch as we test your gold using advanced XRF technology to determine exact purity.</p>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-100">
              <div className="bg-yellow-600 text-white w-10 h-10 rounded-full flex items-center justify-center mb-4">3</div>
              <h3 className="text-xl font-semibold mb-3">Get Instant Cash</h3>
              <p className="text-gray-700">Receive immediate payment via cash, UPI, or bank transfer - your choice!</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-12">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Cash for Gold FAQs - Lajpat Nagar Delhi</h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-700">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Visit Us for Cash for Gold in Lajpat Nagar Delhi</h2>
          <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-100">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold">Our Location</h3>
                    <p className="text-gray-700">{BUSINESS_ADDRESS}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold">Business Hours</h3>
                    <p className="text-gray-700">{BUSINESS_HOURS}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold">Contact Us</h3>
                    <p className="text-gray-700">Phone: {BUSINESS_PHONE_DISPLAY}<br />Email: {BUSINESS_EMAIL}</p>
                  </div>
                </div>
              </div>
              <div className="flex-1 h-64 md:h-auto">
                <iframe
                  src={`${BUSINESS_MAP_URL}&output=embed`}
                  width="100%"
                  height="100%"
                  className="rounded border border-gray-200"
                  loading="lazy"
                  style={{ border: 0 }}
                  title="Map showing Viraj Jewellers in Lajpat Nagar Delhi"
                />
              </div>
            </div>
          </div>
          <div className="mt-8 text-center">
            <a href="/contact" className="inline-block rounded bg-yellow-600 px-8 py-4 text-lg font-medium text-white hover:bg-yellow-700">
              Get Cash for Gold Today in Lajpat Nagar Delhi
            </a>
          </div>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
      />
      <LocalBusinessJsonLd path="/services/cash-for-gold" />
    </main>
  );
}
