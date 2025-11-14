"use client";

import React, { useState } from 'react';
import { Upload, FileText, Calendar, User, Phone, Mail, MapPin, CheckCircle, Clock, Download, Eye, Trash2, Plus, File, Image, Database, BarChart3, Shield, Award, Search, Filter, ChevronDown } from 'lucide-react';
import Link from 'next/link';

export default function UploadReportsPage() {
  const [selectedLab, setSelectedLab] = useState('');
  const [selectedTest, setSelectedTest] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      setUploadedFiles(prev => [...prev, ...Array.from(files)]);
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-700 to-indigo-800 text-white">
        <div className="container mx-auto px-4 py-16 sm:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Upload Lab Reports
            </h1>
            <p className="text-xl sm:text-2xl mb-8 text-blue-100">
              Submit your samples and get comprehensive lab testing reports delivered digitally
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/labs/soil-testing"
                className="bg-white text-blue-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Soil Testing
              </Link>
              <Link
                href="/labs/water-testing"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-800 transition-colors"
              >
                Water Testing
              </Link>
              <Link
                href="/labs/crop-testing"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-800 transition-colors"
              >
                Crop Testing
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Upload Form Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Submit Your Sample for Testing
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <p className="text-gray-600 mb-6">
                    Upload your sample details and get comprehensive lab testing reports. 
                    Our NABL accredited laboratories provide accurate and reliable results.
                  </p>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center gap-3">
                      <Shield className="w-5 h-5 text-blue-600" />
                      <span className="text-gray-700">Secure and encrypted uploads</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Award className="w-5 h-5 text-blue-600" />
                      <span className="text-gray-700">NABL accredited laboratories</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-blue-600" />
                      <span className="text-gray-700">Fast turnaround time</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <BarChart3 className="w-5 h-5 text-blue-600" />
                      <span className="text-gray-700">Detailed analysis reports</span>
                    </div>
                  </div>
                  
                  <div className="bg-white rounded-lg p-4 border border-blue-200">
                    <h4 className="font-semibold text-gray-800 mb-2">Supported File Types</h4>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">PDF</span>
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">JPG</span>
                      <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs">PNG</span>
                      <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">DOC</span>
                      <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">XLS</span>
                      <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded text-xs">ZIP</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg p-6 border border-blue-200">
                  <h3 className="text-lg font-semibold mb-4 text-gray-800">Upload Your Files</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Select Laboratory Type
                      </label>
                      <select
                        value={selectedLab}
                        onChange={(e) => setSelectedLab(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Choose laboratory type</option>
                        <option value="soil">Soil Testing Lab</option>
                        <option value="water">Water Testing Lab</option>
                        <option value="crop">Crop Testing Lab</option>
                        <option value="pesticide">Pesticide Residue Lab</option>
                        <option value="microbiological">Microbiological Lab</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Select Test Type
                      </label>
                      <select
                        value={selectedTest}
                        onChange={(e) => setSelectedTest(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Choose test type</option>
                        <option value="basic">Basic Analysis</option>
                        <option value="comprehensive">Comprehensive Analysis</option>
                        <option value="premium">Premium Analysis</option>
                        <option value="emergency">Emergency Testing</option>
                        <option value="custom">Custom Testing</option>
                      </select>
                    </div>
                    
                    <div className="border-2 border-dashed border-blue-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                      <Upload className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                      <p className="text-gray-600 mb-2">Drag and drop files here or click to browse</p>
                      <input
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.xls,.xlsx,.zip"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="file-upload"
                      />
                      <label
                        htmlFor="file-upload"
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer inline-block"
                      >
                        Choose Files
                      </label>
                    </div>
                    
                    {uploadedFiles.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="font-medium text-gray-800">Uploaded Files:</h4>
                        {uploadedFiles.map((file, index) => (
                          <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                            <div className="flex items-center gap-2">
                              <File className="w-4 h-4 text-gray-600" />
                              <span className="text-sm text-gray-700">{file.name}</span>
                              <span className="text-xs text-gray-500">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                            </div>
                            <button
                              onClick={() => removeFile(index)}
                              className="text-red-600 hover:text-red-800 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                      Submit for Testing
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sample Information Form */}
      <div className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
              Sample Information Form
            </h2>
            
            <div className="bg-white rounded-xl p-8 border border-blue-200">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <User className="w-4 h-4 inline mr-1" />
                      Farmer Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Phone className="w-4 h-4 inline mr-1" />
                      Contact Number
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Mail className="w-4 h-4 inline mr-1" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your email address"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <MapPin className="w-4 h-4 inline mr-1" />
                      Farm Location
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your farm location"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Calendar className="w-4 h-4 inline mr-1" />
                      Sample Collection Date
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Sample Type
                    </label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option value="">Select sample type</option>
                      <option value="soil">Soil Sample</option>
                      <option value="water">Water Sample</option>
                      <option value="crop">Crop Sample</option>
                      <option value="fertilizer">Fertilizer Sample</option>
                      <option value="pesticide">Pesticide Sample</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sample Description
                  </label>
                  <textarea
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={4}
                    placeholder="Describe your sample, testing requirements, and any specific concerns..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Testing Date
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                  <span className="text-sm text-gray-700">
                    I agree to the terms and conditions and consent to sample testing
                  </span>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Submit Sample Information
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Report Status Dashboard */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-800">Your Test Reports</h2>
              <div className="flex gap-4">
                <div className="relative">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search reports..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Filter className="w-4 h-4" />
                  Filter
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {/* Sample Report Card 1 - Completed */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Completed</span>
                  <span className="text-sm text-gray-500">2 days ago</span>
                </div>
                
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Soil Nutrient Analysis</h3>
                <p className="text-gray-600 mb-4">Sample ID: SOIL-2024-001</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">NPK Levels:</span>
                    <span className="font-medium">Optimal</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">pH Level:</span>
                    <span className="font-medium">6.8</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Organic Matter:</span>
                    <span className="font-medium">2.1%</span>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                    <Eye className="w-4 h-4" />
                    View Report
                  </button>
                  <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              {/* Sample Report Card 2 - In Progress */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">In Progress</span>
                  <span className="text-sm text-gray-500">1 day ago</span>
                </div>
                
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Water Quality Test</h3>
                <p className="text-gray-600 mb-4">Sample ID: WATER-2024-045</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Status:</span>
                    <span className="font-medium">Testing Phase</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Estimated:</span>
                    <span className="font-medium">Tomorrow</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Progress:</span>
                    <span className="font-medium">75%</span>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button className="flex-1 bg-yellow-600 text-white py-2 px-3 rounded-lg font-medium hover:bg-yellow-700 transition-colors flex items-center justify-center gap-2">
                    <Clock className="w-4 h-4" />
                    Track Progress
                  </button>
                </div>
              </div>
              
              {/* Sample Report Card 3 - Pending */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Pending</span>
                  <span className="text-sm text-gray-500">Today</span>
                </div>
                
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Crop Pesticide Residue</h3>
                <p className="text-gray-600 mb-4">Sample ID: CROP-2024-078</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Status:</span>
                    <span className="font-medium">Sample Received</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Queue Position:</span>
                    <span className="font-medium">#12</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Estimated:</span>
                    <span className="font-medium">3-5 days</span>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    View Details
                  </button>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                View All Reports
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lab Services Overview */}
      <div className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
              Our Lab Services
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white rounded-lg p-6 border border-blue-200 text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Database className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Sample Management</h3>
                <p className="text-gray-600 text-sm">Track your samples from collection to result delivery</p>
              </div>
              
              <div className="bg-white rounded-lg p-6 border border-blue-200 text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Digital Reports</h3>
                <p className="text-gray-600 text-sm">Access detailed reports with recommendations online</p>
              </div>
              
              <div className="bg-white rounded-lg p-6 border border-blue-200 text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Data Security</h3>
                <p className="text-gray-600 text-sm">Your data is encrypted and stored securely</p>
              </div>
              
              <div className="bg-white rounded-lg p-6 border border-blue-200 text-center">
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Certified Labs</h3>
                <p className="text-gray-600 text-sm">All labs are NABL accredited and certified</p>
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
              Need Help with Lab Testing?
            </h2>
            <p className="text-xl text-gray-600 mb-12">
              Our lab support team is available to assist you with testing queries and sample submission.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center">
                <Phone className="w-8 h-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Call Lab Support</h3>
                <p className="text-gray-600">+91 98765 43210</p>
              </div>
              <div className="flex flex-col items-center">
                <Mail className="w-8 h-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Email Support</h3>
                <p className="text-gray-600">labsupport@farmapp.com</p>
              </div>
              <div className="flex flex-col items-center">
                <MapPin className="w-8 h-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Lab Locations</h3>
                <p className="text-gray-600">Find Nearest Lab</p>
              </div>
            </div>
            <div className="mt-12">
              <Link
                href="/contact/raise-ticket"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-flex items-center"
              >
                Get Lab Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}