'use client';

import { useState } from 'react';
import { FileText, Download, Search, Filter, Calendar, User, Building, Phone, Mail, MapPin, DollarSign, Tractor, Leaf } from 'lucide-react';

interface Form {
  id: string;
  title: string;
  description: string;
  category: string;
  downloadUrl: string;
  fileSize: string;
  format: string;
  lastUpdated: string;
  icon: string;
  required: boolean;
}

const formsData: Form[] = [
  {
    id: '1',
    title: 'Farmer Registration Form',
    description: 'Complete registration form for new farmers joining the platform',
    category: 'Registration',
    downloadUrl: '/forms/farmer-registration.pdf',
    fileSize: '245 KB',
    format: 'PDF',
    lastUpdated: '2024-01-15',
    icon: 'user',
    required: true
  },
  {
    id: '2',
    title: 'Land Ownership Certificate',
    description: 'Official form for land ownership verification and documentation',
    category: 'Land Records',
    downloadUrl: '/forms/land-ownership.pdf',
    fileSize: '189 KB',
    format: 'PDF',
    lastUpdated: '2024-01-10',
    icon: 'map',
    required: true
  },
  {
    id: '3',
    title: 'Crop Insurance Application',
    description: 'Application form for crop insurance coverage and claims',
    category: 'Insurance',
    downloadUrl: '/forms/crop-insurance.pdf',
    fileSize: '312 KB',
    format: 'PDF',
    lastUpdated: '2024-01-12',
    icon: 'shield',
    required: false
  },
  {
    id: '4',
    title: 'Equipment Loan Application',
    description: 'Form for applying agricultural equipment and machinery loans',
    category: 'Finance',
    downloadUrl: '/forms/equipment-loan.pdf',
    fileSize: '278 KB',
    format: 'PDF',
    lastUpdated: '2024-01-08',
    icon: 'tractor',
    required: false
  },
  {
    id: '5',
    title: 'Organic Certification Form',
    description: 'Application for organic farming certification and compliance',
    category: 'Certification',
    downloadUrl: '/forms/organic-certification.pdf',
    fileSize: '425 KB',
    format: 'PDF',
    lastUpdated: '2024-01-14',
    icon: 'leaf',
    required: false
  },
  {
    id: '6',
    title: 'Subsidies Application Form',
    description: 'Form for applying various government agricultural subsidies',
    category: 'Government Schemes',
    downloadUrl: '/forms/subsidies-application.pdf',
    fileSize: '356 KB',
    format: 'PDF',
    lastUpdated: '2024-01-11',
    icon: 'money',
    required: false
  },
  {
    id: '7',
    title: 'Soil Testing Request',
    description: 'Request form for soil testing and analysis services',
    category: 'Testing',
    downloadUrl: '/forms/soil-testing.pdf',
    fileSize: '198 KB',
    format: 'PDF',
    lastUpdated: '2024-01-09',
    icon: 'lab',
    required: false
  },
  {
    id: '8',
    title: 'Market Registration Form',
    description: 'Registration form for accessing agricultural markets and trading',
    category: 'Registration',
    downloadUrl: '/forms/market-registration.pdf',
    fileSize: '234 KB',
    format: 'PDF',
    lastUpdated: '2024-01-13',
    icon: 'market',
    required: false
  }
];

const categories = ['All', 'Registration', 'Land Records', 'Insurance', 'Finance', 'Certification', 'Government Schemes', 'Testing'];

const iconMap = {
  user: User,
  map: MapPin,
  shield: FileText,
  tractor: Tractor,
  leaf: Leaf,
  money: DollarSign,
  lab: FileText,
  market: Building
};

export default function FormsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filteredForms, setFilteredForms] = useState(formsData);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    filterForms(term, selectedCategory);
  };

  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category);
    filterForms(searchTerm, category);
  };

  const filterForms = (term: string, category: string) => {
    let filtered = formsData;

    if (term) {
      filtered = filtered.filter(form =>
        form.title.toLowerCase().includes(term.toLowerCase()) ||
        form.description.toLowerCase().includes(term.toLowerCase()) ||
        form.category.toLowerCase().includes(term.toLowerCase())
      );
    }

    if (category !== 'All') {
      filtered = filtered.filter(form => form.category === category);
    }

    setFilteredForms(filtered);
  };

  const handleDownload = (form: Form) => {
    // Simulate download
    const link = document.createElement('a');
    link.href = form.downloadUrl;
    link.download = form.title.replace(/\s+/g, '-').toLowerCase() + '.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-purple-400/20 to-blue-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative container mx-auto px-4 py-12">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full blur-lg opacity-20 animate-pulse"></div>
              <div className="relative p-4 bg-white/80 backdrop-blur-sm rounded-full border border-white/20 shadow-xl">
                <FileText className="w-12 h-12 text-blue-600" />
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 bg-clip-text text-transparent mb-6">
            Agricultural Forms
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Access all essential agricultural forms, documents, and applications in one convenient location
            <span className="block mt-2 text-lg">Download, fill, and submit required paperwork easily.</span>
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="relative group mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
            <div className="relative flex items-center bg-white/80 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl p-2">
              <Search className="w-6 h-6 text-blue-600 ml-4" />
              <input
                type="text"
                placeholder="Search forms by title, description, or category..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="flex-1 px-4 py-4 bg-transparent outline-none text-gray-700 placeholder-gray-400"
              />
              {searchTerm && (
                <button
                  onClick={() => handleSearch('')}
                  className="px-4 py-2 text-gray-500 hover:text-gray-700 transition-colors"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryFilter(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                    : 'bg-white/60 backdrop-blur-sm text-gray-600 hover:bg-white/80 border border-white/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Forms Grid */}
        <div className="max-w-6xl mx-auto">
          {filteredForms.length === 0 ? (
            <div className="text-center py-16">
              <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No forms found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredForms.map((form) => {
                const IconComponent = iconMap[form.icon as keyof typeof iconMap] || FileText;
                return (
                  <div
                    key={form.id}
                    className="group relative bg-white/60 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
                  >
                    {/* Gradient Background Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Required Badge */}
                    {form.required && (
                      <div className="absolute top-4 right-4 z-10">
                        <span className="px-3 py-1 bg-red-500 text-white text-xs font-semibold rounded-full">
                          Required
                        </span>
                      </div>
                    )}

                    <div className="relative p-6">
                      {/* Icon */}
                      <div className="flex justify-center mb-4">
                        <div className="p-3 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl">
                          <IconComponent className="w-8 h-8 text-blue-600" />
                        </div>
                      </div>

                      {/* Content */}
                      <h3 className="text-xl font-bold text-gray-800 mb-3 text-center group-hover:text-blue-600 transition-colors">
                        {form.title}
                      </h3>
                      
                      <p className="text-gray-600 text-sm mb-4 text-center leading-relaxed">
                        {form.description}
                      </p>

                      {/* Form Details */}
                      <div className="space-y-2 mb-6">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-500">Category:</span>
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                            {form.category}
                          </span>
                        </div>
                        
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-500">Format:</span>
                          <span className="text-gray-700 font-medium">{form.format}</span>
                        </div>
                        
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-500">Size:</span>
                          <span className="text-gray-700 font-medium">{form.fileSize}</span>
                        </div>
                        
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-500">Updated:</span>
                          <span className="text-gray-700 font-medium">{formatDate(form.lastUpdated)}</span>
                        </div>
                      </div>

                      {/* Download Button */}
                      <button
                        onClick={() => handleDownload(form)}
                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                      >
                        <Download className="w-5 h-5" />
                        Download Form
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Help Section */}
        <div className="max-w-4xl mx-auto mt-16">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl p-8">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full mb-4">
                <Phone className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Need Help with Forms?</h3>
              <p className="text-gray-600">Our support team is here to assist you with any questions</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">1800-XXX-XXX</div>
                <p className="text-gray-500 text-sm">Toll-Free Number</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-1">24/7</div>
                <p className="text-gray-500 text-sm">Available Support</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-1">Help</div>
                <p className="text-gray-500 text-sm">Desk Support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}