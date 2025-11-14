import React from 'react';
import { TestTube, Leaf, MapPin, Clock, Phone, Mail, CheckCircle, Star, Users, Award, BarChart3, Download, Upload, Calendar, Shield, Search, Zap, TrendingUp, Apple, Wheat } from 'lucide-react';
import Link from 'next/link';

export default function CropTestingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-green-700 to-emerald-800 text-white">
        <div className="container mx-auto px-4 py-16 sm:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Crop Testing Laboratory
            </h1>
            <p className="text-xl sm:text-2xl mb-8 text-green-100">
              Comprehensive crop quality analysis for market compliance and nutritional assessment
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/labs/upload-reports"
                className="bg-white text-green-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Upload Sample
              </Link>
              <Link
                href="/labs/crop-testing#booking"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-800 transition-colors"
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
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-8 mb-12">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Most Popular</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Comprehensive</span>
                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">FSSAI Compliant</span>
              </div>
              
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Complete Crop Quality Analysis Package
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <p className="text-gray-600 mb-6">
                    Our comprehensive crop testing package analyzes 25+ parameters including nutritional content, 
                    contaminants, pesticide residues, and quality indicators. Get detailed recommendations for 
                    market compliance and nutritional assessment.
                  </p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3">
                      <TestTube className="w-5 h-5 text-green-600" />
                      <span className="text-gray-700">25+ Parameters Analyzed</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-green-600" />
                      <span className="text-gray-700">Results in 5-7 Working Days</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Award className="w-5 h-5 text-green-600" />
                      <span className="text-gray-700">NABL Accredited Laboratory</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-green-600" />
                      <span className="text-gray-700">Food Safety Expert Consultation</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Shield className="w-5 h-5 text-green-600" />
                      <span className="text-gray-700">FSSAI Compliance Certificate</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <Link
                      href="/labs/upload-reports"
                      className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                    >
                      Book Now
                    </Link>
                    <button className="border border-green-600 text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors">
                      Download Sample Report
                    </button>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg p-6">
                  <h3 className="text-lg font-semibold mb-4 text-gray-800">Package Includes</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Moisture Content Analysis</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Protein Content (Nitrogen)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Carbohydrates & Sugars</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Fat & Oil Content</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Fiber Content</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Vitamin Profile (A, C, E, B-complex)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Mineral Content (Ca, Fe, Zn, Mg, K)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Pesticide Residue Analysis</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Heavy Metals (Pb, Cd, Hg, As)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Microbiological Safety</span>
                    </li>
                  </ul>
                  
                  <div className="mt-6 p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-lg font-semibold text-gray-800">Package Price:</span>
                      <span className="text-2xl font-bold text-green-600">₹4,500</span>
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
      <div className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
              Crop Testing Packages
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Basic Nutritional Analysis */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">Basic</span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">Nutrition</span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Basic Nutritional Analysis
                </h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <TestTube className="w-4 h-4" />
                    <span>8 Parameters</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>3-4 Working Days</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Award className="w-4 h-4" />
                    <span>Standard Lab</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Apple className="w-4 h-4" />
                    <span>Basic Nutrition</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">4.5</span>
                    <span className="text-sm text-gray-500">(234)</span>
                  </div>
                  <span className="text-lg font-bold text-gray-800">₹1,500</span>
                </div>
                
                <div className="flex gap-2">
                  <Link
                    href="/labs/upload-reports"
                    className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors text-center"
                  >
                    Book Now
                  </Link>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    Details
                  </button>
                </div>
              </div>

              {/* Pesticide Residue Testing */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-medium">Safety</span>
                  <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs font-medium">Residue</span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Pesticide Residue Analysis
                </h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <TestTube className="w-4 h-4" />
                    <span>50+ Pesticides</span>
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
                    <Search className="w-4 h-4" />
                    <span>Multi-residue Analysis</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">4.8</span>
                    <span className="text-sm text-gray-500">(312)</span>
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

              {/* Heavy Metals Testing */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs font-medium">Safety</span>
                  <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-medium">Contaminants</span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Heavy Metals Analysis
                </h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <TestTube className="w-4 h-4" />
                    <span>10 Heavy Metals</span>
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
                    <BarChart3 className="w-4 h-4" />
                    <span>ICP-MS Analysis</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">4.7</span>
                    <span className="text-sm text-gray-500">(156)</span>
                  </div>
                  <span className="text-lg font-bold text-gray-800">₹2,800</span>
                </div>
                
                <div className="flex gap-2">
                  <Link
                    href="/labs/upload-reports"
                    className="flex-1 bg-orange-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-orange-700 transition-colors text-center"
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
                  <span className="bg-teal-100 text-teal-800 px-2 py-1 rounded text-xs font-medium">Biological</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">Safety</span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Microbiological Safety Test
                </h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <TestTube className="w-4 h-4" />
                    <span>15 Microorganisms</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>3-5 Working Days</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Award className="w-4 h-4" />
                    <span>NABL Accredited</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Shield className="w-4 h-4" />
                    <span>Pathogen Detection</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">4.9</span>
                    <span className="text-sm text-gray-500">(89)</span>
                  </div>
                  <span className="text-lg font-bold text-gray-800">₹2,200</span>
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

              {/* GMO Testing */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs font-medium">GMO</span>
                  <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded text-xs font-medium">Genetic</span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  GMO Detection Test
                </h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <TestTube className="w-4 h-4" />
                    <span>Genetic Modification</span>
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
                    <Zap className="w-4 h-4" />
                    <span>PCR Analysis</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">4.8</span>
                    <span className="text-sm text-gray-500">(45)</span>
                  </div>
                  <span className="text-lg font-bold text-gray-800">₹8,500</span>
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

              {/* Shelf Life Testing */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded text-xs font-medium">Storage</span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">Stability</span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Shelf Life & Stability Test
                </h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <TestTube className="w-4 h-4" />
                    <span>Stability Parameters</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>30-90 Days Study</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Award className="w-4 h-4" />
                    <span>NABL Accredited</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <TrendingUp className="w-4 h-4" />
                    <span>Storage Conditions</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">4.6</span>
                    <span className="text-sm text-gray-500">(78)</span>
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
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Upload className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">1. Book Testing</h3>
                <p className="text-gray-600">Choose your testing package and book online or visit our lab</p>
              </div>
              <div className="text-center">
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">2. Sample Collection</h3>
                <p className="text-gray-600">Collect crop sample using our provided kit or get professional collection</p>
              </div>
              <div className="text-center">
                <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">3. Lab Analysis</h3>
                <p className="text-gray-600">Our NABL accredited lab performs comprehensive analysis</p>
              </div>
              <div className="text-center">
                <div className="bg-lime-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Download className="w-8 h-8 text-lime-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">4. Get Results</h3>
                <p className="text-gray-600">Receive detailed report with recommendations via email and dashboard</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Crop Categories */}
      <div className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
              Crops We Test
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <Wheat className="w-6 h-6 text-amber-600" />
                  <h3 className="text-lg font-semibold text-gray-800">Cereals & Grains</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Wheat, Rice, Maize, Barley, Oats, Millets, Sorghum
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Protein content</li>
                  <li>• Gluten analysis</li>
                  <li>• Moisture content</li>
                  <li>• Aflatoxin testing</li>
                </ul>
              </div>
              
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <Leaf className="w-6 h-6 text-green-600" />
                  <h3 className="text-lg font-semibold text-gray-800">Pulses & Legumes</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Lentils, Chickpeas, Beans, Peas, Soybeans, Groundnuts
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Protein quality</li>
                  <li>• Amino acid profile</li>
                  <li>• Anti-nutritional factors</li>
                  <li>• Contaminant testing</li>
                </ul>
              </div>
              
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <Apple className="w-6 h-6 text-red-600" />
                  <h3 className="text-lg font-semibold text-gray-800">Fruits & Vegetables</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Fresh, Processed, Frozen, Dried fruits and vegetables
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Vitamin content</li>
                  <li>• Pesticide residues</li>
                  <li>• Microbial safety</li>
                  <li>• Shelf life testing</li>
                </ul>
              </div>
              
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <Zap className="w-6 h-6 text-purple-600" />
                  <h3 className="text-lg font-semibold text-gray-800">Spices & Condiments</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Turmeric, Chili, Pepper, Cardamom, Cumin, Coriander
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Active compounds</li>
                  <li>• Essential oils</li>
                  <li>• Aflatoxin testing</li>
                  <li>• Adulteration check</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Section */}
      <div id="booking" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
              Book Your Crop Testing
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-gray-800">Why Choose Our Crop Lab?</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-800">NABL Accredited</h4>
                      <p className="text-gray-600">Government recognized laboratory with international standards</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Expert Team</h4>
                      <p className="text-gray-600">Qualified food scientists and agricultural analysts</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-800">FSSAI Compliance</h4>
                      <p className="text-gray-600">Testing as per Food Safety and Standards Authority guidelines</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Fast Results</h4>
                      <p className="text-gray-600">Quick turnaround time without compromising accuracy</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-gray-800">Quick Booking</h3>
                <div className="bg-green-50 rounded-lg p-6 border border-green-200">
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Select Testing Package
                      </label>
                      <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                        <option value="">Choose a package</option>
                        <option value="basic">Basic Nutrition - ₹1,500</option>
                        <option value="comprehensive">Comprehensive - ₹4,500</option>
                        <option value="pesticide">Pesticide Residue - ₹3,500</option>
                        <option value="heavy-metals">Heavy Metals - ₹2,800</option>
                        <option value="microbiological">Microbiological - ₹2,200</option>
                        <option value="gmo">GMO Detection - ₹8,500</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Crop Type
                      </label>
                      <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                        <option value="">Select crop type</option>
                        <option value="cereals">Cereals & Grains</option>
                        <option value="pulses">Pulses & Legumes</option>
                        <option value="fruits">Fruits</option>
                        <option value="vegetables">Vegetables</option>
                        <option value="spices">Spices & Condiments</option>
                        <option value="oilseeds">Oilseeds</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Location/Address
                      </label>
                      <textarea
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        rows={3}
                        placeholder="Enter your location or address"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Contact Number
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors"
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
      <div className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              Need Help with Crop Testing?
            </h2>
            <p className="text-xl text-gray-600 mb-12">
              Our lab team is available to assist you with testing queries and crop quality guidance.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center">
                <Phone className="w-8 h-8 text-green-600 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Call Us</h3>
                <p className="text-gray-600">+91 98765 43210</p>
              </div>
              <div className="flex flex-col items-center">
                <Mail className="w-8 h-8 text-green-600 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Email Us</h3>
                <p className="text-gray-600">croplabs@farmapp.com</p>
              </div>
              <div className="flex flex-col items-center">
                <MapPin className="w-8 h-8 text-green-600 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Lab Location</h3>
                <p className="text-gray-600">Visit Our Lab</p>
              </div>
            </div>
            <div className="mt-12">
              <Link
                href="/contact/raise-ticket"
                className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors inline-flex items-center"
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