import T from "@/components/T";
import { getT } from "@/lib/text";
import type { Metadata } from "next";
import { MapPin, Clock, CheckCircle, Phone } from "lucide-react";
import { pageMetadata, faqJsonLd } from "@/lib/seo";
import LocalBusinessJsonLd from "@/components/seo/LocalBusinessJsonLd";
import { getBusiness } from "@/lib/business";

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return pageMetadata({
  title: tx("Cash for Gold in Lajpat Nagar, Delhi | Transparent Evaluation"),
  description:
    tx("Learn how gold is tested, valued, documented, and paid for at Viraj Jewellers in Lajpat Nagar, Delhi."),
  path: "/services/cash-for-gold",
});
}

export default async function CashForGoldPage() {
  const tx = await getT();
  const business = await getBusiness();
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
        <h1 className="text-4xl font-bold text-gray-900"><T>{"Cash for Gold in Lajpat Nagar Delhi"}</T></h1>
        <p className="mt-4 text-xl text-gray-700"><T>{"Gold evaluation in Lajpat Nagar with a clear explanation of testing, rate source, documentation, and payment options."}</T></p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="/contact" className="rounded bg-yellow-600 px-5 py-3 text-white font-medium hover:bg-yellow-700"><T>{"Get Instant Cash Quote"}</T></a>
          <a href={business.telHref} className="rounded border border-yellow-600 px-5 py-3 font-medium hover:bg-yellow-50"><T>{"Call: "}</T><T>{business.phoneDisplay}</T></a>
          <a href="/services/sell-gold-lajpat-nagar" className="rounded border px-5 py-3 hover:bg-gray-50"><T>{"Sell Gold Lajpat Nagar"}</T></a>
          <a href="/best-gold-buyer-lajpat-nagar" className="rounded border px-5 py-3 hover:bg-gray-50"><T>{"Best Gold Buyer in Lajpat Nagar"}</T></a>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gray-50 py-12">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8"><T>{"Why Choose Us for Cash for Gold in Lajpat Nagar Delhi"}</T></h2>
          <div className="grid md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3 bg-white p-5 rounded-lg shadow-sm">
                <CheckCircle className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                <p className="text-gray-700"><T>{benefit}</T></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8"><T>{"How to Get Cash for Gold in Lajpat Nagar Delhi"}</T></h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-100">
              <div className="bg-yellow-600 text-white w-10 h-10 rounded-full flex items-center justify-center mb-4">1</div>
              <h3 className="text-xl font-semibold mb-3"><T>{"Visit Our Store"}</T></h3>
              <p className="text-gray-700"><T>{"Bring your gold items to our Lajpat Nagar store for a free evaluation with no obligation."}</T></p>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-100">
              <div className="bg-yellow-600 text-white w-10 h-10 rounded-full flex items-center justify-center mb-4">2</div>
              <h3 className="text-xl font-semibold mb-3"><T>{"Transparent Testing"}</T></h3>
              <p className="text-gray-700"><T>{"Watch as we test your gold using advanced XRF technology to determine exact purity."}</T></p>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-100">
              <div className="bg-yellow-600 text-white w-10 h-10 rounded-full flex items-center justify-center mb-4">3</div>
              <h3 className="text-xl font-semibold mb-3"><T>{"Get Instant Cash"}</T></h3>
              <p className="text-gray-700"><T>{"Receive immediate payment via cash, UPI, or bank transfer - your choice!"}</T></p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-12">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8"><T>{"Cash for Gold FAQs - Lajpat Nagar Delhi"}</T></h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold text-gray-900 mb-3"><T>{faq.question}</T></h3>
                <p className="text-gray-700"><T>{faq.answer}</T></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8"><T>{"Visit Us for Cash for Gold in Lajpat Nagar Delhi"}</T></h2>
          <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-100">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold"><T>{"Our Location"}</T></h3>
                    <p className="text-gray-700"><T>{business.address}</T></p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold"><T>{"Business Hours"}</T></h3>
                    <p className="text-gray-700"><T>{business.hours}</T></p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold"><T>{"Contact Us"}</T></h3>
                    <p className="text-gray-700"><T>{"Phone: "}</T><T>{business.phoneDisplay}</T><br /><T>{"Email: "}</T><T>{business.email}</T></p>
                  </div>
                </div>
              </div>
              <div className="flex-1 h-64 md:h-auto">
                <iframe
                  src={business.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  className="rounded border border-gray-200"
                  loading="lazy"
                  style={{ border: 0 }}
                  title={tx("Map showing Viraj Jewellers in Lajpat Nagar Delhi")}
                />
              </div>
            </div>
          </div>
          <div className="mt-8 text-center">
            <a href="/contact" className="inline-block rounded bg-yellow-600 px-8 py-4 text-lg font-medium text-white hover:bg-yellow-700"><T>{"Get Cash for Gold Today in Lajpat Nagar Delhi"}</T></a>
          </div>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs), (_, v) => tx(v)) }}
      />
      <LocalBusinessJsonLd path="/services/cash-for-gold" />
    </main>
  );
}
