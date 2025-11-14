'use client';

import { useState, useEffect } from 'react';
import { Calendar, Clock, User, Tag, Search, TrendingUp, Leaf, Sprout, Wheat } from 'lucide-react';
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
}

const agricultureArticles: Article[] = [
  {
    id: '1',
    title: 'Revolutionary Drip Irrigation Techniques Save 40% Water in Punjab Farms',
    excerpt: 'Discover how modern drip irrigation systems are transforming agriculture in Punjab, leading to significant water conservation and increased crop yields.',
    content: 'Modern drip irrigation technology is revolutionizing farming practices across Punjab. Farmers are reporting up to 40% water savings while maintaining or even increasing crop yields. This sustainable approach not only conserves precious water resources but also reduces labor costs and improves fertilizer efficiency.',
    author: 'Dr. Rajesh Kumar',
    authorAvatar: 'https://via.placeholder.com/60x60/10b981/ffffff?text=RK',
    date: '2024-01-15',
    readTime: '5 min read',
    category: 'Irrigation',
    tags: ['Water Conservation', 'Technology', 'Sustainability'],
    image: 'https://via.placeholder.com/800x400/059669/ffffff?text=Drip+Irrigation+Technology',
    featured: true,
    views: 1250,
    likes: 89
  },
  {
    id: '2',
    title: 'Organic Farming Movement Gains Momentum in Southern India',
    excerpt: 'More farmers are embracing organic farming methods, creating healthier produce and sustainable agricultural practices.',
    content: 'The organic farming movement is experiencing unprecedented growth in southern India. Farmers are discovering that organic methods not only produce healthier crops but also command premium prices in the market. Government subsidies and training programs are making the transition more accessible than ever.',
    author: 'Priya Sharma',
    authorAvatar: 'https://via.placeholder.com/60x60/059669/ffffff?text=PS',
    date: '2024-01-14',
    readTime: '4 min read',
    category: 'Organic Farming',
    tags: ['Organic', 'Sustainability', 'Health'],
    image: 'https://via.placeholder.com/800x400/10b981/ffffff?text=Organic+Farming+Movement',
    featured: false,
    views: 890,
    likes: 67
  },
  {
    id: '3',
    title: 'Climate-Resistant Crop Varieties Show Promise in Drought-Prone Regions',
    excerpt: 'New seed varieties developed by agricultural scientists are helping farmers adapt to changing climate conditions.',
    content: 'Agricultural scientists have developed new crop varieties that show remarkable resistance to drought and extreme weather conditions. These climate-resistant seeds are proving particularly valuable in regions affected by irregular rainfall patterns, offering farmers a reliable option for maintaining productivity.',
    author: 'Prof. Anita Desai',
    authorAvatar: 'https://via.placeholder.com/60x60/0d9488/ffffff?text=AD',
    date: '2024-01-13',
    readTime: '6 min read',
    category: 'Crop Science',
    tags: ['Climate Change', 'Seeds', 'Innovation'],
    image: 'https://via.placeholder.com/800x400/0d9488/ffffff?text=Climate+Resistant+Crops',
    featured: false,
    views: 1100,
    likes: 78
  },
  {
    id: '4',
    title: 'Smart Agriculture: IoT Devices Transform Farm Management',
    excerpt: 'Internet of Things technology is enabling farmers to monitor and optimize their operations with unprecedented precision.',
    content: 'Smart agriculture using IoT devices is transforming how farmers manage their operations. From soil moisture sensors to automated irrigation systems, these technologies provide real-time data that helps optimize resource usage, predict weather patterns, and maximize yields while minimizing costs.',
    author: 'Vikram Patel',
    authorAvatar: 'https://via.placeholder.com/60x60/0f766e/ffffff?text=VP',
    date: '2024-01-12',
    readTime: '7 min read',
    category: 'Technology',
    tags: ['IoT', 'Smart Farming', 'Innovation'],
    image: 'https://via.placeholder.com/800x400/0f766e/ffffff?text=Smart+Agriculture+IoT',
    featured: false,
    views: 1450,
    likes: 95
  },
  {
    id: '5',
    title: 'Government Subsidy Programs Boost Sustainable Agriculture Adoption',
    excerpt: 'Comprehensive subsidy programs are making sustainable farming practices more accessible to small and medium-scale farmers.',
    content: 'Government initiatives offering substantial subsidies for sustainable farming equipment and practices are seeing high adoption rates. These programs cover everything from solar-powered irrigation systems to organic certification costs, making environmentally friendly farming economically viable for farmers of all scales.',
    author: 'Suresh Reddy',
    authorAvatar: 'https://via.placeholder.com/60x60/047857/ffffff?text=SR',
    date: '2024-01-11',
    readTime: '5 min read',
    category: 'Policy',
    tags: ['Government', 'Subsidies', 'Sustainability'],
    image: 'https://via.placeholder.com/800x400/047857/ffffff?text=Government+Subsidy+Programs',
    featured: false,
    views: 980,
    likes: 72
  },
  {
    id: '6',
    title: 'Crop Rotation Strategies Increase Soil Health and Yields',
    excerpt: 'Farmers are rediscovering traditional crop rotation techniques enhanced with modern scientific understanding.',
    content: 'Modern crop rotation strategies, combining traditional knowledge with scientific research, are proving highly effective for maintaining soil health and increasing yields. Farmers implementing systematic rotation patterns report improved soil fertility, reduced pest problems, and more consistent harvests.',
    author: 'Dr. Meena Gupta',
    authorAvatar: 'https://via.placeholder.com/60x60/065f46/ffffff?text=MG',
    date: '2024-01-10',
    readTime: '6 min read',
    category: 'Soil Management',
    tags: ['Crop Rotation', 'Soil Health', 'Traditional Knowledge'],
    image: 'https://via.placeholder.com/800x400/065f46/ffffff?text=Crop+Rotation+Strategies',
    featured: false,
    views: 750,
    likes: 58
  }
];

const categories = ['All', 'Irrigation', 'Organic Farming', 'Crop Science', 'Technology', 'Policy', 'Soil Management'];

export default function AgricultureNewsPage() {
  const [articles, setArticles] = useState<Article[]>(agricultureArticles);
  const [filteredArticles, setFilteredArticles] = useState<Article[]>(agricultureArticles);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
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

      setFilteredArticles(filtered);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm, selectedCategory, articles]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const featuredArticle = filteredArticles.find(article => article.featured);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-teal-400/20 to-green-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative container mx-auto px-4 py-12">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full blur-lg opacity-20 animate-pulse"></div>
              <div className="relative p-4 bg-white/80 backdrop-blur-sm rounded-full border border-white/20 shadow-xl">
                <Leaf className="w-12 h-12 text-green-600" />
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-green-900 via-emerald-900 to-teal-900 bg-clip-text text-transparent mb-6">
            Agriculture News
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Stay updated with the latest agricultural innovations, farming techniques, and sustainable practices
            <span className="block mt-2 text-lg">that are shaping the future of farming.</span>
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
            
            <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-white/30">
              <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search agriculture news..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white/50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:bg-white transition-all duration-300"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      selectedCategory === category
                        ? 'bg-green-600 text-white shadow-lg transform scale-105'
                        : 'bg-white/50 text-gray-700 hover:bg-green-100 hover:text-green-700'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Featured Article */}
        {featuredArticle && (
          <div className="mb-16">
            <div className="relative group cursor-pointer" onClick={() => setSelectedArticle(featuredArticle)}>
              <div className="absolute inset-0 bg-gradient-to-r from-green-600/30 to-emerald-600/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
              
              <div className="relative bg-white/95 backdrop-blur-sm rounded-3xl overflow-hidden shadow-2xl border border-white/40 hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative h-80 md:h-full">
                    <Image
                      src={featuredArticle.image}
                      alt={featuredArticle.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        Featured
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-8 md:p-12">
                    <div className="flex items-center gap-2 mb-4">
                      <Tag className="w-4 h-4 text-green-600" />
                      <span className="text-green-600 font-medium">{featuredArticle.category}</span>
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
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/90 backdrop-blur-sm text-green-700 px-2 py-1 rounded-lg text-xs font-medium">
                      {article.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(article.date)}</span>
                    <span>•</span>
                    <Clock className="w-4 h-4" />
                    <span>{article.readTime}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-green-600 transition-colors">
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
                        className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs"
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
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
            <p className="mt-4 text-gray-600">Loading articles...</p>
          </div>
        )}

        {/* No Results State */}
        {!isLoading && filteredArticles.length === 0 && (
          <div className="text-center py-16">
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-emerald-400/20 rounded-full blur-xl"></div>
              <Sprout className="relative w-16 h-16 text-green-600 mx-auto" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No articles found</h3>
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
            </div>
            
            <div className="p-8 md:p-12">
              <div className="flex items-center gap-2 mb-4">
                <Tag className="w-4 h-4 text-green-600" />
                <span className="text-green-600 font-medium">{selectedArticle.category}</span>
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
                    className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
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