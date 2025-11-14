import React from 'react';
import { CheckCircle, Shield, FileText, Users, Phone, Mail, MapPin, DollarSign, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

export default function InsuranceAssistancePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-slate-700 to-gray-800 text-white">
        <div className="container mx-auto px-4 py-16 sm:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Agricultural Insurance Assistance
            </h1>
            <p className="text-xl sm:text-2xl mb-8 text-gray-200">
              Comprehensive support for crop insurance, claims assistance, and risk management solutions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact/raise-ticket"
                className="bg-white text-slate-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Get Insurance Help
              </Link>
              <Link
                href="/contact/faq"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-slate-800 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Services Overview */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-gray-800">
              Our Insurance Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-slate-50 to-gray-50 p-8 rounded-xl border border-slate-200">
                <div className="bg-slate-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <Shield className="w-8 h-8 text-slate-700" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Policy Selection</h3>
                <p className="text-gray-600 mb-4">
                  Expert guidance in choosing the right crop insurance policy tailored to your specific farming operations and risk profile.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-slate-500 mr-2" />Multi-Peril Crop Insurance</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-slate-500 mr-2" />Crop-Hail Insurance</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-slate-500 mr-2" />Revenue Protection</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-xl border border-blue-100">
                <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <FileText className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Claims Assistance</h3>
                <p className="text-gray-600 mb-4">
                  Professional support throughout the insurance claims process, from documentation to settlement negotiation.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-blue-500 mr-2" />Damage Assessment</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-blue-500 mr-2" />Documentation Support</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-blue-500 mr-2" />Claim Negotiation</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-xl border border-amber-100">
                <div className="bg-amber-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <AlertTriangle className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Risk Assessment</h3>
                <p className="text-gray-600 mb-4">
                  Comprehensive farm risk analysis and mitigation strategies to minimize potential losses and insurance costs.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />Weather Risk Analysis</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />Loss Prevention</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />Coverage Optimization</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Insurance Types */}
      <div className="py-16 bg-gradient-to-br from-slate-50 to-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-gray-800">
              Types of Agricultural Insurance
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center mb-6">
                  <Shield className="w-8 h-8 text-slate-600 mr-4" />
                  <h3 className="text-xl font-semibold text-gray-800">Multi-Peril Crop Insurance (MPCI)</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Comprehensive coverage against natural disasters including drought, flood, hail, wind, and disease.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Yield Protection</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Revenue Protection</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Whole Farm Revenue</li>
                </ul>
              </div>
              <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center mb-6">
                  <AlertTriangle className="w-8 h-8 text-slate-600 mr-4" />
                  <h3 className="text-xl font-semibold text-gray-800">Crop-Hail Insurance</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Specific coverage for hail damage with flexible coverage levels and quick claim settlements.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Flexible Coverage</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Quick Claims</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Supplemental Coverage</li>
                </ul>
              </div>
              <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center mb-6">
                  <DollarSign className="w-8 h-8 text-slate-600 mr-4" />
                  <h3 className="text-xl font-semibold text-gray-800">Livestock Insurance</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Protection for cattle, swine, and other livestock against death, disease, and weather events.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Mortality Coverage</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Disease Protection</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Weather Events</li>
                </ul>
              </div>
              <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center mb-6">
                  <FileText className="w-8 h-8 text-slate-600 mr-4" />
                  <h3 className="text-xl font-semibold text-gray-800">Farm Property Insurance</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Coverage for farm buildings, equipment, machinery, and infrastructure against damage and loss.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Building Coverage</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Equipment Protection</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Business Interruption</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Claims Process */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-gray-800">
              Insurance Claims Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
              <div className="text-center">
                <div className="bg-slate-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">1</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Report Loss</h3>
                <p className="text-gray-600">Contact us immediately after discovering damage or loss to initiate the claim process.</p>
              </div>
              <div className="text-center">
                <div className="bg-slate-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">2</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Documentation</h3>
                <p className="text-gray-600">Gather and submit all required documentation including photos and records.</p>
              </div>
              <div className="text-center">
                <div className="bg-slate-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">3</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Assessment</h3>
                <p className="text-gray-600">Professional assessment of damage and loss evaluation by our experts.</p>
              </div>
              <div className="text-center">
                <div className="bg-slate-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">4</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Negotiation</h3>
                <p className="text-gray-600">Expert negotiation with insurance companies to maximize your claim settlement.</p>
              </div>
              <div className="text-center">
                <div className="bg-slate-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">5</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Settlement</h3>
                <p className="text-gray-600">Final settlement and payment processing with ongoing support and follow-up.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits */}
      <div className="py-16 bg-gradient-to-br from-slate-50 to-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-gray-800">
              Benefits of Professional Insurance Assistance
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-slate-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">Maximized Settlements</h3>
                    <p className="text-gray-600">Professional negotiation ensures you receive the full compensation you deserve for your losses.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-slate-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">Faster Processing</h3>
                    <p className="text-gray-600">Expert guidance streamlines the claims process, reducing delays and accelerating settlements.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-slate-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">Reduced Stress</h3>
                    <p className="text-gray-600">Let professionals handle the complex paperwork and negotiations while you focus on farming.</p>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-slate-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">Expert Knowledge</h3>
                    <p className="text-gray-600">Benefit from deep understanding of insurance policies, coverage, and claim procedures.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-slate-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">Comprehensive Documentation</h3>
                    <p className="text-gray-600">Professional documentation and evidence gathering to support your claim effectively.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-slate-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">Ongoing Support</h3>
                    <p className="text-gray-600">Continuous support throughout the entire claims process and beyond.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-16 bg-gradient-to-r from-slate-700 to-gray-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-8">
              Protect Your Farm Investment
            </h2>
            <p className="text-xl mb-12 text-gray-300">
              Contact our insurance experts for comprehensive coverage and claims assistance.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center">
                <Phone className="w-8 h-8 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Call Us</h3>
                <p className="text-gray-300">+1 (555) 123-4567</p>
              </div>
              <div className="flex flex-col items-center">
                <Mail className="w-8 h-8 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Email Us</h3>
                <p className="text-gray-300">insurance@farmapp.com</p>
              </div>
              <div className="flex flex-col items-center">
                <MapPin className="w-8 h-8 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Visit Us</h3>
                <p className="text-gray-300">123 Farm Road, Agri City</p>
              </div>
            </div>
            <div className="mt-12">
              <Link
                href="/contact/raise-ticket"
                className="bg-white text-slate-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center"
              >
                Get Insurance Assistance
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}