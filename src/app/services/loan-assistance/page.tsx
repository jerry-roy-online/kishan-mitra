import React from 'react';
import { CheckCircle, DollarSign, FileText, Users, Phone, Mail, MapPin, TrendingUp, Calendar, Percent } from 'lucide-react';
import Link from 'next/link';

export default function LoanAssistancePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-emerald-700 to-teal-800 text-white">
        <div className="container mx-auto px-4 py-16 sm:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Agricultural Loan Assistance
            </h1>
            <p className="text-xl sm:text-2xl mb-8 text-gray-200">
              Expert guidance and support for farm loans, agricultural financing, and credit solutions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact/raise-ticket"
                className="bg-white text-emerald-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Apply for Loan
              </Link>
              <Link
                href="/contact/faq"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-emerald-800 transition-colors"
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
              Our Loan Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-xl border border-emerald-100">
                <div className="bg-emerald-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <DollarSign className="w-8 h-8 text-emerald-700" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Farm Operating Loans</h3>
                <p className="text-gray-600 mb-4">
                  Short-term financing for seasonal crop production, livestock operations, and farm management expenses.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-emerald-500 mr-2" />Crop Production</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-emerald-500 mr-2" />Livestock Operations</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-emerald-500 mr-2" />Equipment Maintenance</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-xl border border-blue-100">
                <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <FileText className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Farm Ownership Loans</h3>
                <p className="text-gray-600 mb-4">
                  Long-term financing for land purchase, farm expansion, and major infrastructure improvements.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-blue-500 mr-2" />Land Purchase</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-blue-500 mr-2" />Farm Expansion</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-blue-500 mr-2" />Infrastructure Development</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-xl border border-amber-100">
                <div className="bg-amber-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <TrendingUp className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Equipment Financing</h3>
                <p className="text-gray-600 mb-4">
                  Specialized loans for agricultural machinery, irrigation systems, and technology investments.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />Machinery Purchase</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />Irrigation Systems</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />Technology Upgrades</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Loan Types */}
      <div className="py-16 bg-gradient-to-br from-slate-50 to-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-gray-800">
              Agricultural Loan Programs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center mb-6">
                  <DollarSign className="w-8 h-8 text-emerald-600 mr-4" />
                  <h3 className="text-xl font-semibold text-gray-800">FSA Loans</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Government-backed loans with favorable terms for farmers who cannot obtain commercial credit.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Direct Loans</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Operating Loans</li>
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Ownership Loans</li>
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Emergency Loans</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Guaranteed Loans</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Commercial Lenders</li>
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Risk Protection</li>
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Better Terms</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center mb-6">
                  <Percent className="w-8 h-8 text-emerald-600 mr-4" />
                  <h3 className="text-xl font-semibold text-gray-800">Commercial Loans</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Traditional bank loans and credit lines tailored for agricultural operations and expansion.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Term Loans</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Fixed Rates</li>
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Flexible Terms</li>
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Large Amounts</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Credit Lines</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Revolving Credit</li>
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Seasonal Access</li>
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Pay-as-You-Use</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center mb-6">
                  <Users className="w-8 h-8 text-emerald-600 mr-4" />
                  <h3 className="text-xl font-semibold text-gray-800">Beginning Farmer Loans</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Specialized programs for new and beginning farmers with reduced requirements and enhanced support.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Benefits</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Lower Down Payment</li>
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Reduced Interest</li>
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Training Programs</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Eligibility</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />10 Years or Less</li>
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Educational Requirements</li>
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Business Plan</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center mb-6">
                  <Calendar className="w-8 h-8 text-emerald-600 mr-4" />
                  <h3 className="text-xl font-semibold text-gray-800">Microloans</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Small, short-term loans designed for smaller farms and specific operational needs.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Features</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Up to $50,000</li>
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Simplified Process</li>
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Quick Approval</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Uses</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Equipment Purchase</li>
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Input Costs</li>
                      <li className="flex items-center"><CheckCircle className="w-3 h-3 text-emerald-500 mr-2" />Marketing Expenses</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Loan Process */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-gray-800">
              Agricultural Loan Application Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
              <div className="text-center">
                <div className="bg-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">1</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Consultation</h3>
                <p className="text-gray-600">Free consultation to assess your financing needs and determine the best loan options.</p>
              </div>
              <div className="text-center">
                <div className="bg-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">2</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Documentation</h3>
                <p className="text-gray-600">Gather and prepare all required financial documents, farm records, and application materials.</p>
              </div>
              <div className="text-center">
                <div className="bg-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">3</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Application</h3>
                <p className="text-gray-600">Complete and submit loan applications to appropriate lenders with professional guidance.</p>
              </div>
              <div className="text-center">
                <div className="bg-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">4</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Review</h3>
                <p className="text-gray-600">Lender review and underwriting process with expert support and follow-up.</p>
              </div>
              <div className="text-center">
                <div className="bg-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">5</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Approval</h3>
                <p className="text-gray-600">Loan approval and final terms negotiation to secure the best possible rates.</p>
              </div>
              <div className="text-center">
                <div className="bg-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">6</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Funding</h3>
                <p className="text-gray-600">Loan closing and fund disbursement with ongoing support and monitoring.</p>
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
              Benefits of Professional Loan Assistance
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-emerald-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">Better Approval Rates</h3>
                    <p className="text-gray-600">Professional application preparation significantly increases your chances of loan approval.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-emerald-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">Lower Interest Rates</h3>
                    <p className="text-gray-600">Expert negotiation and lender comparison help secure the most competitive rates.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-emerald-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">Faster Processing</h3>
                    <p className="text-gray-600">Streamlined application process reduces delays and accelerates funding.</p>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-emerald-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">Multiple Options</h3>
                    <p className="text-gray-600">Access to various lenders and loan programs to find the best fit for your needs.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-emerald-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">Reduced Paperwork</h3>
                    <p className="text-gray-600">Professional assistance with complex documentation and application requirements.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-emerald-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">Ongoing Support</h3>
                    <p className="text-gray-600">Continuous support throughout the loan process and beyond.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-16 bg-gradient-to-r from-emerald-700 to-teal-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-8">
              Secure Your Farm's Financial Future
            </h2>
            <p className="text-xl mb-12 text-gray-200">
              Contact our loan specialists for comprehensive agricultural financing solutions.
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
                <p className="text-gray-300">loans@farmapp.com</p>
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
                className="bg-white text-emerald-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center"
              >
                Get Loan Assistance
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}