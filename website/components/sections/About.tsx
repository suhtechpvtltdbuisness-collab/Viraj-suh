"use client";

import T from "@/components/T";
import { Target, Eye, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useSiteContent } from "@/components/SiteContent";

export default function About() {
  const { about } = useSiteContent();

  return (
    <section
      className="py-20 bg-gradient-to-b from-amber-50 to-white"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-playfair text-gray-800 mb-4"><T>{"About"}</T>{" "}
            <span className="bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent"><T>{"Viraj Jewellers"}</T></span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            <T>{about.intro}</T>
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-800 font-playfair">
              <T>{about.processTitle}</T>
            </h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              <T>{about.processText1}</T>
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              <T>{about.processText2}</T>
            </p>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-amber-400 to-yellow-600 rounded-3xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
              <div className="relative z-10">
                <CheckCircle className="h-16 w-16 mb-4" />
                <h4 className="text-2xl font-bold mb-2"><T>{"What to confirm"}</T></h4>
                <p className="text-amber-100"><T>{"Purity method, weight, rate basis, deductions, documents, and payment method."}</T></p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-gradient-to-br from-amber-500 to-yellow-600 text-white border-none hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Target className="h-10 w-10 mr-4" />
                <h3 className="text-2xl font-bold"><T>{"Our Mission"}</T></h3>
              </div>
              <p className="text-amber-100 leading-relaxed text-lg">
                <T>{about.mission}</T>
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-600 to-amber-700 text-white border-none hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Eye className="h-10 w-10 mr-4" />
                <h3 className="text-2xl font-bold"><T>{"Our Vision"}</T></h3>
              </div>
              <p className="text-yellow-100 leading-relaxed text-lg">
                <T>{about.vision}</T>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
