'use client';

import T, { useT } from "@/components/T";
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Calendar, CheckCircle, Clock, Home, MapPin } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { trackDoorstepRequest } from '@/lib/analytics';

interface DoorStepServiceResult {
  _id: string;
  customerName: string;
  customerPhone: string;
  serviceType: string;
  address: string;
  preferredDate: string;
  preferredTime: string;
  status: string;
  timestamp: string;
}

export default function DoorStepService() {
  const tx = useT();
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    serviceType: '',
    address: '',
    preferredDate: '',
    preferredTime: '',
    additionalNotes: ''
  });
  const [result, setResult] = useState<DoorStepServiceResult | null>(null);
  const [loading, setLoading] = useState(false);

  const serviceTypes = [
    { value: 'gold-check', label: 'Gold Purity Testing & Valuation' },
    { value: 'gold-sell', label: 'Gold Selling Service' },
    { value: 'loan', label: 'Cash For Gold Application' }
  ];

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM',
    '05:00 PM', '06:00 PM'
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/doorstep-service', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        trackDoorstepRequest(formData.serviceType);
        setResult(data.data);
        toast.success(tx('Door-step service request submitted successfully!'));
      } else {
        toast.error(tx(data.error || 'Failed to submit service request'));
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
      serviceType: '',
      address: '',
      preferredDate: '',
      preferredTime: '',
      additionalNotes: ''
    });
    setResult(null);
  };

  return (
    <section className="py-16 bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4"><T>{"Door-Step Gold Services"}</T></h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto"><T>{"Ask whether appointment-based home service is available for gold testing, selling, or cash-for-gold enquiries in your area."}</T></p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Form Section */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Home className="h-6 w-6 text-amber-600" /><T>{"Schedule Door-Step Service"}</T></CardTitle>
              <CardDescription><T>{"Fill in your details and preferred schedule for home service"}</T></CardDescription>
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

                {/* Service Details */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900"><T>{"Service Details"}</T></h4>

                  <div className="space-y-2">
                    <Label htmlFor="serviceType"><T>{"Service Type *"}</T></Label>
                    <Select value={formData.serviceType} onValueChange={(value) => handleInputChange('serviceType', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder={tx("Select service type")} />
                      </SelectTrigger>
                      <SelectContent>
                        {serviceTypes.map((service) => (
                          <SelectItem key={service.value} value={service.value}>
                            <T>{service.label}</T>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address"><T>{"Service Address *"}</T></Label>
                    <Textarea
                      id="address"
                      placeholder={tx("Enter your complete address for service")}
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      required
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="preferredDate"><T>{"Preferred Date *"}</T></Label>
                      <Input
                        id="preferredDate"
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) => handleInputChange('preferredDate', e.target.value)}
                        required
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="preferredTime"><T>{"Preferred Time *"}</T></Label>
                      <Select value={formData.preferredTime} onValueChange={(value) => handleInputChange('preferredTime', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder={tx("Select time")} />
                        </SelectTrigger>
                        <SelectContent>
                          {timeSlots.map((time) => (
                            <SelectItem key={time} value={time}>
                              <T>{time}</T>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="additionalNotes"><T>{"Additional Notes (Optional)"}</T></Label>
                    <Textarea
                      id="additionalNotes"
                      placeholder={tx("Any special requirements or additional information")}
                      value={formData.additionalNotes}
                      onChange={(e) => handleInputChange('additionalNotes', e.target.value)}
                      rows={3}
                    />
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button type="submit" className="flex-1 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-white" disabled={loading}>
                    <T>{loading ? 'Scheduling...' : 'Schedule Service'}</T>
                  </Button>
                  <Button type="button" variant="outline" onClick={resetForm}><T>{"Reset"}</T></Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Results Section */}
          <div className="space-y-6">
            {result && (
              <Card className="shadow-lg border-amber-200">
                <CardHeader className="bg-amber-50">
                  <CardTitle className="flex items-center gap-2 text-amber-800">
                    <CheckCircle className="h-6 w-6" /><T>{"Service Scheduled Successfully!"}</T></CardTitle>
                  <CardDescription className="text-amber-700"><T>{"Your door-step service has been scheduled"}</T></CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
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
                      <span className="text-gray-600"><T>{"Service:"}</T></span>
                      <span className="font-medium capitalize">
                        {result.serviceType.replace('-', ' ')}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600"><T>{"Date:"}</T></span>
                      <span className="font-medium"><T>{result.preferredDate}</T></span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600"><T>{"Time:"}</T></span>
                      <span className="font-medium"><T>{result.preferredTime}</T></span>
                    </div>
                  </div>

                  <Alert>
                    <CheckCircle className="h-4 w-4" />
                    <AlertDescription><T>{"Our team will contact you within 2 hours to confirm your appointment. Please keep your ID proof and gold items ready for the service."}</T></AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            )}

            {/* Features */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl"><T>{"Why Choose Door-Step Service?"}</T></CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Home className="h-5 w-5 text-amber-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium"><T>{"Convenience"}</T></h4>
                    <p className="text-sm text-gray-600"><T>{"No need to travel to our store"}</T></p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-amber-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium"><T>{"Flexible Scheduling"}</T></h4>
                    <p className="text-sm text-gray-600"><T>{"Choose your preferred date and time"}</T></p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-amber-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium"><T>{"Quick Service"}</T></h4>
                    <p className="text-sm text-gray-600"><T>{"Same-day service available"}</T></p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-amber-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium"><T>{"Wide Coverage"}</T></h4>
                    <p className="text-sm text-gray-600"><T>{"Service available across the city"}</T></p>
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
