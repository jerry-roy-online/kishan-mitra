import React from 'react';
import { CheckCircle, Map, Satellite, Ruler, Phone, Mail, MapPin, BarChart3, Layers, Leaf, Droplets } from 'lucide-react';
import Link from 'next/link';

export default function FarmMappingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="container mx-auto px-4 py-16 sm:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Precision Farm Mapping Services
            </h1>
            <p className="text-xl sm:text-2xl mb-8 text-emerald-100">
              High-resolution aerial mapping and analysis for optimized farm management
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact/raise-ticket"
                className="bg-white text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-50 transition-colors"
              >
                Book Mapping Service
              </Link>
              <Link
                href="/contact/faq"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-emerald-600 transition-colors"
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
              Our Farm Mapping Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-xl border border-emerald-100">
                <div className="bg-emerald-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <Satellite className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Aerial Survey Mapping</h3>
                <p className="text-gray-600 mb-4">
                  High-resolution aerial photography and mapping using advanced drone technology for comprehensive field analysis.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-emerald-500 mr-2" />4K Resolution Imagery</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-emerald-500 mr-2" />Orthomosaic Maps</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-emerald-500 mr-2" />3D Terrain Models</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-xl border border-blue-100">
                <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <BarChart3 className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Crop Health Analysis</h3>
                <p className="text-gray-600 mb-4">
                  Multispectral imaging and vegetation analysis to monitor crop health and identify problem areas.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-blue-500 mr-2" />NDVI Analysis</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-blue-500 mr-2" />Stress Detection</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-blue-500 mr-2" />Growth Monitoring</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-xl border border-amber-100">
                <div className="bg-amber-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <Ruler className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Precision Measurement</h3>
                <p className="text-gray-600 mb-4">
                  Accurate field measurements, boundary mapping, and area calculations for precise farm management.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />Boundary Mapping</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />Area Calculations</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />Elevation Mapping</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Technology Features */}
      <div className="py-16 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-gray-800">
              Advanced Mapping Technology
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start">
                  <Satellite className="w-6 h-6 text-emerald-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">Multispectral Imaging</h3>
                    <p className="text-gray-600">Advanced sensors capturing data beyond visible spectrum for detailed crop health analysis.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Map className="w-6 h-6 text-emerald-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">RTK GPS Technology</h3>
                    <p className="text-gray-600">Centimeter-level accuracy positioning for precise mapping and measurements.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Layers className="w-6 h-6 text-emerald-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">3D Modeling</h3>
                    <p className="text-gray-600">Photogrammetry technology creating detailed 3D terrain and crop models.</p>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-start">
                  <BarChart3 className="w-6 h-6 text-emerald-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">AI-Powered Analysis</h3>
                    <p className="text-gray-600">Machine learning algorithms for automated crop health assessment and anomaly detection.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-emerald-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">Cloud Processing</h3>
                    <p className="text-gray-600">Fast cloud-based data processing and analysis with secure online access to results.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Ruler className="w-6 h-6 text-emerald-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">High Resolution</h3>
                    <p className="text-gray-600">Ultra-high resolution imagery with ground sample distance as low as 1cm per pixel.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Applications */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-gray-800">
              Mapping Applications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-xl border border-green-100">
                <div className="bg-green-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <Leaf className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Crop Management</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Plant Health Monitoring</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Yield Prediction</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Stress Detection</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Growth Analysis</li>
                </ul>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-xl border border-blue-100">
                <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <Droplets className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Irrigation Planning</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-blue-500 mr-2" />Drainage Analysis</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-blue-500 mr-2" />Water Flow Mapping</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-blue-500 mr-2" />Moisture Assessment</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-blue-500 mr-2" />System Optimization</li>
                </ul>
              </div>
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-xl border border-amber-100">
                <div className="bg-amber-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <BarChart3 className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Field Analysis</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />Soil Variability</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />Elevation Mapping</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />Zone Management</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />Boundary Survey</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Process */}
      <div className="py-16 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-gray-800">
              Our Mapping Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">1</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Flight Planning</h3>
                <p className="text-gray-600">Detailed mission planning with optimal flight parameters and coverage calculations.</p>
              </div>
              <div className="text-center">
                <div className="bg-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">2</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Aerial Survey</h3>
                <p className="text-gray-600">Systematic aerial data collection using multispectral sensors and high-resolution cameras.</p>
              </div>
              <div className="text-center">
                <div className="bg-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">3</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Data Processing</h3>
                <p className="text-gray-600">Advanced photogrammetry and AI-powered analysis to create detailed maps and reports.</p>
              </div>
              <div className="text-center">
                <div className="bg-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">4</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Report Delivery</h3>
                <p className="text-gray-600">Comprehensive digital maps, analysis reports, and actionable insights delivered.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-16 bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-8">
              Get Your Farm Mapped Today
            </h2>
            <p className="text-xl mb-12 text-emerald-100">
              Contact our mapping experts for high-precision aerial analysis and insights.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center">
                <Phone className="w-8 h-8 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Call Us</h3>
                <p className="text-emerald-100">+1 (555) 123-4567</p>
              </div>
              <div className="flex flex-col items-center">
                <Mail className="w-8 h-8 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Email Us</h3>
                <p className="text-emerald-100">farm-mapping@farmapp.com</p>
              </div>
              <div className="flex flex-col items-center">
                <MapPin className="w-8 h-8 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Visit Us</h3>
                <p className="text-emerald-100">123 Farm Road, Agri City</p>
              </div>
            </div>
            <div className="mt-12">
              <Link
                href="/contact/raise-ticket"
                className="bg-white text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-50 transition-colors inline-flex items-center"
              >
                Schedule Mapping Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}