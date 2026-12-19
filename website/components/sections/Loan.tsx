"use client";

import T, { useT } from "@/components/T";
import { useGoldRate24k } from "@/hooks/use-gold-rate";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowRight,
  Calculator,
  CheckCircle,
  Info,
  RefreshCw,
  TrendingUp,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { trackLoanCalculation } from "@/lib/analytics";

interface LoanResult {
  transactionId: string;
  customerName: string;
  customerPhone: string;
  goldWeight: number;
  goldPurity: number;
  loanAmount: number;
  emi: number;
  totalAmount: number;
  ltvRatio: number;
  status: string;
}

export default function LoanCalculatorPage() {
  const tx = useT();
  const [formData, setFormData] = useState({
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    goldWeight: "",
    goldPurity: "22",
    currentGoldPrice: "",
    loanAmount: "",
    interestRate: "12",
    tenureMonths: "12",
  });
  const [result, setResult] = useState<LoanResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [goldValue, setGoldValue] = useState(0);
  const [maxLoanAmount, setMaxLoanAmount] = useState(0);

  const liveRate = useGoldRate24k();
  useEffect(() => {
    if (liveRate) {
      setFormData((prev) => (prev.currentGoldPrice ? prev : { ...prev, currentGoldPrice: String(liveRate) }));
    }
  }, [liveRate]);

  const calculateValues = useCallback(() => {
    if (
      formData.goldWeight &&
      formData.goldPurity &&
      formData.currentGoldPrice
    ) {
      const weight = parseFloat(formData.goldWeight);
      const purity = parseFloat(formData.goldPurity);
      const price = parseFloat(formData.currentGoldPrice);

      const totalGoldValue = weight * (purity / 100) * price;
      const maxLoan = totalGoldValue * 0.85; // 85% of gold value

      setGoldValue(Math.round(totalGoldValue));
      setMaxLoanAmount(Math.round(maxLoan));

      if (!formData.loanAmount) {
        setFormData((prev) => ({
          ...prev,
          loanAmount: Math.round(maxLoan).toString(),
        }));
      }
    }
  }, [formData.currentGoldPrice, formData.goldPurity, formData.goldWeight, formData.loanAmount]);

  useEffect(() => {
    calculateValues();
  }, [calculateValues]);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/loan-calculator", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          goldWeight: parseFloat(formData.goldWeight),
          goldPurity: parseFloat(formData.goldPurity),
          currentGoldPrice: parseFloat(formData.currentGoldPrice),
          loanAmount: parseFloat(formData.loanAmount),
          interestRate: parseFloat(formData.interestRate),
          tenureMonths: parseInt(formData.tenureMonths),
        }),
      });

      const data = await response.json();

      if (data.success) {
        trackLoanCalculation(parseFloat(formData.loanAmount));
        setResult(data.data);
        toast.success(tx("Loan calculation completed successfully!"));
      } else {
        toast.error(tx(data.error || "Failed to calculate loan"));
      }
    } catch (error: any) {
      toast.error(tx("Network error. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      customerName: "",
      customerPhone: "",
      customerEmail: "",
      goldWeight: "",
      goldPurity: "22",
      currentGoldPrice: liveRate ? String(liveRate) : "",
      loanAmount: "",
      interestRate: "12",
      tenureMonths: "12",
    });
    setResult(null);
    setGoldValue(0);
    setMaxLoanAmount(0);
  };

  return (
    <div
      className="py-16 bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50"
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <Calculator className="h-16 w-16 mx-auto mb-6 text-yellow-500" />
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"><T>{"Cash For Gold Calculator"}</T></h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto"><T>{"Use the calculator as an illustrative estimate for amount, EMI, and repayment questions. It is not a loan approval or offer."}</T></p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Calculator Form */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-6 w-6 text-amber-600" /><T>{"Cash For Gold Calculator"}</T></CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Customer Details */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900"><T>{"Customer Information"}</T></h4>

                  <div className="space-y-2">
                    <Label htmlFor="customerName"><T>{"Full Name *"}</T></Label>
                    <Input
                      id="customerName"
                      placeholder={tx("Enter your full name")}
                      value={formData.customerName}
                      onChange={(e) =>
                        handleInputChange("customerName", e.target.value)
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="customerPhone"><T>{"Phone Number *"}</T></Label>
                    <Input
                      id="customerPhone"
                      type="tel"
                      placeholder={tx("Enter your phone number")}
                      value={formData.customerPhone}
                      onChange={(e) =>
                        handleInputChange("customerPhone", e.target.value)
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="customerEmail"><T>{"Email (Optional)"}</T></Label>
                    <Input
                      id="customerEmail"
                      type="email"
                      placeholder={tx("Enter your email address")}
                      value={formData.customerEmail}
                      onChange={(e) =>
                        handleInputChange("customerEmail", e.target.value)
                      }
                    />
                  </div>
                </div>

                {/* Gold Details */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900"><T>{"Gold Information"}</T></h4>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="goldWeight"><T>{"Weight (grams) *"}</T></Label>
                      <Input
                        id="goldWeight"
                        type="number"
                        step="0.01"
                        placeholder={tx("Enter weight")}
                        value={formData.goldWeight}
                        onChange={(e) =>
                          handleInputChange("goldWeight", e.target.value)
                        }
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="goldPurity"><T>{"Purity (%) *"}</T></Label>
                      <Select
                        value={formData.goldPurity}
                        onValueChange={(value) =>
                          handleInputChange("goldPurity", value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder={tx("Select purity")} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="75"><T>{"18K Gold (75%)"}</T></SelectItem>
                          <SelectItem value="91.7"><T>{"22K Gold (91.7%)"}</T></SelectItem>
                          <SelectItem value="99.9"><T>{"24K Gold (99.9%)"}</T></SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="currentGoldPrice"><T>{"24K Gold Price (₹/gram) *"}</T></Label>
                    <Input
                      id="currentGoldPrice"
                      type="number"
                      placeholder={tx("Enter current gold price")}
                      value={formData.currentGoldPrice}
                      onChange={(e) =>
                        handleInputChange("currentGoldPrice", e.target.value)
                      }
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="loanAmount"><T>{"cash for gold amount (₹) *"}</T></Label>
                      <Input
                        id="loanAmount"
                        type="number"
                        placeholder={tx("Enter cash for gold amount")}
                        value={formData.loanAmount}
                        onChange={(e) =>
                          handleInputChange("loanAmount", e.target.value)
                        }
                        required
                      />
                      {maxLoanAmount > 0 && (
                        <p className="text-sm text-gray-500"><T>{"Max: ₹"}</T>{maxLoanAmount.toLocaleString()}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="tenureMonths"><T>{"Tenure (Months) *"}</T></Label>
                      <Select
                        value={formData.tenureMonths}
                        onValueChange={(value) =>
                          handleInputChange("tenureMonths", value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder={tx("Select tenure")} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="6"><T>{"6 Months"}</T></SelectItem>
                          <SelectItem value="12"><T>{"12 Months"}</T></SelectItem>
                          <SelectItem value="18"><T>{"18 Months"}</T></SelectItem>
                          <SelectItem value="24"><T>{"24 Months"}</T></SelectItem>
                          <SelectItem value="36"><T>{"36 Months"}</T></SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-white"
                    disabled={loading}
                  >
                    <T>{loading ? "Calculating..." : "Calculate Cash For Gold"}</T>
                  </Button>
                  <Button type="button" variant="outline" onClick={resetForm}><T>{"Reset"}</T></Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Results Section */}
          <div className="space-y-6">
            {/* Gold Value Display */}
            {goldValue > 0 && (
              <Card className="bg-gradient-to-r from-yellow-400 to-amber-500 text-white shadow-xl">
                <CardContent className="p-6 text-center">
                  <h3 className="text-lg font-semibold mb-2"><T>{"Total Gold Value"}</T></h3>
                  <p className="text-3xl font-bold">
                    ₹{goldValue.toLocaleString("en-IN")}
                  </p>
                  <p className="text-yellow-100 text-sm mt-2"><T>{"Max Loan: ₹"}</T>{maxLoanAmount.toLocaleString("en-IN")}<T>{" (85% of gold value)"}</T></p>
                </CardContent>
              </Card>
            )}

            {result && (
              <Card className="shadow-lg border-green-200">
                <CardHeader className="bg-green-50">
                  <CardTitle className="flex items-center gap-2 text-green-800">
                    <CheckCircle className="h-6 w-6" /><T>{"Loan Calculation Results"}</T></CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-600"><T>{"Monthly EMI"}</T></p>
                      <p className="text-xl font-bold text-blue-800">
                        ₹{result.emi.toLocaleString()}
                      </p>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <p className="text-sm text-green-600"><T>{"Total Amount"}</T></p>
                      <p className="text-xl font-bold text-green-800">
                        ₹{result.totalAmount.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600"><T>{"Customer:"}</T></span>
                      <span className="font-medium"><T>{result.customerName}</T></span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600"><T>{"Phone:"}</T></span>
                      <span className="font-medium">
                        <T>{result.customerPhone}</T>
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600"><T>{"Gold Weight:"}</T></span>
                      <span className="font-medium"><T>{result.goldWeight}</T>g</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600"><T>{"LTV Ratio:"}</T></span>
                      <span className="font-medium"><T>{result.ltvRatio}</T>%</span>
                    </div>
                  </div>

                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertDescription><T>{"Your loan application has been processed and saved. Our team will contact you within 24 hours."}</T></AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            )}

            {/* Information Cards */}
            <div className="space-y-4">
              <Card className="bg-white shadow-lg border border-yellow-200">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-amber-700"><T>{"Best Rates"}</T></h3>
                  <p className="text-gray-600"><T>{"We offer the most competitive interest rates starting from 12% per annum."}</T></p>
                </CardContent>
              </Card>

              <Card className="bg-white shadow-lg border border-yellow-200">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calculator className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-amber-700"><T>{"Flexible Tenure"}</T></h3>
                  <p className="text-gray-600"><T>{"Choose from 6 to 36 months cash for gold tenure as per your convenience."}</T></p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 bg-amber-50 border border-amber-200 rounded-lg p-6">
          <h4 className="font-bold text-amber-800 mb-3"><T>{"Important Notes:"}</T></h4>
          <ul className="text-sm text-amber-700 space-y-2">
            <li><T>{"• Interest rates are subject to change based on market conditions"}</T></li>
            <li><T>{"• Processing fee of 1% + GST will be deducted from loan amount"}</T></li>
            <li><T>{"• Gold will be stored in our secure, insured vaults"}</T></li>
            <li><T>{"• Loan amount depends on gold purity and current market rates"}</T></li>
            <li><T>{"• Early closure of loan is allowed with minimal charges"}</T></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
