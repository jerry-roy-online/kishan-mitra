'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, Filter, X, Clock, TrendingUp, Calendar, MapPin, DollarSign, BookOpen, FileText, Video, ShoppingCart, Newspaper, ChevronRight, Loader2 } from 'lucide-react';
import Link from 'next/link';

interface SearchResult {
  id: string;
  title: string;
  description: string;
  type: 'news' | 'resource' | 'marketplace' | 'video' | 'guide' | 'policy' | 'form' | 'crop';
  category: string;
  date?: string;
  price?: string;
  location?: string;
  image?: string;
  url: string;
  tags: string[];
  relevance: number;
}

const mockSearchResults: SearchResult[] = [
  {
    id: '1',
    title: 'Wheat Prices Rise by ₹50 per Quintal in Delhi Mandi',
    description: 'Latest market analysis shows wheat prices have increased due to reduced supply and increased demand from flour mills.',
    type: 'news',
    category: 'Market Analysis',
    date: '2024-01-15',
    location: 'Delhi',
    url: '/news/market-analysis/wheat-prices-delhi',
    tags: ['wheat', 'prices', 'delhi', 'mandi'],
    relevance: 95
  },
  {
    id: '2',
    title: 'Organic Fertilizer - Premium Quality',
    description: 'High-quality organic fertilizer for all crops. Improves soil health and increases yield. Available in 50kg bags.',
    type: 'marketplace',
    category: 'Fertilizers',
    price: '₹450 per 50kg',
    location: 'Punjab',
    url: '/marketplace/fertilizers/organic-fertilizer',
    tags: ['fertilizer', 'organic', 'farming'],
    relevance: 90
  },
  {
    id: '3',
    title: 'Complete Guide to Wheat Cultivation',
    description: 'Comprehensive guide covering soil preparation, seed selection, planting techniques, and harvest management for wheat.',
    type: 'guide',
    category: 'Crop Management',
    date: '2024-01-10',
    url: '/resources/guides/wheat-cultivation',
    tags: ['wheat', 'cultivation', 'guide', 'farming'],
    relevance: 88
  },
  {
    id: '4',
    title: 'PM-KISAN Scheme Application Form 2024',
    description: 'Download the latest PM-KISAN scheme application form and learn about eligibility criteria and benefits.',
    type: 'form',
    category: 'Government Schemes',
    date: '2024-01-01',
    url: '/resources/forms/pm-kisan-application',
    tags: ['pm-kisan', 'scheme', 'form', 'government'],
    relevance: 85
  },
  {
    id: '5',
    title: 'Sustainable Farming Practices Video Series',
    description: 'Learn modern sustainable farming techniques including crop rotation, organic farming, and water conservation methods.',
    type: 'video',
    category: 'Training',
    date: '2024-01-12',
    url: '/training-videos/sustainable-farming',
    tags: ['sustainable', 'farming', 'training', 'video'],
    relevance: 82
  },
  {
    id: '6',
    title: 'New Agriculture Policy 2024 - Key Highlights',
    description: 'Understanding the latest agriculture policy changes including MSP revisions, crop insurance, and subsidy programs.',
    type: 'policy',
    category: 'Government Policy',
    date: '2024-01-08',
    url: '/resources/policies/agriculture-policy-2024',
    tags: ['policy', 'agriculture', 'government', 'msp'],
    relevance: 80
  }
];

const filterCategories = [
  { id: 'all', name: 'All Results', icon: Search },
  { id: 'news', name: 'News', icon: Newspaper },
  { id: 'marketplace', name: 'Marketplace', icon: ShoppingCart },
  { id: 'guide', name: 'Guides', icon: BookOpen },
  { id: 'video', name: 'Videos', icon: Video },
  { id: 'policy', name: 'Policies', icon: FileText },
  { id: 'form', name: 'Forms', icon: FileText },
  { id: 'crop', name: 'Crop Info', icon: TrendingUp }
];

const sortOptions = [
  { id: 'relevance', name: 'Most Relevant' },
  { id: 'date', name: 'Most Recent' },
  { id: 'title', name: 'Title A-Z' }
];

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get('q') || '';
  
  const [searchQuery, setSearchQuery] = useState(query);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [filteredResults, setFilteredResults] = useState<SearchResult[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSort, setSelectedSort] = useState('relevance');
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    // Simulate search API call
    setIsLoading(true);
    setTimeout(() => {
      // Filter results based on search query
      const filtered = mockSearchResults.filter(result => 
        result.title.toLowerCase().includes(query.toLowerCase()) ||
        result.description.toLowerCase().includes(query.toLowerCase()) ||
        result.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
      );
      
      setResults(filtered);
      setFilteredResults(filtered);
      setIsLoading(false);
    }, 1000);
  }, [query]);

  useEffect(() => {
    // Apply category filter
    let filtered = selectedCategory === 'all' 
      ? results 
      : results.filter(result => result.type === selectedCategory);

    // Apply sorting
    if (selectedSort === 'date') {
      filtered = filtered.sort((a, b) => {
        if (!a.date && !b.date) return 0;
        if (!a.date) return 1;
        if (!b.date) return -1;
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      });
    } else if (selectedSort === 'title') {
      filtered = filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      filtered = filtered.sort((a, b) => b.relevance - a.relevance);
    }

    setFilteredResults(filtered);
  }, [results, selectedCategory, selectedSort]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'news': return Newspaper;
      case 'marketplace': return ShoppingCart;
      case 'guide': return BookOpen;
      case 'video': return Video;
      case 'policy': return FileText;
      case 'form': return FileText;
      case 'crop': return TrendingUp;
      default: return Search;
    }
  };

  const getResultColor = (type: string) => {
    switch (type) {
      case 'news': return 'bg-blue-100 text-blue-800';
      case 'marketplace': return 'bg-green-100 text-green-800';
      case 'guide': return 'bg-purple-100 text-purple-800';
      case 'video': return 'bg-red-100 text-red-800';
      case 'policy': return 'bg-orange-100 text-orange-800';
      case 'form': return 'bg-indigo-100 text-indigo-800';
      case 'crop': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-6">
          <div className="flex flex-col lg:flex-row gap-3 lg:gap-4">
            {/* Search Form */}
            <form onSubmit={handleSearch} className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 lg:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 lg:h-5 lg:w-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for crops, mandi prices, farming guides, and more..."
                  className="w-full pl-10 lg:pl-12 pr-4 py-3 lg:py-4 border border-gray-300 rounded-lg lg:rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm lg:text-lg"
                />
              </div>
            </form>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 px-3 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <Filter className="h-4 w-4" />
              <span className="text-sm">Filters</span>
            </button>
          </div>

          {/* Search Stats */}
          <div className="mt-3 lg:mt-4 flex items-center justify-between">
            <p className="text-sm lg:text-base text-gray-600">
              {isLoading ? 'Searching...' : `Found ${filteredResults.length} results for "${query}"`}
            </p>
            
            {/* Desktop Sort */}
            <div className="hidden lg:flex items-center gap-2">
              <span className="text-sm text-gray-600">Sort by:</span>
              <select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                {sortOptions.map(option => (
                  <option key={option.id} value={option.id}>{option.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 lg:py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:block lg:w-64 ${showFilters ? 'block' : 'hidden'} fixed lg:relative inset-0 lg:inset-auto bg-white lg:bg-transparent z-20 lg:z-auto`}>
            <div className="lg:sticky lg:top-24">
              {/* Mobile Filter Header */}
              <div className="lg:hidden flex items-center justify-between p-4 border-b">
                <h3 className="font-semibold text-gray-900">Filters</h3>
                <button onClick={() => setShowFilters(false)}>
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="p-4 lg:p-0 space-y-6">
                {/* Category Filter */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Category</h3>
                  <div className="space-y-2">
                    {filterCategories.map(category => {
                      const Icon = category.icon;
                      return (
                        <button
                          key={category.id}
                          onClick={() => setSelectedCategory(category.id)}
                          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                            selectedCategory === category.id
                              ? 'bg-green-100 text-green-800 border border-green-200'
                              : 'hover:bg-gray-100 text-gray-700'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                          <span className="text-sm">{category.name}</span>
                          <span className="ml-auto text-xs text-gray-500">
                            {category.id === 'all' 
                              ? results.length 
                              : results.filter(r => r.type === category.id).length}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Sort Filter (Mobile) */}
                <div className="lg:hidden">
                  <h3 className="font-semibold text-gray-900 mb-3">Sort By</h3>
                  <select
                    value={selectedSort}
                    onChange={(e) => setSelectedSort(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    {sortOptions.map(option => (
                      <option key={option.id} value={option.id}>{option.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Search Results */}
          <div className="flex-1">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-green-600" />
                <span className="ml-2 text-gray-600">Searching...</span>
              </div>
            ) : filteredResults.length === 0 ? (
              <div className="text-center py-12">
                <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
                <p className="text-gray-600 mb-4">Try adjusting your search terms or filters.</p>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="text-green-600 hover:text-green-700 font-medium"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="space-y-3 lg:space-y-4">
                {filteredResults.map(result => {
                  const Icon = getResultIcon(result.type);
                  const colorClass = getResultColor(result.type);
                  
                  return (
                    <Link key={result.id} href={result.url}>
                      <div className="bg-white rounded-lg lg:rounded-xl border border-gray-200 p-4 lg:p-6 hover:shadow-lg transition-all duration-200 hover:border-green-300 group">
                        <div className="flex items-start gap-3 lg:gap-4">
                          {/* Result Type Icon */}
                          <div className={`p-2 rounded-lg ${colorClass} flex-shrink-0`}>
                            <Icon className="h-4 w-4 lg:h-5 lg:w-5" />
                          </div>
                          
                          {/* Result Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <h3 className="text-base lg:text-lg font-semibold text-gray-900 group-hover:text-green-600 transition-colors line-clamp-2">
                                  {result.title}
                                </h3>
                                <p className="text-sm lg:text-base text-gray-600 mt-1 lg:mt-2 line-clamp-2 lg:line-clamp-3">
                                  {result.description}
                                </p>
                                
                                {/* Metadata */}
                                <div className="flex flex-wrap items-center gap-2 lg:gap-4 mt-2 lg:mt-3 text-xs lg:text-sm text-gray-500">
                                  <span className="flex items-center gap-1">
                                    <span className="font-medium">{result.category}</span>
                                  </span>
                                  
                                  {result.date && (
                                    <span className="flex items-center gap-1">
                                      <Calendar className="h-3 w-3 lg:h-4 lg:w-4" />
                                      {new Date(result.date).toLocaleDateString()}
                                    </span>
                                  )}
                                  
                                  {result.location && (
                                    <span className="flex items-center gap-1">
                                      <MapPin className="h-3 w-3 lg:h-4 lg:w-4" />
                                      {result.location}
                                    </span>
                                  )}
                                  
                                  {result.price && (
                                    <span className="flex items-center gap-1">
                                      <DollarSign className="h-3 w-3 lg:h-4 lg:w-4" />
                                      {result.price}
                                    </span>
                                  )}
                                  
                                  <span className="flex items-center gap-1">
                                    <TrendingUp className="h-3 w-3 lg:h-4 lg:w-4" />
                                    {result.relevance}% relevant
                                  </span>
                                </div>
                                
                                {/* Tags */}
                                {result.tags.length > 0 && (
                                  <div className="flex flex-wrap gap-1 lg:gap-2 mt-2 lg:mt-3">
                                    {result.tags.slice(0, 3).map(tag => (
                                      <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>
                              
                              {/* Action Arrow */}
                              <ChevronRight className="h-4 w-4 lg:h-5 lg:w-5 text-gray-400 group-hover:text-green-600 transition-colors flex-shrink-0" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-green-600" /></div>}>
      <SearchContent />
    </Suspense>
  );
}