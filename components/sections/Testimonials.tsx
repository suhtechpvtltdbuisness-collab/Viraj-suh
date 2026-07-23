"use client";

import Link from "next/link";
import { CheckCircle, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Testimonials() {
  const evaluationPoints = [
    {
      title: "Ask how the value is calculated",
      text: "A useful evaluation should explain purity, weight, the rate source, and any deductions in language you can follow.",
    },
    {
      title: "Confirm documents and payment",
      text: "Before agreeing, confirm the identification required, receipt or agreement, and whether payment is by cash, UPI, or bank transfer.",
    },
    {
      title: "Review the next step",
      text: "If you need time to decide, ask whether the quoted value is time-limited and keep the transaction details for your records.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-amber-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-playfair text-gray-800 mb-4">
            Evaluation Checklist{" "}
            <span className="bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">
              Customers Say
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            A short checklist can make a gold or jewellery evaluation easier to
            compare and understand.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {evaluationPoints.map((point) => (
            <Card
              key={point.title}
              className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-white border-2 border-amber-100 hover:border-amber-300 relative overflow-hidden"
            >
              {/* Golden accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-yellow-500"></div>

              <CardContent className="p-8">
                {/* Quote Icon */}
                <Quote className="h-8 w-8 text-amber-500 mb-4 opacity-50" />

                <CheckCircle className="mb-4 h-6 w-6 text-amber-600" />
                <h3 className="mb-3 text-xl font-semibold text-gray-900">
                  {point.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {point.text}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Banner */}
        <div className="mt-16 bg-gradient-to-r from-amber-600 to-yellow-600 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Get Your Cash For Gold?
            </h3>
            <p className="text-xl mb-8 text-amber-100">
              Review the service details before you decide whether to proceed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="bg-white text-amber-700 font-bold px-8 py-3 rounded-full hover:shadow-lg transform transition-all duration-300 hover:scale-105">
                Contact the team
              </Link>
              <Link href="/services/cash-for-gold" className="border-2 border-white text-white font-bold px-8 py-3 rounded-full hover:bg-white hover:text-amber-700 transition-all duration-300">
                Read the service guide
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
