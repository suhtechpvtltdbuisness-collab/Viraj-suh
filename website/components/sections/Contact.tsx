'use client';

import T, { useT } from "@/components/T";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Building, Car, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { trackContactForm, trackPhoneClick } from '@/lib/analytics';
import { useBusiness } from "@/components/SiteContent";

export default function Contact() {
  const tx = useT();
  const business = useBusiness();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    preferredContact: 'email',
    inquiryType: 'general'
  });
  const [loading, setLoading] = useState(false);
  const [consent, setConsent] = useState(false);

  const contactInfo = [
    {
      icon: <Phone className="h-6 w-6 text-amber-600" />,
      title: "Phone",
      details: [business.phoneDisplay],
      action: "Call Now"
    },
    {
      icon: <Mail className="h-6 w-6 text-amber-600" />,
      title: "Email",
      details: [business.email],
      action: "Send Email"
    },
    {
      icon: <MapPin className="h-6 w-6 text-amber-600" />,
      title: "Office Address",
      details: [business.address, ...business.branches.map((b) => `${b.title}: ${b.address}`)],
      action: "Get Directions"
    }
  ];

  const services = [
    {
      icon: <Building className="h-8 w-8 text-amber-600" />,
      title: "Visit Our Office",
      description: "Come to our secure office location for jewelry evaluation and cash for gold processing.",
      timing: business.hours
    },
    {
      icon: <Car className="h-8 w-8 text-amber-600" />,
      title: "Doorstep Service",
      description: "We come to your location for convenient and secure jewelry evaluation.",
      timing: "Confirm appointment hours with the team"
    }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        trackContactForm(formData.inquiryType);
        toast.success(tx('Contact form submitted successfully!'));
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          preferredContact: 'email',
          inquiryType: 'general'
        });
        setConsent(false);
      } else {
        toast.error(tx(data.error || 'Failed to submit contact form'));
      }
    } catch (error: any) {
      toast.error(tx('Network error. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-10 bg-gradient-to-b from-amber-50 to-amber-100">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold font-playfair text-gray-800 mb-4"><T>{"Get In "}</T><span className="bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent"><T>{"Touch"}</T></span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"><T>{"Contact us to confirm the current evaluation process, documents, rate source, and payment options."}</T></p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Contact Form */}
          <Card className="bg-white border-2 border-amber-200 hover:border-amber-300 transition-colors duration-300 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-amber-500 to-yellow-600 text-white">
              <CardTitle className="text-2xl font-bold"><T>{"Get Free Quote"}</T></CardTitle>
              <p className="text-amber-100"><T>{"Share your question and the team will respond according to current service availability."}</T></p>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col p-8">
              <form onSubmit={handleSubmit} className="flex flex-1 flex-col space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name"><T>{"Full Name *"}</T></Label>
                    <Input
                      id="name"
                      placeholder={tx("Enter your full name")}
                      className="border-amber-200 focus:border-amber-500 focus:ring-amber-500"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone"><T>{"Phone Number *"}</T></Label>
                    <Input
                      id="phone"
                      placeholder={tx("Enter your phone number")}
                      className="border-amber-200 focus:border-amber-500 focus:ring-amber-500"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email"><T>{"Email Address *"}</T></Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={tx("Enter your email address")}
                    className="border-amber-200 focus:border-amber-500 focus:ring-amber-500"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject"><T>{"Subject *"}</T></Label>
                  <Input
                    id="subject"
                    placeholder={tx("Enter subject")}
                    className="border-amber-200 focus:border-amber-500 focus:ring-amber-500"
                    value={formData.subject}
                    onChange={(e) => handleInputChange('subject', e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="inquiryType"><T>{"Inquiry Type"}</T></Label>
                  <Select value={formData.inquiryType} onValueChange={(value) => handleInputChange('inquiryType', value)}>
                    <SelectTrigger className="border-amber-200 focus:border-amber-500">
                      <SelectValue placeholder={tx("Select inquiry type")} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general"><T>{"General Inquiry"}</T></SelectItem>
                      <SelectItem value="gold-check"><T>{"Gold Check"}</T></SelectItem>
                      <SelectItem value="gold-sell"><T>{"Gold Selling"}</T></SelectItem>
                      <SelectItem value="loan"><T>{"Cash For Gold Application"}</T></SelectItem>
                      <SelectItem value="urgent"><T>{"Urgent"}</T></SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-1 flex-col space-y-2">
                  <Label htmlFor="message"><T>{"Message *"}</T></Label>
                  <Textarea
                    id="message"
                    placeholder={tx("Any specific requirements or questions...")}
                    className="border-amber-200 focus:border-amber-500 focus:ring-amber-500 min-h-[100px] flex-1"
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    required
                  />
                </div>

                <label className="flex items-start gap-3 text-sm text-gray-600">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(event) => setConsent(event.target.checked)}
                    className="mt-1 h-4 w-4 accent-amber-600"
                  />
                  <span><T>{"I agree that the team may use these details to respond to my enquiry. See the "}</T><a href="/privacy-policy" className="text-amber-700 underline"><T>{"privacy policy"}</T></a>.
                  </span>
                </label>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-white font-bold py-3 rounded-full transform transition-all duration-300 hover:scale-105"
                    disabled={loading || !consent}
                  >
                    <T>{loading ? 'Sending...' : 'Send Message'}</T>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 border-2 border-amber-500 text-amber-700 hover:bg-amber-500 hover:text-white font-bold py-3 rounded-full transition-all duration-300"
                    onClick={() => {
                      trackPhoneClick();
                      window.location.href = business.telHref;
                    }}
                  ><T>{"Call for Instant Quote"}</T></Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="flex flex-col space-y-5">
            {/* Contact Details */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <Card key={info.title} className="bg-white border border-amber-200 hover:border-amber-300 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-amber-100 rounded-full p-3">
                        <T>{info.icon}</T>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-800 text-lg mb-2"><T>{info.title}</T></h4>
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-gray-600 mb-1"><T>{detail}</T></p>
                        ))}
                        <Button
                          variant="link"
                          className="text-amber-600 hover:text-amber-700 p-0 h-auto font-semibold"
                          onClick={() => {
                            if (info.title === 'Phone') {
                              window.location.href = business.telHref;
                            } else if (info.title === 'Email') {
                              window.location.href = business.mailHref;
                            } else if (info.title === 'Office Address') {
                              window.open(business.mapUrl, '_blank', 'noopener,noreferrer');
                            }
                          }}
                        >
                          <T>{info.action}</T> →
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Emergency Contact */}
            <Card className="flex flex-1 flex-col justify-center bg-gradient-to-r from-red-500 to-red-600 text-white border-none">
              <CardContent className="p-6 text-center">
                <h4 className="font-bold text-xl mb-2"><T>{"Need to speak with the team?"}</T></h4>
                <p className="text-red-100 mb-4"><T>{"Call to confirm current hours, service coverage, and the next available appointment."}</T></p>
                <Button
                  className="bg-white text-red-600 hover:bg-red-50 font-bold rounded-full"
                  onClick={() => { window.location.href = business.telHref; }}
                ><T>{"Call "}</T><T>{business.phoneDisplay}</T>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

          {/* Service Options */}
          <div className="mt-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center"><T>{"Choose Your Service"}</T></h3>
            <div className="grid gap-4 md:grid-cols-2">
            {services.map((service, index) => (
              <Card key={service.title} className="bg-gradient-to-r from-white to-amber-50 border border-amber-200 hover:border-amber-400 hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-amber-100 group-hover:bg-amber-200 rounded-full p-3 transition-colors duration-300">
                      <T>{service.icon}</T>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800 text-lg mb-2"><T>{service.title}</T></h4>
                      <p className="text-gray-600 mb-2"><T>{service.description}</T></p>
                      <div className="flex items-center space-x-2 text-amber-700">
                        <Clock className="h-4 w-4" />
                        <span className="text-sm font-medium"><T>{service.timing}</T></span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          </div>
      </div>
    </section>
  );
}
