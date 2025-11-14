'use client';

import { useState } from 'react';
import { FileText, Search, Filter, Download, Eye, Calendar, User, Tag, ChevronRight, BookOpen, FileSpreadsheet, FileCode } from 'lucide-react';

interface PDF {
  id: string;
  title: string;
  description: string;
  category: string;
  type: 'Report' | 'Manual' | 'Guide' | 'Research' | 'Catalog' | 'Brochure' | 'Standard';
  fileSize: string;
  downloadUrl: string;
  previewUrl: string;
  uploadDate: string;
  author: string;
  tags: string[];
  language: string;
  pages: number;
  thumbnail: string;
}

const pdfsData: PDF[] = [
  {
    id: '1',
    title: 'Agricultural Best Practices Manual',
    description: 'Comprehensive guide covering modern farming techniques, crop rotation, soil management, and sustainable practices for maximizing yield while maintaining environmental health.',
    category: 'Farming Methods',
    type: 'Manual',
    fileSize: '8.5 MB',
    downloadUrl: '/pdfs/agricultural-best-practices.pdf',
    previewUrl: '/pdfs/previews/agricultural-best-practices.jpg',
    uploadDate: '2024-01-15',
    author: 'Agricultural Research Institute',
    tags: ['Farming', 'Best Practices', 'Sustainability', 'Soil Management'],
    language: 'English',
    pages: 156,
    thumbnail: '📖'
  },
  {
    id: '2',
    title: 'Crop Disease Identification Guide',
    description: 'Visual guide for identifying common crop diseases, symptoms, prevention methods, and treatment recommendations with high-resolution images and detailed descriptions.',
    category: 'Crop Health',
    type: 'Guide',
    fileSize: '12.3 MB',
    downloadUrl: '/pdfs/crop-disease-identification.pdf',
    previewUrl: '/pdfs/previews/crop-disease-identification.jpg',
    uploadDate: '2024-01-12',
    author: 'Plant Pathology Department',
    tags: ['Disease', 'Identification', 'Crop Health', 'Treatment'],
    language: 'English',
    pages: 89,
    thumbnail: '🔍'
  },
  {
    id: '3',
    title: 'Annual Agricultural Report 2023',
    description: 'Comprehensive analysis of agricultural performance, market trends, production statistics, and economic impact assessment for the agricultural sector in 2023.',
    category: 'Reports',
    type: 'Report',
    fileSize: '6.2 MB',
    downloadUrl: '/pdfs/annual-agricultural-report-2023.pdf',
    previewUrl: '/pdfs/previews/annual-report-2023.jpg',
    uploadDate: '2024-01-10',
    author: 'Ministry of Agriculture',
    tags: ['Report', 'Statistics', 'Analysis', '2023'],
    language: 'English',
    pages: 234,
    thumbnail: '📊'
  },
  {
    id: '4',
    title: 'Irrigation Systems Handbook',
    description: 'Technical handbook covering various irrigation systems, water management techniques, efficiency optimization, and maintenance procedures for different agricultural applications.',
    category: 'Water Management',
    type: 'Manual',
    fileSize: '9.8 MB',
    downloadUrl: '/pdfs/irrigation-systems-handbook.pdf',
    previewUrl: '/pdfs/previews/irrigation-handbook.jpg',
    uploadDate: '2024-01-08',
    author: 'Water Resources Department',
    tags: ['Irrigation', 'Water Management', 'Systems', 'Efficiency'],
    language: 'English',
    pages: 178,
    thumbnail: '💧'
  },
  {
    id: '5',
    title: 'Organic Farming Certification Standards',
    description: 'Detailed standards and procedures for organic farming certification, compliance requirements, documentation guidelines, and audit preparation materials.',
    category: 'Certification',
    type: 'Standard',
    fileSize: '4.7 MB',
    downloadUrl: '/pdfs/organic-certification-standards.pdf',
    previewUrl: '/pdfs/previews/organic-standards.jpg',
    uploadDate: '2024-01-14',
    author: 'Organic Certification Board',
    tags: ['Organic', 'Certification', 'Standards', 'Compliance'],
    language: 'English',
    pages: 67,
    thumbnail: '🌱'
  },
  {
    id: '6',
    title: 'Pest Management Research Paper',
    description: 'Scientific research paper on integrated pest management strategies, biological control methods, and sustainable pest control techniques for modern agriculture.',
    category: 'Research',
    type: 'Research',
    fileSize: '3.1 MB',
    downloadUrl: '/pdfs/pest-management-research.pdf',
    previewUrl: '/pdfs/previews/pest-research.jpg',
    uploadDate: '2024-01-11',
    author: 'Agricultural University',
    tags: ['Pest Management', 'Research', 'Biological Control', 'IPM'],
    language: 'English',
    pages: 45,
    thumbnail: '🐛'
  },
  {
    id: '7',
    title: 'Farm Equipment Catalog 2024',
    description: 'Comprehensive catalog of modern farm equipment, machinery specifications, pricing information, and purchasing guidelines for agricultural operations of all sizes.',
    category: 'Equipment',
    type: 'Catalog',
    fileSize: '15.6 MB',
    downloadUrl: '/pdfs/farm-equipment-catalog-2024.pdf',
    previewUrl: '/pdfs/previews/equipment-catalog.jpg',
    uploadDate: '2024-01-13',
    author: 'Farm Equipment Association',
    tags: ['Equipment', 'Machinery', 'Catalog', '2024'],
    language: 'English',
    pages: 312,
    thumbnail: '🚜'
  },
  {
    id: '8',
    title: 'Climate Smart Agriculture Guide',
    description: 'Guide to climate-smart agricultural practices, adaptation strategies, resilience building, and mitigation techniques for changing environmental conditions.',
    category: 'Climate',
    type: 'Guide',
    fileSize: '7.9 MB',
    downloadUrl: '/pdfs/climate-smart-agriculture.pdf',
    previewUrl: '/pdfs/previews/climate-smart.jpg',
    uploadDate: '2024-01-09',
    author: 'Climate Change Department',
    tags: ['Climate', 'Adaptation', 'Resilience', 'Sustainability'],
    language: 'English',
    pages: 123,
    thumbnail: '🌍'
  }
];

const categories = ['All', 'Farming Methods', 'Crop Health', 'Reports', 'Water Management', 'Certification', 'Research', 'Equipment', 'Climate'];
const types = ['All', 'Report', 'Manual', 'Guide', 'Research', 'Catalog', 'Brochure', 'Standard'];

export default function PDFsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedPDF, setSelectedPDF] = useState<PDF | null>(null);
  const [filteredPDFs, setFilteredPDFs] = useState(pdfsData);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    filterPDFs(term, selectedCategory, selectedType);
  };

  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category);
    filterPDFs(searchTerm, category, selectedType);
  };

  const handleTypeFilter = (type: string) => {
    setSelectedType(type);
    filterPDFs(searchTerm, selectedCategory, type);
  };

  const filterPDFs = (term: string, category: string, type: string) => {
    let filtered = pdfsData;

    if (term) {
      filtered = filtered.filter(pdf =>
        pdf.title.toLowerCase().includes(term.toLowerCase()) ||
        pdf.description.toLowerCase().includes(term.toLowerCase()) ||
        pdf.author.toLowerCase().includes(term.toLowerCase()) ||
        pdf.tags.some(tag => tag.toLowerCase().includes(term.toLowerCase()))
      );
    }

    if (category !== 'All') {
      filtered = filtered.filter(pdf => pdf.category === category);
    }

    if (type !== 'All') {
      filtered = filtered.filter(pdf => pdf.type === type);
    }

    setFilteredPDFs(filtered);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Report': return <FileText className="w-4 h-4" />;
      case 'Manual': return <BookOpen className="w-4 h-4" />;
      case 'Guide': return <FileText className="w-4 h-4" />;
      case 'Research': return <FileCode className="w-4 h-4" />;
      case 'Catalog': return <FileSpreadsheet className="w-4 h-4" />;
      case 'Brochure': return <FileText className="w-4 h-4" />;
      case 'Standard': return <FileText className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Report': return 'bg-blue-100 text-blue-700';
      case 'Manual': return 'bg-green-100 text-green-700';
      case 'Guide': return 'bg-purple-100 text-purple-700';
      case 'Research': return 'bg-orange-100 text-orange-700';
      case 'Catalog': return 'bg-pink-100 text-pink-700';
      case 'Brochure': return 'bg-yellow-100 text-yellow-700';
      case 'Standard': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const handleDownload = (pdf: PDF) => {
    // Simulate download
    const link = document.createElement('a');
    link.href = pdf.downloadUrl;
    link.download = pdf.title.replace(/\s+/g, '-').toLowerCase() + '.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePreview = (pdf: PDF) => {
    // Simulate preview - in a real app, this would open a PDF viewer
    window.open(pdf.previewUrl, '_blank');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (selectedPDF) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="container mx-auto px-4 py-12">
          <button
            onClick={() => setSelectedPDF(null)}
            className="mb-8 flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
          >
            <ChevronRight className="w-5 h-5 rotate-180" />
            Back to PDFs
          </button>

          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-8 text-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-4xl">{selectedPDF.thumbnail}</div>
                <div>
                  <span className={`px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm`}>
                    {selectedPDF.category}
                  </span>
                  <span className={`px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm ml-2`}>
                    {selectedPDF.type}
                  </span>
                </div>
              </div>
              
              <h1 className="text-4xl font-bold mb-4">{selectedPDF.title}</h1>
              <p className="text-xl text-white/90">{selectedPDF.description}</p>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Author</p>
                      <p className="font-semibold text-gray-800">{selectedPDF.author}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Upload Date</p>
                      <p className="font-semibold text-gray-800">{formatDate(selectedPDF.uploadDate)}</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <FileText className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Pages</p>
                      <p className="font-semibold text-gray-800">{selectedPDF.pages}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <Tag className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Language</p>
                      <p className="font-semibold text-gray-800">{selectedPDF.language}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-800 mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedPDF.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl mb-6">
                <div className="flex items-center gap-6">
                  <div>
                    <p className="text-sm text-gray-500">File Size</p>
                    <p className="font-semibold text-gray-800">{selectedPDF.fileSize}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Format</p>
                    <p className="font-semibold text-gray-800">PDF</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Type</p>
                    <p className="font-semibold text-gray-800">{selectedPDF.type}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => handlePreview(selectedPDF)}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <Eye className="w-5 h-5" />
                  Preview
                </button>
                
                <button
                  onClick={() => handleDownload(selectedPDF)}
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
            Agricultural PDFs
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Access comprehensive agricultural documents, manuals, guides, and research papers
            <span className="block mt-2 text-lg">Download high-quality PDFs for your farming and research needs.</span>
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
                placeholder="Search PDFs by title, description, author, or tags..."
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
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                    : 'bg-white/60 backdrop-blur-sm text-gray-600 hover:bg-white/80 border border-white/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {types.map((type) => (
              <button
                key={type}
                onClick={() => handleTypeFilter(type)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedType === type
                    ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg'
                    : 'bg-white/40 backdrop-blur-sm text-gray-600 hover:bg-white/60 border border-white/10'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* PDFs Grid */}
        <div className="max-w-6xl mx-auto">
          {filteredPDFs.length === 0 ? (
            <div className="text-center py-16">
              <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No PDFs found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPDFs.map((pdf) => (
                <div
                  key={pdf.id}
                  className="group bg-white/60 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden cursor-pointer"
                  onClick={() => setSelectedPDF(pdf)}
                >
                  <div className="p-6">
                    {/* Type Badge */}
                    <div className="flex justify-between items-start mb-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getTypeColor(pdf.type)}`}>
                        {getTypeIcon(pdf.type)}
                        {pdf.type}
                      </span>
                      <span className="text-xs text-gray-500">{pdf.fileSize}</span>
                    </div>

                    {/* Thumbnail */}
                    <div className="flex justify-center mb-4">
                      <div className="text-6xl mb-2">{pdf.thumbnail}</div>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-gray-800 mb-3 text-center group-hover:text-blue-600 transition-colors">
                      {pdf.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-4 text-center leading-relaxed line-clamp-3">
                      {pdf.description}
                    </p>

                    {/* PDF Details */}
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">Category:</span>
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                          {pdf.category}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">Pages:</span>
                        <span className="text-gray-700 font-medium">{pdf.pages}</span>
                      </div>
                      
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">Author:</span>
                        <span className="text-gray-700 font-medium text-right">{pdf.author}</span>
                      </div>
                      
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">Upload:</span>
                        <span className="text-gray-700 font-medium">{formatDate(pdf.uploadDate)}</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePreview(pdf);
                        }}
                        className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-2 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 text-sm"
                      >
                        <Eye className="w-4 h-4" />
                        Preview
                      </button>
                      
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownload(pdf);
                        }}
                        className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-2 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 text-sm"
                      >
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                    </div>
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
                <FileText className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Document Support</h3>
              <p className="text-gray-600">Need help accessing or using our PDFs?</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">100+</div>
                <p className="text-gray-500 text-sm">PDF Documents</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-1">High</div>
                <p className="text-gray-500 text-sm">Quality Content</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-1">Free</div>
                <p className="text-gray-500 text-sm">Downloads</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}