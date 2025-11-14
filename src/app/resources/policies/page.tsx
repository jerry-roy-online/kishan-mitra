'use client';

import { useState } from 'react';
import { Shield, Search, Filter, Download, Calendar, User, ChevronRight, AlertCircle, CheckCircle, Clock, FileText } from 'lucide-react';

interface Policy {
  id: string;
  title: string;
  description: string;
  category: string;
  effectiveDate: string;
  lastUpdated: string;
  status: 'Active' | 'Draft' | 'Under Review' | 'Archived';
  downloadUrl: string;
  fileSize: string;
  scope: string;
  tags: string[];
  summary: string;
}

const policiesData: Policy[] = [
  {
    id: '1',
    title: 'Agricultural Land Use Policy',
    description: 'Regulations and guidelines for agricultural land utilization and conservation',
    category: 'Land Management',
    effectiveDate: '2024-01-01',
    lastUpdated: '2024-01-15',
    status: 'Active',
    downloadUrl: '/policies/land-use-policy.pdf',
    fileSize: '485 KB',
    scope: 'National',
    tags: ['Land Use', 'Conservation', 'Zoning'],
    summary: 'This policy establishes comprehensive guidelines for the sustainable use of agricultural land, including conservation practices, zoning regulations, and land conversion restrictions to protect fertile farming areas.'
  },
  {
    id: '2',
    title: 'Organic Certification Standards',
    description: 'Standards and procedures for organic farming certification and compliance',
    category: 'Certification',
    effectiveDate: '2023-12-01',
    lastUpdated: '2024-01-10',
    status: 'Active',
    downloadUrl: '/policies/organic-certification.pdf',
    fileSize: '612 KB',
    scope: 'National',
    tags: ['Organic', 'Certification', 'Standards'],
    summary: 'Detailed standards for organic farming practices, certification procedures, compliance monitoring, and labeling requirements for organic agricultural products.'
  },
  {
    id: '3',
    title: 'Water Usage and Conservation Policy',
    description: 'Regulations for agricultural water usage and conservation measures',
    category: 'Water Management',
    effectiveDate: '2024-01-15',
    lastUpdated: '2024-01-12',
    status: 'Active',
    downloadUrl: '/policies/water-conservation.pdf',
    fileSize: '356 KB',
    scope: 'Regional',
    tags: ['Water Conservation', 'Irrigation', 'Sustainability'],
    summary: 'Policy framework for efficient water use in agriculture, including irrigation guidelines, water conservation techniques, and restrictions during drought conditions.'
  },
  {
    id: '4',
    title: 'Agricultural Subsidy Distribution Policy',
    description: 'Guidelines for distribution of government subsidies to farmers',
    category: 'Financial Support',
    effectiveDate: '2023-11-01',
    lastUpdated: '2024-01-08',
    status: 'Active',
    downloadUrl: '/policies/subsidy-distribution.pdf',
    fileSize: '428 KB',
    scope: 'National',
    tags: ['Subsidies', 'Financial Aid', 'Government Support'],
    summary: 'Comprehensive policy for the fair and transparent distribution of agricultural subsidies, including eligibility criteria, application procedures, and monitoring mechanisms.'
  },
  {
    id: '5',
    title: 'Pesticide Use and Safety Regulations',
    description: 'Safety guidelines and restrictions for pesticide usage in farming',
    category: 'Safety Regulations',
    effectiveDate: '2024-02-01',
    lastUpdated: '2024-01-14',
    status: 'Draft',
    downloadUrl: '/policies/pesticide-regulations.pdf',
    fileSize: '534 KB',
    scope: 'National',
    tags: ['Pesticides', 'Safety', 'Chemicals'],
    summary: 'Updated regulations for the safe use of pesticides in agriculture, including banned substances, application guidelines, and safety protocols for farm workers.'
  },
  {
    id: '6',
    title: 'Crop Insurance Policy Framework',
    description: 'Framework for agricultural crop insurance programs and claims',
    category: 'Insurance',
    effectiveDate: '2023-10-15',
    lastUpdated: '2024-01-11',
    status: 'Active',
    downloadUrl: '/policies/crop-insurance.pdf',
    fileSize: '389 KB',
    scope: 'National',
    tags: ['Insurance', 'Crop Protection', 'Risk Management'],
    summary: 'Policy framework for crop insurance programs, including coverage criteria, claim procedures, and risk assessment methodologies for different crop types.'
  },
  {
    id: '7',
    title: 'Agricultural Export Import Regulations',
    description: 'Regulations governing the import and export of agricultural products',
    category: 'Trade Policy',
    effectiveDate: '2023-09-01',
    lastUpdated: '2024-01-09',
    status: 'Under Review',
    downloadUrl: '/policies/trade-regulations.pdf',
    fileSize: '467 KB',
    scope: 'International',
    tags: ['Trade', 'Export', 'Import'],
    summary: 'Comprehensive regulations for international trade in agricultural products, including quality standards, documentation requirements, and tariff structures.'
  },
  {
    id: '8',
    title: 'Environmental Protection Guidelines',
    description: 'Environmental protection measures for agricultural activities',
    category: 'Environmental',
    effectiveDate: '2024-01-01',
    lastUpdated: '2024-01-13',
    status: 'Active',
    downloadUrl: '/policies/environmental-protection.pdf',
    fileSize: '523 KB',
    scope: 'National',
    tags: ['Environment', 'Protection', 'Sustainability'],
    summary: 'Guidelines for minimizing environmental impact of agricultural activities, including soil conservation, water protection, and biodiversity preservation measures.'
  }
];

const categories = ['All', 'Land Management', 'Certification', 'Water Management', 'Financial Support', 'Safety Regulations', 'Insurance', 'Trade Policy', 'Environmental'];
const statuses = ['All', 'Active', 'Draft', 'Under Review', 'Archived'];

export default function PoliciesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedPolicy, setSelectedPolicy] = useState<Policy | null>(null);
  const [filteredPolicies, setFilteredPolicies] = useState(policiesData);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    filterPolicies(term, selectedCategory, selectedStatus);
  };

  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category);
    filterPolicies(searchTerm, category, selectedStatus);
  };

  const handleStatusFilter = (status: string) => {
    setSelectedStatus(status);
    filterPolicies(searchTerm, selectedCategory, status);
  };

  const filterPolicies = (term: string, category: string, status: string) => {
    let filtered = policiesData;

    if (term) {
      filtered = filtered.filter(policy =>
        policy.title.toLowerCase().includes(term.toLowerCase()) ||
        policy.description.toLowerCase().includes(term.toLowerCase()) ||
        policy.tags.some(tag => tag.toLowerCase().includes(term.toLowerCase()))
      );
    }

    if (category !== 'All') {
      filtered = filtered.filter(policy => policy.category === category);
    }

    if (status !== 'All') {
      filtered = filtered.filter(policy => policy.status === status);
    }

    setFilteredPolicies(filtered);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-700';
      case 'Draft': return 'bg-yellow-100 text-yellow-700';
      case 'Under Review': return 'bg-blue-100 text-blue-700';
      case 'Archived': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active': return <CheckCircle className="w-4 h-4" />;
      case 'Draft': return <FileText className="w-4 h-4" />;
      case 'Under Review': return <Clock className="w-4 h-4" />;
      case 'Archived': return <AlertCircle className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const handleDownload = (policy: Policy) => {
    // Simulate download
    const link = document.createElement('a');
    link.href = policy.downloadUrl;
    link.download = policy.title.replace(/\s+/g, '-').toLowerCase() + '.pdf';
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

  if (selectedPolicy) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50">
        <div className="container mx-auto px-4 py-12">
          <button
            onClick={() => setSelectedPolicy(null)}
            className="mb-8 flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
          >
            <ChevronRight className="w-5 h-5 rotate-180" />
            Back to Policies
          </button>

          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-purple-500 to-indigo-500 p-8 text-white">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-8 h-8" />
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                  {selectedPolicy.category}
                </span>
              </div>
              
              <h1 className="text-4xl font-bold mb-4">{selectedPolicy.title}</h1>
              <p className="text-xl text-white/90">{selectedPolicy.description}</p>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      {getStatusIcon(selectedPolicy.status)}
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Status</p>
                      <p className="font-semibold text-gray-800">{selectedPolicy.status}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Effective Date</p>
                      <p className="font-semibold text-gray-800">{formatDate(selectedPolicy.effectiveDate)}</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Scope</p>
                      <p className="font-semibold text-gray-800">{selectedPolicy.scope}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <Clock className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Last Updated</p>
                      <p className="font-semibold text-gray-800">{formatDate(selectedPolicy.lastUpdated)}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Policy Summary</h2>
                <p className="text-gray-600 leading-relaxed">{selectedPolicy.summary}</p>
              </div>

              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-800 mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedPolicy.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-sm text-gray-500">File Size</p>
                    <p className="font-semibold text-gray-800">{selectedPolicy.fileSize}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Format</p>
                    <p className="font-semibold text-gray-800">PDF</p>
                  </div>
                </div>
                
                <button
                  onClick={() => handleDownload(selectedPolicy)}
                  className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download Policy
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-400/20 to-indigo-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative container mx-auto px-4 py-12">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full blur-lg opacity-20 animate-pulse"></div>
              <div className="relative p-4 bg-white/80 backdrop-blur-sm rounded-full border border-white/20 shadow-xl">
                <Shield className="w-12 h-12 text-purple-600" />
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-900 via-indigo-900 to-blue-900 bg-clip-text text-transparent mb-6">
            Agricultural Policies
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Access comprehensive agricultural policies, regulations, and compliance guidelines
            <span className="block mt-2 text-lg">Stay informed about the latest policy updates and requirements.</span>
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="relative group mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-indigo-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
            <div className="relative flex items-center bg-white/80 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl p-2">
              <Search className="w-6 h-6 text-purple-600 ml-4" />
              <input
                type="text"
                placeholder="Search policies by title, description, or tags..."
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

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryFilter(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg'
                    : 'bg-white/60 backdrop-blur-sm text-gray-600 hover:bg-white/80 border border-white/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {statuses.map((status) => (
              <button
                key={status}
                onClick={() => handleStatusFilter(status)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedStatus === status
                    ? 'bg-gradient-to-r from-green-600 to-blue-600 text-white shadow-lg'
                    : 'bg-white/40 backdrop-blur-sm text-gray-600 hover:bg-white/60 border border-white/10'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Policies Grid */}
        <div className="max-w-6xl mx-auto">
          {filteredPolicies.length === 0 ? (
            <div className="text-center py-16">
              <Shield className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No policies found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPolicies.map((policy) => (
                <div
                  key={policy.id}
                  className="group bg-white/60 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden cursor-pointer"
                  onClick={() => setSelectedPolicy(policy)}
                >
                  <div className="p-6">
                    {/* Status Badge */}
                    <div className="flex justify-between items-start mb-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(policy.status)}`}>
                        {getStatusIcon(policy.status)}
                        {policy.status}
                      </span>
                      <span className="text-xs text-gray-500">{policy.scope}</span>
                    </div>

                    {/* Icon */}
                    <div className="flex justify-center mb-4">
                      <div className="p-3 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-xl">
                        <Shield className="w-8 h-8 text-purple-600" />
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-gray-800 mb-3 text-center group-hover:text-purple-600 transition-colors">
                      {policy.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-4 text-center leading-relaxed">
                      {policy.description}
                    </p>

                    {/* Policy Details */}
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">Category:</span>
                        <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                          {policy.category}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">Effective:</span>
                        <span className="text-gray-700 font-medium">{formatDate(policy.effectiveDate)}</span>
                      </div>
                      
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">Updated:</span>
                        <span className="text-gray-700 font-medium">{formatDate(policy.lastUpdated)}</span>
                      </div>
                      
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">Size:</span>
                        <span className="text-gray-700 font-medium">{policy.fileSize}</span>
                      </div>
                    </div>

                    {/* Action Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPolicy(policy);
                      }}
                      className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                    >
                      View Details
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Help Section */}
        <div className="max-w-4xl mx-auto mt-16">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl p-8">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Policy Compliance Support</h3>
              <p className="text-gray-600">Need help understanding or implementing policies?</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-1">24/7</div>
                <p className="text-gray-500 text-sm">Policy Support</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">Expert</div>
                <p className="text-gray-500 text-sm">Legal Assistance</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-1">Updates</div>
                <p className="text-gray-500 text-sm">Regular Notifications</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}