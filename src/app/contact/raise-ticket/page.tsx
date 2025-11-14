"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Ticket, Mail, Phone, User, MessageSquare, Upload, AlertCircle, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

export default function RaiseTicketPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: '',
    subject: '',
    description: '',
    priority: 'medium'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 2000);
  };

  const categories = [
    { value: 'account', label: 'Account Issues' },
    { value: 'orders', label: 'Orders & Payments' },
    { value: 'technical', label: 'Technical Issues' },
    { value: 'products', label: 'Product Information' },
    { value: 'delivery', label: 'Delivery Issues' },
    { value: 'general', label: 'General Inquiry' }
  ];

  const priorities = [
    { value: 'low', label: 'Low - General Question' },
    { value: 'medium', label: 'Medium - Need Help Soon' },
    { value: 'high', label: 'High - Urgent Issue' },
    { value: 'critical', label: 'Critical - System Down' }
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center px-4" suppressHydrationWarning={true}>
        <Card className="max-w-md w-full text-center" suppressHydrationWarning={true}>
          <CardHeader suppressHydrationWarning={true}>
            <div className="flex justify-center mb-4" suppressHydrationWarning={true}>
              <div className="p-3 bg-green-100 rounded-full" suppressHydrationWarning={true}>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <CardTitle className="text-2xl" suppressHydrationWarning={true}>Ticket Submitted Successfully!</CardTitle>
            <CardDescription suppressHydrationWarning={true}>
              Your support ticket has been received. We'll get back to you within 24 hours.
            </CardDescription>
          </CardHeader>
          <CardContent suppressHydrationWarning={true}>
            <div className="space-y-4" suppressHydrationWarning={true}>
              <div className="bg-gray-50 rounded-lg p-4" suppressHydrationWarning={true}>
                <p className="text-sm text-gray-600" suppressHydrationWarning={true}>
                  <strong>Ticket ID:</strong> #TKT-{Date.now().toString().slice(-6)}
                </p>
                <p className="text-sm text-gray-600" suppressHydrationWarning={true}>
                  <strong>Category:</strong> {categories.find(c => c.value === formData.category)?.label}
                </p>
                <p className="text-sm text-gray-600" suppressHydrationWarning={true}>
                  <strong>Priority:</strong> {priorities.find(p => p.value === formData.priority)?.label}
                </p>
              </div>
              <p className="text-sm text-gray-600" suppressHydrationWarning={true}>
                You'll receive an email confirmation at {formData.email} with all the details.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center" suppressHydrationWarning={true}>
                <Link href="/contact/help-support" suppressHydrationWarning={true}>
                  <Button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800" suppressHydrationWarning={true}>
                    Back to Help Center
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      category: '',
                      subject: '',
                      description: '',
                      priority: 'medium'
                    });
                  }}
                  suppressHydrationWarning={true}
                >
                  Submit Another Ticket
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50" suppressHydrationWarning={true}>
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <div className="text-center mb-12" suppressHydrationWarning={true}>
          <div className="flex justify-center mb-4" suppressHydrationWarning={true}>
            <div className="p-3 bg-orange-100 rounded-full" suppressHydrationWarning={true}>
              <Ticket className="w-8 h-8 text-orange-600" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" suppressHydrationWarning={true}>
            Raise Support Ticket
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto" suppressHydrationWarning={true}>
            Submit a support ticket and our team will get back to you as soon as possible.
          </p>
        </div>

        <div className="max-w-2xl mx-auto" suppressHydrationWarning={true}>
          <Card className="shadow-lg" suppressHydrationWarning={true}>
            <CardHeader suppressHydrationWarning={true}>
              <CardTitle suppressHydrationWarning={true}>Ticket Information</CardTitle>
              <CardDescription suppressHydrationWarning={true}>
                Please fill out all the required fields to help us assist you better.
              </CardDescription>
            </CardHeader>
            <CardContent suppressHydrationWarning={true}>
              <form onSubmit={handleSubmit} className="space-y-6" suppressHydrationWarning={true}>
                {/* Personal Information */}
                <div className="space-y-4" suppressHydrationWarning={true}>
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2" suppressHydrationWarning={true}>
                    <User className="w-5 h-5" />
                    Personal Information
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-4" suppressHydrationWarning={true}>
                    <div suppressHydrationWarning={true}>
                      <Label htmlFor="name" suppressHydrationWarning={true}>Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                        suppressHydrationWarning={true}
                      />
                    </div>
                    
                    <div suppressHydrationWarning={true}>
                      <Label htmlFor="email" suppressHydrationWarning={true}>Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                        suppressHydrationWarning={true}
                      />
                    </div>
                  </div>
                  
                  <div suppressHydrationWarning={true}>
                    <Label htmlFor="phone" suppressHydrationWarning={true}>Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="mt-1"
                      suppressHydrationWarning={true}
                    />
                  </div>
                </div>

                {/* Ticket Details */}
                <div className="space-y-4" suppressHydrationWarning={true}>
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2" suppressHydrationWarning={true}>
                    <MessageSquare className="w-5 h-5" />
                    Ticket Details
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-4" suppressHydrationWarning={true}>
                    <div suppressHydrationWarning={true}>
                      <Label htmlFor="category" suppressHydrationWarning={true}>Category *</Label>
                      <Select
                        value={formData.category}
                        onValueChange={(value) => handleSelectChange('category', value)}
                        required
                      >
                        <SelectTrigger className="mt-1" suppressHydrationWarning={true}>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent suppressHydrationWarning={true}>
                          {categories.map((category) => (
                            <SelectItem key={category.value} value={category.value} suppressHydrationWarning={true}>
                              {category.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div suppressHydrationWarning={true}>
                      <Label htmlFor="priority" suppressHydrationWarning={true}>Priority Level *</Label>
                      <Select
                        value={formData.priority}
                        onValueChange={(value) => handleSelectChange('priority', value)}
                        required
                      >
                        <SelectTrigger className="mt-1" suppressHydrationWarning={true}>
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                        <SelectContent suppressHydrationWarning={true}>
                          {priorities.map((priority) => (
                            <SelectItem key={priority.value} value={priority.value} suppressHydrationWarning={true}>
                              {priority.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div suppressHydrationWarning={true}>
                    <Label htmlFor="subject" suppressHydrationWarning={true}>Subject *</Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="mt-1"
                      placeholder="Brief description of your issue"
                      suppressHydrationWarning={true}
                    />
                  </div>
                  
                  <div suppressHydrationWarning={true}>
                    <Label htmlFor="description" suppressHydrationWarning={true}>Description *</Label>
                    <Textarea
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      required
                      className="mt-1 min-h-[120px]"
                      placeholder="Please provide detailed information about your issue..."
                      suppressHydrationWarning={true}
                    />
                  </div>
                </div>

                {/* File Upload (Optional) */}
                <div className="space-y-4" suppressHydrationWarning={true}>
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2" suppressHydrationWarning={true}>
                    <Upload className="w-5 h-5" />
                    Attachments (Optional)
                  </h3>
                  
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-400 transition-colors" suppressHydrationWarning={true}>
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-2" suppressHydrationWarning={true}>
                      Drag and drop files here, or click to select files
                    </p>
                    <p className="text-xs text-gray-500" suppressHydrationWarning={true}>
                      Supported formats: JPG, PNG, PDF, DOC (Max 5MB per file)
                    </p>
                    <input
                      type="file"
                      className="hidden"
                      accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
                      multiple
                      suppressHydrationWarning={true}
                    />
                  </div>
                </div>

                {/* Important Notice */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3" suppressHydrationWarning={true}>
                  <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div suppressHydrationWarning={true}>
                    <p className="text-sm text-blue-800 font-medium" suppressHydrationWarning={true}>Response Time</p>
                    <p className="text-sm text-blue-700" suppressHydrationWarning={true}>
                      Low Priority: 24-48 hours | Medium Priority: 12-24 hours | High Priority: 4-8 hours | Critical: 1-2 hours
                    </p>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex justify-center" suppressHydrationWarning={true}>
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 px-8"
                    suppressHydrationWarning={true}
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" suppressHydrationWarning={true}></div>
                        Submitting...
                      </>
                    ) : (
                      'Submit Ticket'
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Quick Links */}
        <div className="max-w-2xl mx-auto mt-8 bg-white rounded-2xl shadow-lg p-6" suppressHydrationWarning={true}>
          <h3 className="text-lg font-semibold text-gray-900 text-center mb-4" suppressHydrationWarning={true}>
            Need Immediate Help?
          </h3>
          <div className="flex flex-col sm:flex-row gap-3 justify-center" suppressHydrationWarning={true}>
            <Link href="/contact/help-support" suppressHydrationWarning={true}>
              <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-50" suppressHydrationWarning={true}>
                Contact Support
              </Button>
            </Link>
            <Link href="/contact/faq" suppressHydrationWarning={true}>
              <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50" suppressHydrationWarning={true}>
                Browse FAQ
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}