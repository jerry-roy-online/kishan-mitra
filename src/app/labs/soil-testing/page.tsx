import React from 'react';
import { TestTube, MapPin, Clock, Phone, Mail, CheckCircle, Star, Users, Award, Leaf, Calculator, FileText, Download, Upload, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function SoilTestingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-emerald-700 to-teal-800 text-white">
        <div className="container mx-auto px-4 py-16 sm:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Soil Testing Laboratory
            </h1>
            <p className="text-xl sm:text-2xl mb-8 text-emerald-100">
              Accurate soil analysis for optimal crop yield and sustainable farming
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/labs/upload-reports"
                className="bg-white text-emerald-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Upload Sample
              </Link>
              <Link
                href="/labs/soil-testing#booking"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-emerald-800 transition-colors"
              >
                Book Testing
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Testing Package */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-8 mb-12">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-medium">Most Popular</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Comprehensive</span>
                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">NABL Accredited</span>
              </div>
              
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Complete Soil Health Analysis Package
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <p className="text-gray-600 mb-6">
                    Our comprehensive soil testing package analyzes 15+ parameters including pH, nutrients, organic matter, 
                    and contaminants. Get detailed recommendations for optimal crop yield and soil health improvement.
                  </p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3">
                      <TestTube className="w-5 h-5 text-emerald-600" />
                      <span className="text-gray-700">15+ Parameters Analyzed</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-emerald-600" />
                      <span className="text-gray-700">Results in 3-5 Working Days</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Award className="w-5 h-5 text-emerald-600" />
                      <span className="text-gray-700">NABL Accredited Laboratory</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-emerald-600" />
                      <span className="text-gray-700">Expert Agronomist Consultation</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-emerald-600" />
                      <span className="text-gray-700">Detailed Report with Recommendations</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <Link
                      href="/labs/upload-reports"
                      className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
                    >
                      Book Now
                    </Link>
                    <button className="border border-emerald-600 text-emerald-600 px-6 py-3 rounded-lg font-semibold hover:bg-emerald-50 transition-colors">
                      Download Sample Report
                    </button>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg p-6">
                  <h3 className="text-lg font-semibold mb-4 text-gray-800">Package Includes</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Soil pH Analysis</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Organic Carbon Content</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">NPK (Nitrogen, Phosphorus, Potassium)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Micronutrients (Zn, Fe, Mn, Cu, B)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Electrical Conductivity (EC)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Soil Texture Analysis</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Water Holding Capacity</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Cation Exchange Capacity</span>
                    </li>
                  </ul>
                  
                  <div className="mt-6 p-4 bg-emerald-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-lg font-semibold text-gray-800">Package Price:</span>
                      <span className="text-2xl font-bold text-emerald-600">₹2,500</span>
                    </div>
                    <p className="text-sm text-gray-600">Includes sample collection kit</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testing Packages */}
      <div className="py-16 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
              Soil Testing Packages
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Basic Package */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">Basic</span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">Essential</span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Basic Soil Test
                </h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <TestTube className="w-4 h-4" />
                    <span>6 Parameters</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>2-3 Working Days</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Award className="w-4 h-4" />
                    <span>Standard Lab</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <FileText className="w-4 h-4" />
                    <span>Basic Report</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">4.5</span>
                    <span className="text-sm text-gray-500">(234)</span>
                  </div>
                  <span className="text-lg font-bold text-gray-800">₹800</span>
                </div>
                
                <div className="flex gap-2">
                  <Link
                    href="/labs/upload-reports"
                    className="flex-1 bg-emerald-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-emerald-700 transition-colors text-center"
                  >
                    Book Now
                  </Link>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    Details
                  </button>
                </div>
              </div>

              {/* Standard Package */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">Standard</span>
                  <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs font-medium">Popular</span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Standard Soil Analysis
                </h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <TestTube className="w-4 h-4" />
                    <span>10 Parameters</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>3-4 Working Days</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Award className="w-4 h-4" />
                    <span>NABL Accredited</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <FileText className="w-4 h-4" />
                    <span>Detailed Report</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">4.7</span>
                    <span className="text-sm text-gray-500">(445)</span>
                  </div>
                  <span className="text-lg font-bold text-gray-800">₹1,500</span>
                </div>
                
                <div className="flex gap-2">
                  <Link
                    href="/labs/upload-reports"
                    className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors text-center"
                  >
                    Book Now
                  </Link>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    Details
                  </button>
                </div>
              </div>

              {/* Premium Package */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs font-medium">Premium</span>
                  <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-medium">Comprehensive</span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Advanced Soil Health
                </h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <TestTube className="w-4 h-4" />
                    <span>15+ Parameters</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>4-5 Working Days</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Award className="w-4 h-4" />
                    <span>NABL Accredited</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>Expert Consultation</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">4.9</span>
                    <span className="text-sm text-gray-500">(567)</span>
                  </div>
                  <span className="text-lg font-bold text-gray-800">₹2,500</span>
                </div>
                
                <div className="flex gap-2">
                  <Link
                    href="/labs/upload-reports"
                    className="flex-1 bg-purple-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-purple-700 transition-colors text-center"
                  >
                    Book Now
                  </Link>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    Details
                  </button>
                </div>
              </div>

              {/* Contamination Testing */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-medium">Contamination</span>
                  <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs font-medium">Safety</span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Heavy Metals & Contaminants
                </h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <TestTube className="w-4 h-4" />
                    <span>Heavy Metals (Pb, Cd, Hg, As)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>5-7 Working Days</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Award className="w-4 h-4" />
                    <span>NABL Accredited</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <FileText className="w-4 h-4" />
                    <span>Compliance Report</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">4.8</span>
                    <span className="text-sm text-gray-500">(123)</span>
                  </div>
                  <span className="text-lg font-bold text-gray-800">₹3,500</span>
                </div>
                
                <div className="flex gap-2">
                  <Link
                    href="/labs/upload-reports"
                    className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-red-700 transition-colors text-center"
                  >
                    Book Now
                  </Link>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    Details
                  </button>
                </div>
              </div>

              {/* Microbiological Testing */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">Biological</span>
                  <span className="bg-teal-100 text-teal-800 px-2 py-1 rounded text-xs font-medium">Microbial</span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Soil Microbiome Analysis
                </h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <TestTube className="w-4 h-4" />
                    <span>Bacterial & Fungal Count</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>7-10 Working Days</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Award className="w-4 h-4" />
                    <span>Advanced Lab</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Leaf className="w-4 h-4" />
                    <span>Soil Health Score</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">4.9</span>
                    <span className="text-sm text-gray-500">(89)</span>
                  </div>
                  <span className="text-lg font-bold text-gray-800">₹4,500</span>
                </div>
                
                <div className="flex gap-2">
                  <Link
                    href="/labs/upload-reports"
                    className="flex-1 bg-teal-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-teal-700 transition-colors text-center"
                  >
                    Book Now
                  </Link>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    Details
                  </button>
                </div>
              </div>

              {/* Custom Testing */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded text-xs font-medium">Custom</span>
                  <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs font-medium">Tailored</span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Custom Testing Package
                </h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calculator className="w-4 h-4" />
                    <span>Choose Your Parameters</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>Varies by Selection</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Award className="w-4 h-4" />
                    <span>NABL Accredited</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>Custom Consultation</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">4.8</span>
                    <span className="text-sm text-gray-500">(156)</span>
                  </div>
                  <span className="text-lg font-bold text-gray-800">Custom</span>
                </div>
                
                <div className="flex gap-2">
                  <Link
                    href="/contact/raise-ticket"
                    className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-indigo-700 transition-colors text-center"
                  >
                    Get Quote
                  </Link>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sample Collection Process */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
              How It Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Upload className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">1. Book Testing</h3>
                <p className="text-gray-600">Choose your testing package and book online or visit our lab</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TestTube className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">2. Sample Collection</h3>
                <p className="text-gray-600">Collect soil sample using our provided kit or get professional collection</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">3. Lab Analysis</h3>
                <p className="text-gray-600">Our NABL accredited lab performs comprehensive analysis</p>
              </div>
              <div className="text-center">
                <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Download className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">4. Get Results</h3>
                <p className="text-gray-600">Receive detailed report with recommendations via email and dashboard</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Section */}
      <div id="booking" className="py-16 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
              Book Your Soil Testing
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-gray-800">Why Choose Our Lab?</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-800">NABL Accredited</h4>
                      <p className="text-gray-600">Government recognized laboratory with international standards</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Expert Team</h4>
                      <p className="text-gray-600">Qualified agronomists and soil scientists for accurate analysis</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Fast Results</h4>
                      <p className="text-gray-600">Quick turnaround time without compromising accuracy</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Actionable Insights</h4>
                      <p className="text-gray-600">Practical recommendations for soil improvement and crop selection</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-gray-800">Quick Booking</h3>
                <div className="bg-white rounded-lg p-6 border border-gray-200">
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Select Testing Package
                      </label>
                      <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent">
                        <option value="">Choose a package</option>
                        <option value="basic">Basic Soil Test - ₹800</option>
                        <option value="standard">Standard Analysis - ₹1,500</option>
                        <option value="premium">Advanced Health - ₹2,500</option>
                        <option value="contamination">Contamination Test - ₹3,500</option>
                        <option value="microbiome">Microbiome Analysis - ₹4,500</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Sample Collection Method
                      </label>
                      <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent">
                        <option value="">Select collection method</option>
                        <option value="self">Self Collection (Free kit)</option>
                        <option value="professional">Professional Collection (+₹500)</option>
                        <option value="lab-visit">Lab Visit</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Location/Address
                      </label>
                      <textarea
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        rows={3}
                        placeholder="Enter your farm location or address"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Contact Number
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-emerald-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
                    >
                      Book Testing
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Support */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              Need Help with Soil Testing?
            </h2>
            <p className="text-xl text-gray-600 mb-12">
              Our lab team is available to assist you with testing queries and sample collection guidance.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center">
                <Phone className="w-8 h-8 text-emerald-600 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Call Us</h3>
                <p className="text-gray-600">+91 98765 43210</p>
              </div>
              <div className="flex flex-col items-center">
                <Mail className="w-8 h-8 text-emerald-600 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Email Us</h3>
                <p className="text-gray-600">labs@farmapp.com</p>
              </div>
              <div className="flex flex-col items-center">
                <MapPin className="w-8 h-8 text-emerald-600 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Lab Location</h3>
                <p className="text-gray-600">Visit Our Lab</p>
              </div>
            </div>
            <div className="mt-12">
              <Link
                href="/contact/raise-ticket"
                className="bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors inline-flex items-center"
              >
                Get Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}