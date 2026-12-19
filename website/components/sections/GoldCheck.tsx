'use client';

import T, { useT } from "@/components/T";
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CheckCircle, Gem, Scale } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useGoldRate24k } from '@/hooks/use-gold-rate';
import { toast } from 'sonner';
import { trackGoldCheck } from '@/lib/analytics';

interface GoldCheckResult {
  transactionId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  goldType: string;
  weight: number;
  purity: number;
  currentPrice: number;
  goldValue: number;
  marketValue: number;
  timestamp: string;
  status: string;
}

export default function GoldCheck() {
  const tx = useT();
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    goldType: '',
    weight: '',
    purity: '',
    currentPrice: ''
  });
  const [result, setResult] = useState<GoldCheckResult | null>(null);
  const [loading, setLoading] = useState(false);
  const currentGoldPrice = useGoldRate24k();

  // The server applies purity itself, so the price field holds the 24K rate.
  useEffect(() => {
    if (currentGoldPrice) {
      setFormData(prev => (prev.currentPrice ? prev : { ...prev, currentPrice: String(currentGoldPrice) }));
    }
  }, [currentGoldPrice]);

  const goldTypes = [
    { value: '24k', label: '24 Karat (Pure Gold)', purity: 99.9 },
    { value: '22k', label: '22 Karat', purity: 91.7 },
    { value: '18k', label: '18 Karat', purity: 75.0 },
    { value: '14k', label: '14 Karat', purity: 58.3 },
    { value: '10k', label: '10 Karat', purity: 41.7 }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    // Auto-fill purity based on gold type
    if (field === 'goldType') {
      const selectedType = goldTypes.find(type => type.value === value);
      if (selectedType) {
        setFormData(prev => ({
          ...prev,
          purity: selectedType.purity.toString(),
        }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/gold-check', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          weight: parseFloat(formData.weight),
          purity: parseFloat(formData.purity),
          currentPrice: parseFloat(formData.currentPrice)
        }),
      });

      const data = await response.json();

      if (data.success) {
        trackGoldCheck(formData.goldType, parseFloat(formData.weight));
        setResult(data.data);
        toast.success(tx('Gold check completed successfully!'));
      } else {
        toast.error(tx(data.error || 'Failed to process gold check'));
      }
    } catch (error: any) {
      const message = error?.message || 'Network error. Please try again.';
      toast.error(tx(message));
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      customerName: '',
      customerPhone: '',
      customerEmail: '',
      goldType: '',
      weight: '',
      purity: '',
      currentPrice: currentGoldPrice ? String(currentGoldPrice) : ''
    });
    setResult(null);
  };

  return (
    <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4"><T>{"Gold Purity Testing & Valuation"}</T></h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto"><T>{"Get your gold tested for purity and receive an accurate market valuation. Enter reference details to understand how purity, weight, and rate affect an estimate. Confirm the final evaluation with the team."}</T></p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Form Section */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scale className="h-6 w-6 text-amber-600" /><T>{"Gold Check Form"}</T></CardTitle>
              <CardDescription><T>{"Enter your details and gold information for accurate testing and valuation"}</T></CardDescription>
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
                      type="text"
                      placeholder={tx("Enter your full name")}
                      value={formData.customerName}
                      onChange={(e) => handleInputChange('customerName', e.target.value)}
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
                      onChange={(e) => handleInputChange('customerPhone', e.target.value)}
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
                      onChange={(e) => handleInputChange('customerEmail', e.target.value)}
                    />
                  </div>
                </div>

                {/* Gold Details */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900"><T>{"Gold Information"}</T></h4>

                  <div className="space-y-2">
                    <Label htmlFor="goldType"><T>{"Gold Type"}</T></Label>
                    <Select value={formData.goldType} onValueChange={(value) => handleInputChange('goldType', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder={tx("Select gold type")} />
                      </SelectTrigger>
                      <SelectContent>
                        {goldTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            <T>{type.label}</T>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="weight"><T>{"Weight (grams)"}</T></Label>
                    <Input
                      id="weight"
                      type="number"
                      step="0.01"
                      placeholder={tx("Enter weight in grams")}
                      value={formData.weight}
                      onChange={(e) => handleInputChange('weight', e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="purity"><T>{"Purity (%)"}</T></Label>
                    <Input
                      id="purity"
                      type="number"
                      step="0.1"
                      placeholder={tx("Enter purity percentage")}
                      value={formData.purity}
                      onChange={(e) => handleInputChange('purity', e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="currentPrice"><T>{"24K Gold Price (₹/gram)"}</T></Label>
                    <Input
                      id="currentPrice"
                      type="number"
                      placeholder={tx("Enter current gold price")}
                      value={formData.currentPrice}
                      onChange={(e) => handleInputChange('currentPrice', e.target.value)}
                      required
                    />
                    <p className="text-sm text-gray-500">
                      <T>{currentGoldPrice ? `${tx("Today's 24K rate")}: ₹${currentGoldPrice.toLocaleString('en-IN')}/gram` : 'Loading today’s rate…'}</T>
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button type="submit" className="flex-1 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-white" disabled={loading}>
                    <T>{loading ? 'Processing...' : 'Check Gold Value'}</T>
                  </Button>
                  <Button type="button" variant="outline" onClick={resetForm}><T>{"Reset"}</T></Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Results Section */}
          <div className="space-y-6">
            {result && (
              <Card className="shadow-lg border-green-200">
                <CardHeader className="bg-green-50">
                  <CardTitle className="flex items-center gap-2 text-green-800">
                    <CheckCircle className="h-6 w-6" /><T>{"Gold Check Results"}</T></CardTitle>
                  <CardDescription className="text-green-700"><T>{"Transaction ID: "}</T><T>{result.transactionId}</T>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <p className="text-sm text-green-600"><T>{"Gold Value"}</T></p>
                      <p className="text-xl font-bold text-green-800">
                        ₹{result.goldValue.toLocaleString()}
                      </p>
                    </div>
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-600"><T>{"Market Value"}</T></p>
                      <p className="text-xl font-bold text-blue-800">
                        ₹{result.marketValue.toLocaleString()}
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
                      <span className="font-medium"><T>{result.customerPhone}</T></span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600"><T>{"Gold Type:"}</T></span>
                      <Badge variant="secondary"><T>{result.goldType}</T></Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600"><T>{"Weight:"}</T></span>
                      <span className="font-medium"><T>{result.weight}</T>g</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600"><T>{"Purity:"}</T></span>
                      <span className="font-medium"><T>{result.purity}</T>%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600"><T>{"Current Price:"}</T></span>
                      <span className="font-medium">₹<T>{result.currentPrice}</T><T>{"/gram"}</T></span>
                    </div>
                  </div>

                  <Alert>
                    <Gem className="h-4 w-4" />
                    <AlertDescription><T>{"Your gold has been successfully evaluated and saved to our database. The market value represents the estimated selling price."}</T></AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            )}

            {/* Features */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl"><T>{"Why Choose Our Gold Testing?"}</T></CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium"><T>{"Understand the inputs"}</T></h4>
                    <p className="text-sm text-gray-600"><T>{"Review purity, weight, price basis, and any deductions."}</T></p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium"><T>{"Reference estimate"}</T></h4>
                    <p className="text-sm text-gray-600"><T>{"This calculator is an estimate, not a guaranteed offer."}</T></p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium"><T>{"Market Rates"}</T></h4>
                    <p className="text-sm text-gray-600"><T>{"Updated with current market gold prices"}</T></p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
