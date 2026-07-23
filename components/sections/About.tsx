"use client";

import { Target, Eye, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <section
      className="py-20 bg-gradient-to-b from-amber-50 to-white"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-playfair text-gray-800 mb-4">
            About{" "}
            <span className="bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">
              Viraj Jewellers
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Viraj Jewellers helps customers understand their options when they
            want to sell, exchange, or evaluate gold and other jewellery in
            Delhi. The team can explain the evaluation steps, documents, and
            available payment methods before a transaction is confirmed.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-800 font-playfair">
              A clear evaluation process
            </h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              The outcome for an item depends on factors such as purity, weight,
              condition, item type, the rate source, and the payment terms. Ask
              for these details before you approve an offer.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              Customers can contact the team to confirm the current address,
              opening hours, required identification, and whether an
              appointment is needed.
            </p>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-amber-400 to-yellow-600 rounded-3xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
              <div className="relative z-10">
                <CheckCircle className="h-16 w-16 mb-4" />
                <h4 className="text-2xl font-bold mb-2">What to confirm</h4>
                <p className="text-amber-100">
                  Purity method, weight, rate basis, deductions, documents, and
                  payment method.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-gradient-to-br from-amber-500 to-yellow-600 text-white border-none hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Target className="h-10 w-10 mr-4" />
                <h3 className="text-2xl font-bold">Our Mission</h3>
              </div>
              <p className="text-amber-100 leading-relaxed text-lg">
                To make each jewellery evaluation understandable, with clear
                information about the item, valuation basis, and next steps.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-600 to-amber-700 text-white border-none hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Eye className="h-10 w-10 mr-4" />
                <h3 className="text-2xl font-bold">Our Vision</h3>
              </div>
              <p className="text-yellow-100 leading-relaxed text-lg">
                To provide a straightforward local service that helps customers
                make informed decisions about their gold and jewellery.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
