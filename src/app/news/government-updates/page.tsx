'use client';

import { useState, useEffect } from 'react';
import { Calendar, Clock, User, Tag, Search, TrendingUp, Building2, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import Image from 'next/image';

interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorAvatar: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  image: string;
  featured: boolean;
  views: number;
  likes: number;
  priority: 'high' | 'medium' | 'low';
  type: 'policy' | 'subsidy' | 'scheme' | 'notification';
}

const governmentArticles: Article[] = [
  {
    id: '1',
    title: 'PM-KISAN 15th Installment Released: ₹2,000 Crore Transferred to Farmers',
    excerpt: 'The government has successfully transferred the 15th installment of PM-KISAN benefits, providing crucial financial support to farming families across India.',
    content: 'The Pradhan Mantri Kisan Samman Nidhi (PM-KISAN) scheme continues to be a cornerstone of agricultural support in India. With the 15th installment, the government has now disbursed over ₹75,000 crore to more than 11 crore farming families. Each eligible farmer receives ₹6,000 annually in three installments of ₹2,000 each. The scheme has provided significant relief to small and marginal farmers, helping them meet agricultural expenses and improve their livelihoods.',
    author: 'Ministry of Agriculture',
    authorAvatar: 'https://via.placeholder.com/60x60/dc2626/ffffff?text=MA',
    date: '2024-01-15',
    readTime: '4 min read',
    category: 'Schemes',
    tags: ['PM-KISAN', 'Financial Support', 'Farmer Welfare'],
    image: 'https://via.placeholder.com/800x400/dc2626/ffffff?text=PM-KISAN+Installment+Released',
    featured: true,
    views: 2100,
    likes: 156,
    priority: 'high',
    type: 'scheme'
  },
  {
    id: '2',
    title: 'New Agricultural Export Policy Aims for $60 Billion by 2025',
    excerpt: 'Government announces comprehensive policy to boost agricultural exports and improve farmer incomes through international market access.',
    content: 'The government has unveiled an ambitious Agricultural Export Policy targeting $60 billion in agricultural exports by 2025. The policy focuses on diversifying export baskets, developing organic farming clusters, and improving infrastructure at ports and airports. Key initiatives include establishing agri-export zones, providing transport subsidies, and simplifying export procedures. The policy aims to double farmer incomes by providing better market access and premium prices for quality produce.',
    author: 'Commerce Ministry',
    authorAvatar: 'https://via.placeholder.com/60x60/ea580c/ffffff?text=CM',
    date: '2024-01-14',
    readTime: '5 min read',
    category: 'Policy',
    tags: ['Exports', 'International Trade', 'Farmer Income'],
    image: 'https://via.placeholder.com/800x400/ea580c/ffffff?text=Agricultural+Export+Policy',
    featured: false,
    views: 1680,
    likes: 124,
    priority: 'high',
    type: 'policy'
  },
  {
    id: '3',
    title: 'Interest Subsidy on Crop Loans Increased to 7%',
    excerpt: 'Government enhances interest subsidy on short-term crop loans to provide relief to farmers facing input cost pressures.',
    content: 'In a major relief to farmers, the government has increased the interest subsidy on short-term crop loans from 5% to 7%. Farmers can now avail crop loans up to ₹3 lakh at an effective interest rate of just 4% per annum. The enhanced subsidy applies to loans taken from cooperative banks, regional rural banks, and commercial banks. This move is expected to reduce the financial burden on farmers and encourage timely agricultural credit uptake.',
    author: 'Finance Ministry',
    authorAvatar: 'https://via.placeholder.com/60x60/ca8a04/ffffff?text=FM',
    date: '2024-01-13',
    readTime: '3 min read',
    category: 'Subsidies',
    tags: ['Interest Subsidy', 'Crop Loans', 'Financial Relief'],
    image: 'https://via.placeholder.com/800x400/ca8a04/ffffff?text=Interest+Subsidy+Crop+Loans',
    featured: false,
    views: 1420,
    likes: 98,
    priority: 'medium',
    type: 'subsidy'
  },
  {
    id: '4',
    title: 'National Mission on Natural Farming Launched with ₹1,584 Crore Budget',
    excerpt: 'New mission aims to promote chemical-free farming practices across 10 lakh hectares over the next three years.',
    content: 'The government has launched the National Mission on Natural Farming with a budget allocation of ₹1,584 crore for three years. The mission aims to promote natural farming practices across 10 lakh hectares by 2026-27. It will provide training to farmers, establish natural farming hubs, and create market linkages for naturally grown produce. The mission targets both individual farmers and farmer producer organizations to create sustainable and profitable natural farming ecosystems.',
    author: 'Ministry of Agriculture',
    authorAvatar: 'https://via.placeholder.com/60x60/16a34a/ffffff?text=MA',
    date: '2024-01-12',
    readTime: '4 min read',
    category: 'Schemes',
    tags: ['Natural Farming', 'Organic', 'Sustainability'],
    image: 'https://via.placeholder.com/800x400/16a34a/ffffff?text=Natural+Farming+Mission',
    featured: false,
    views: 1150,
    likes: 87,
    priority: 'medium',
    type: 'scheme'
  },
  {
    id: '5',
    title: 'e-NAM Platform Integrates 1,000+ Mandis Across India',
    excerpt: 'Electronic National Agriculture Market achieves major milestone in creating unified national market for agricultural commodities.',
    content: 'The electronic National Agriculture Market (e-NAM) platform has successfully integrated over 1,000 agricultural mandis across 18 states and 3 union territories. This digital platform enables farmers to sell their produce online to buyers anywhere in the country, eliminating intermediaries and ensuring better prices. The platform offers transparent price discovery, quality testing facilities, and seamless payment systems. Recent additions include trading in organic produce and farmer-to-consumer direct sales.',
    author: 'Ministry of Agriculture',
    authorAvatar: 'https://via.placeholder.com/60x60/2563eb/ffffff?text=MA',
    date: '2024-01-11',
    readTime: '3 min read',
    category: 'Technology',
    tags: ['e-NAM', 'Digital Market', 'Price Discovery'],
    image: 'https://via.placeholder.com/800x400/2563eb/ffffff?text=e-NAM+Platform+Integration',
    featured: false,
    views: 890,
    likes: 72,
    priority: 'medium',
    type: 'notification'
  },
  {
    id: '6',
    title: 'Crop Insurance Premium Subsidy Enhanced Under PMFBY',
    excerpt: 'Government increases premium subsidy rates under Pradhan Mantri Fasal Bima Yojana to provide better coverage for farmers.',
    content: 'The government has enhanced premium subsidy rates under the Pradhan Mantri Fasal Bima Yojana (PMFBY) to make crop insurance more affordable for farmers. The subsidy rates have been increased to 90% for small and marginal farmers, while other farmers continue to receive 50% subsidy. The scheme covers all food crops, oilseeds, and annual commercial crops against natural calamities, pests, and diseases. The enhanced subsidy aims to increase insurance penetration among farmers.',
    author: 'Ministry of Agriculture',
    authorAvatar: 'https://via.placeholder.com/60x60/9333ea/ffffff?text=MA',
    date: '2024-01-10',
    readTime: '4 min read',
    category: 'Insurance',
    tags: ['Crop Insurance', 'PMFBY', 'Risk Coverage'],
    image: 'https://via.placeholder.com/800x400/9333ea/ffffff?text=Crop+Insurance+Subsidy',
    featured: false,
    views: 760,
    likes: 64,
    priority: 'low',
    type: 'scheme'
  }
];

const categories = ['All', 'Policy', 'Schemes', 'Subsidies', 'Insurance', 'Technology'];
const priorities = ['All', 'High', 'Medium', 'Low'];

export default function GovernmentUpdatesPage() {
  const [articles, setArticles] = useState<Article[]>(governmentArticles);
  const [filteredArticles, setFilteredArticles] = useState<Article[]>(governmentArticles);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPriority, setSelectedPriority] = useState('All');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      let filtered = articles;

      if (searchTerm) {
        filtered = filtered.filter(article =>
          article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
          article.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
        );
      }

      if (selectedCategory !== 'All') {
        filtered = filtered.filter(article => article.category === selectedCategory);
      }

      if (selectedPriority !== 'All') {
        filtered = filtered.filter(article => article.priority === selectedPriority.toLowerCase());
      }

      setFilteredArticles(filtered);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm, selectedCategory, selectedPriority, articles]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-700 border-green-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'policy':
        return <FileText className="w-4 h-4" />;
      case 'subsidy':
        return <TrendingUp className="w-4 h-4" />;
      case 'scheme':
        return <Building2 className="w-4 h-4" />;
      case 'notification':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const featuredArticle = filteredArticles.find(article => article.featured);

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
                <Building2 className="w-12 h-12 text-blue-600" />
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 bg-clip-text text-transparent mb-6">
            Government Updates
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Stay informed about the latest government policies, schemes, and initiatives
            <span className="block mt-2 text-lg">that impact farmers and agricultural development.</span>
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="max-w-5xl mx-auto mb-12">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
            
            <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-white/30">
              <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search government updates..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white/50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all duration-300"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Category</p>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 ${
                          selectedCategory === category
                            ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                            : 'bg-white/50 text-gray-700 hover:bg-blue-100 hover:text-blue-700'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Priority</p>
                  <div className="flex flex-wrap gap-2">
                    {priorities.map((priority) => (
                      <button
                        key={priority}
                        onClick={() => setSelectedPriority(priority)}
                        className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 ${
                          selectedPriority === priority
                            ? 'bg-purple-600 text-white shadow-lg transform scale-105'
                            : 'bg-white/50 text-gray-700 hover:bg-purple-100 hover:text-purple-700'
                        }`}
                      >
                        {priority}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Article */}
        {featuredArticle && (
          <div className="mb-16">
            <div className="relative group cursor-pointer" onClick={() => setSelectedArticle(featuredArticle)}>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/30 to-indigo-600/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
              
              <div className="relative bg-white/95 backdrop-blur-sm rounded-3xl overflow-hidden shadow-2xl border border-white/40 hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative h-80 md:h-full">
                    <Image
                      src={featuredArticle.image}
                      alt={featuredArticle.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        Featured
                      </span>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getPriorityColor(featuredArticle.priority)}`}>
                        {featuredArticle.priority.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-8 md:p-12">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex items-center gap-1 text-blue-600">
                        {getTypeIcon(featuredArticle.type)}
                      </div>
                      <span className="text-blue-600 font-medium">{featuredArticle.category}</span>
                    </div>
                    
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                      {featuredArticle.title}
                    </h2>
                    
                    <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                      {featuredArticle.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Image
                          src={featuredArticle.authorAvatar}
                          alt={featuredArticle.author}
                          width={40}
                          height={40}
                          className="rounded-full"
                        />
                        <div>
                          <p className="font-medium text-gray-900">{featuredArticle.author}</p>
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <Clock className="w-3 h-3" />
                            <span>{featuredArticle.readTime}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <TrendingUp className="w-4 h-4" />
                          <span>{featuredArticle.views.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span>❤️</span>
                          <span>{featuredArticle.likes}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.filter(article => !article.featured).map((article) => (
            <div
              key={article.id}
              className="group cursor-pointer"
              onClick={() => setSelectedArticle(article)}
            >
              <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl border border-white/30 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="relative h-48">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="bg-white/90 backdrop-blur-sm text-blue-700 px-2 py-1 rounded-lg text-xs font-medium">
                      {article.category}
                    </span>
                    <span className={`px-2 py-1 rounded-lg text-xs font-medium border ${getPriorityColor(article.priority)}`}>
                      {article.priority.toUpperCase()}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      {getTypeIcon(article.type)}
                    </div>
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(article.date)}</span>
                    <span>•</span>
                    <Clock className="w-4 h-4" />
                    <span>{article.readTime}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {article.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Image
                        src={article.authorAvatar}
                        alt={article.author}
                        width={32}
                        height={32}
                        className="rounded-full"
                      />
                      <span className="text-sm font-medium text-gray-700">{article.author}</span>
                    </div>
                    
                    <div className="flex items-center gap-3 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        <span>{article.views.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span>❤️</span>
                        <span>{article.likes}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mt-4">
                    {article.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading updates...</p>
          </div>
        )}

        {/* No Results State */}
        {!isLoading && filteredArticles.length === 0 && (
          <div className="text-center py-16">
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 rounded-full blur-xl"></div>
              <FileText className="relative w-16 h-16 text-blue-600 mx-auto" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No updates found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="relative h-64 md:h-96">
              <Image
                src={selectedArticle.image}
                alt={selectedArticle.title}
                fill
                className="object-cover rounded-t-2xl"
              />
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors"
              >
                ✕
              </button>
              
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {selectedArticle.category}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getPriorityColor(selectedArticle.priority)}`}>
                  {selectedArticle.priority.toUpperCase()} PRIORITY
                </span>
              </div>
            </div>
            
            <div className="p-8 md:p-12">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1 text-blue-600">
                  {getTypeIcon(selectedArticle.type)}
                </div>
                <span className="text-blue-600 font-medium">{selectedArticle.category}</span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {selectedArticle.title}
              </h1>
              
              <div className="flex items-center gap-6 mb-8 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{selectedArticle.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(selectedArticle.date)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{selectedArticle.readTime}</span>
                </div>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed text-lg">
                  {selectedArticle.content}
                </p>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-8">
                {selectedArticle.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}