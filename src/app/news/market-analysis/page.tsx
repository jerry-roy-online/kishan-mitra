'use client';

import { useState, useEffect } from 'react';
import { Calendar, Clock, User, Tag, Search, TrendingUp, TrendingDown, DollarSign, BarChart3, Activity } from 'lucide-react';
import Image from 'next/image';

interface MarketData {
  commodity: string;
  currentPrice: number;
  previousPrice: number;
  change: number;
  changePercent: number;
  unit: string;
  location: string;
  trend: 'up' | 'down' | 'stable';
}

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
  marketData?: MarketData[];
  analysisType: 'price' | 'trend' | 'forecast' | 'report';
  priority?: 'low' | 'medium' | 'high';
  priceChange?: string;
  marketTrend?: 'bullish' | 'bearish' | 'neutral';
}

const marketArticles: Article[] = [
  {
    id: '1',
    title: 'Wheat Prices Surge 15% Amid Global Supply Concerns',
    excerpt: 'Domestic wheat prices reach new highs as global supply chain disruptions and weather concerns impact international markets.',
    content: 'The wheat market has experienced significant volatility in recent weeks, with domestic prices surging by 15% to reach ₹2,850 per quintal. This price increase is driven by multiple factors including reduced global wheat supplies due to geopolitical tensions, adverse weather conditions in major producing regions, and increased demand from importing countries. Indian wheat exports have seen a 23% year-on-year increase, further tightening domestic supply. Market analysts predict continued price strength in the near term, with support levels around ₹2,750 per quintal.',
    author: 'Market Research Team',
    authorAvatar: 'https://via.placeholder.com/60x60/059669/ffffff?text=MR',
    date: '2024-01-15',
    readTime: '5 min read',
    category: 'Grains',
    tags: ['Wheat', 'Price Analysis', 'Global Markets'],
    image: 'https://via.placeholder.com/800x400/059669/ffffff?text=Wheat+Price+Surge',
    featured: true,
    views: 1850,
    likes: 142,
    priority: 'high',
    priceChange: '+15%',
    marketTrend: 'bullish',
    analysisType: 'price'
  },
  {
    id: '2',
    title: 'Cotton Market Shows Bullish Trend with 8% Monthly Gain',
    excerpt: 'Cotton prices strengthen on improved demand from textile mills and reduced acreage concerns for upcoming season.',
    content: 'Cotton futures have gained 8% over the past month, trading at ₹62,500 per candy as demand from textile mills shows robust recovery. The market is supported by concerns over reduced cotton acreage in the upcoming season as farmers shift to more profitable crops. Export demand from Bangladesh and Vietnam has also contributed to price strength. Technical indicators suggest continued bullish momentum with resistance levels at ₹64,000 per candy. The Cotton Corporation of India continues to maintain buffer stocks to ensure price stability.',
    author: 'Commodity Analyst',
    authorAvatar: 'https://via.placeholder.com/60x60/dc2626/ffffff?text=CA',
    date: '2024-01-14',
    readTime: '4 min read',
    category: 'Fiber',
    tags: ['Cotton', 'Textile Demand', 'Price Forecast'],
    image: 'https://via.placeholder.com/800x400/dc2626/ffffff?text=Cotton+Bullish+Trend',
    featured: false,
    views: 1680,
    likes: 128,
    priority: 'high',
    priceChange: '+8%',
    marketTrend: 'bullish',
    analysisType: 'trend'
  },
  {
    id: '3',
    title: 'Soybean Complex Faces Pressure from Import Duty Reduction',
    excerpt: 'Government decision to reduce import duties on edible oils creates downward pressure on domestic soybean prices.',
    content: 'The soybean complex has come under pressure following the government\'s decision to reduce import duties on crude and refined edible oils. Soybean prices have declined by 6% to ₹4,850 per quintal, while soybean meal prices have dropped 4% to ₹42,500 per tonne. The duty reduction aims to control domestic edible oil prices but has impacted farmer realizations. Market participants expect continued volatility as the market adjusts to the new duty structure. Crushing margins have improved for processors, but farmer selling remains subdued at current price levels.',
    author: 'Oilseed Expert',
    authorAvatar: 'https://via.placeholder.com/60x60/ca8a04/ffffff?text=OE',
    date: '2024-01-13',
    readTime: '4 min read',
    category: 'Oilseeds',
    tags: ['Soybean', 'Import Duty', 'Price Impact'],
    image: 'https://via.placeholder.com/800x400/ca8a04/ffffff?text=Soybean+Price+Pressure',
    featured: false,
    views: 1420,
    likes: 98,
    priority: 'medium',
    priceChange: '-6%',
    marketTrend: 'bearish',
    analysisType: 'price'
  },
  {
    id: '4',
    title: 'Spice Trade Shows Resilience with 12% Export Growth',
    excerpt: 'Indian spice exports maintain strong momentum despite global economic headwinds, with turmeric and cumin leading gains.',
    content: 'India\'s spice exports have shown remarkable resilience, growing 12% year-on-year to reach $3.8 billion. Turmeric exports surged 25% to $240 million, while cumin exports increased 18% to $420 million. The growth is attributed to strong demand from Middle Eastern and European markets, coupled with supply chain diversification away from traditional suppliers. Quality improvements and organic certification have helped Indian spices command premium prices. The Spices Board continues to support exporters through trade promotion initiatives and quality enhancement programs.',
    author: 'Export Specialist',
    authorAvatar: 'https://via.placeholder.com/60x60/16a34a/ffffff?text=ES',
    date: '2024-01-12',
    readTime: '5 min read',
    category: 'Spices',
    tags: ['Spice Exports', 'Turmeric', 'Cumin'],
    image: 'https://via.placeholder.com/800x400/16a34a/ffffff?text=Spice+Export+Growth',
    featured: false,
    views: 1150,
    likes: 87,
    priority: 'medium',
    priceChange: '+12%',
    marketTrend: 'bullish',
    analysisType: 'report'
  },
  {
    id: '5',
    title: 'Pulses Market Remains Stable with Adequate Buffer Stocks',
    excerpt: 'Government buffer stock management helps maintain price stability in key pulse varieties despite seasonal demand fluctuations.',
    content: 'The pulses market has maintained relative stability with adequate government buffer stocks providing price support. Tur dal prices remain steady at ₹105-110 per kg, while chana dal trades at ₹65-70 per kg. The government\'s procurement operations and strategic releases have effectively managed supply-demand dynamics. Import policies for tur and urad have ensured sufficient domestic availability. Market analysts expect continued stability in the near term, with any price movements likely to be range-bound. Farmer selling has improved with current price levels covering production costs.',
    author: 'Pulses Analyst',
    authorAvatar: 'https://via.placeholder.com/60x60/2563eb/ffffff?text=PA',
    date: '2024-01-11',
    readTime: '3 min read',
    category: 'Pulses',
    tags: ['Pulses', 'Buffer Stocks', 'Price Stability'],
    image: 'https://via.placeholder.com/800x400/2563eb/ffffff?text=Pulses+Market+Stable',
    featured: false,
    views: 890,
    likes: 72,
    priority: 'medium',
    priceChange: '0%',
    marketTrend: 'neutral',
    analysisType: 'forecast'
  },
  {
    id: '6',
    title: 'Fertilizer Price Trends Indicate Seasonal Demand Surge',
    excerpt: 'DAP and urea prices show seasonal uptick as farmers prepare for rabi season sowing activities across major agricultural states.',
    content: 'Fertilizer prices have shown a seasonal uptick with DAP prices increasing 5% to ₹1,350 per bag and urea prices firming up to ₹268 per bag. The price movement reflects increased demand as farmers prepare for rabi season sowing. Government subsidy mechanisms continue to support affordable fertilizer access for farmers. Import dependency for phosphatic and potassic fertilizers remains a concern, with global price movements impacting domestic costs. The government is promoting balanced fertilizer use through its nutrient-based subsidy scheme and soil health card program.',
    author: 'Input Specialist',
    authorAvatar: 'https://via.placeholder.com/60x60/9333ea/ffffff?text=IS',
    date: '2024-01-10',
    readTime: '4 min read',
    category: 'Inputs',
    tags: ['Fertilizers', 'Seasonal Demand', 'Input Costs'],
    image: 'https://via.placeholder.com/800x400/9333ea/ffffff?text=Fertilizer+Price+Trends',
    featured: false,
    views: 760,
    likes: 64,
    priority: 'low',
    priceChange: '+5%',
    marketTrend: 'bullish',
    analysisType: 'trend'
  }
];

const categories = ['All', 'Grains', 'Fiber Crops', 'Pulses', 'Spices', 'Oilseeds', 'Horticulture'];
const analysisTypes = ['All', 'Price Analysis', 'Trend Analysis', 'Market Forecast', 'Special Report'];

export default function MarketAnalysisPage() {
  const [articles, setArticles] = useState<Article[]>(marketArticles);
  const [filteredArticles, setFilteredArticles] = useState<Article[]>(marketArticles);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedAnalysisType, setSelectedAnalysisType] = useState('All');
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

      if (selectedAnalysisType !== 'All') {
        const typeMap: { [key: string]: string } = {
          'Price Analysis': 'price',
          'Trend Analysis': 'trend',
          'Market Forecast': 'forecast',
          'Special Report': 'report'
        };
        filtered = filtered.filter(article => article.analysisType === typeMap[selectedAnalysisType]);
      }

      setFilteredArticles(filtered);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm, selectedCategory, selectedAnalysisType, articles]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-600" />;
      case 'stable':
        return <Activity className="w-4 h-4 text-yellow-600" />;
    }
  };

  const getAnalysisTypeColor = (type: string) => {
    switch (type) {
      case 'price':
        return 'bg-green-100 text-green-700';
      case 'trend':
        return 'bg-blue-100 text-blue-700';
      case 'forecast':
        return 'bg-purple-100 text-purple-700';
      case 'report':
        return 'bg-orange-100 text-orange-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const featuredArticle = filteredArticles.find(article => article.featured);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-amber-400/20 to-orange-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-red-400/20 to-amber-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative container mx-auto px-4 py-12">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-orange-600 rounded-full blur-lg opacity-20 animate-pulse"></div>
              <div className="relative p-4 bg-white/80 backdrop-blur-sm rounded-full border border-white/20 shadow-xl">
                <BarChart3 className="w-12 h-12 text-amber-600" />
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-amber-900 via-orange-900 to-red-900 bg-clip-text text-transparent mb-6">
            Market Analysis
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive market insights, price analysis, and trend forecasts
            <span className="block mt-2 text-lg">for agricultural commodities and trading strategies.</span>
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="max-w-5xl mx-auto mb-12">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-600/20 to-orange-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
            
            <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-white/30">
              <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search market analysis..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white/50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 focus:bg-white transition-all duration-300"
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
                            ? 'bg-amber-600 text-white shadow-lg transform scale-105'
                            : 'bg-white/50 text-gray-700 hover:bg-amber-100 hover:text-amber-700'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Analysis Type</p>
                  <div className="flex flex-wrap gap-2">
                    {analysisTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => setSelectedAnalysisType(type)}
                        className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 ${
                          selectedAnalysisType === type
                            ? 'bg-orange-600 text-white shadow-lg transform scale-105'
                            : 'bg-white/50 text-gray-700 hover:bg-orange-100 hover:text-orange-700'
                        }`}
                      >
                        {type}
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
              <div className="absolute inset-0 bg-gradient-to-r from-amber-600/30 to-orange-600/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
              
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
                      <span className="bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        Featured
                      </span>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getAnalysisTypeColor(featuredArticle.analysisType)}`}>
                        {featuredArticle.analysisType.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-8 md:p-12">
                    <div className="flex items-center gap-2 mb-4">
                      <DollarSign className="w-4 h-4 text-amber-600" />
                      <span className="text-amber-600 font-medium">{featuredArticle.category}</span>
                    </div>
                    
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                      {featuredArticle.title}
                    </h2>
                    
                    <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                      {featuredArticle.excerpt}
                    </p>
                    
                    {/* Market Data Table for Featured Article */}
                    {featuredArticle.marketData && (
                      <div className="mb-6">
                        <h4 className="font-semibold text-gray-900 mb-3">Key Market Data</h4>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <div className="grid gap-2">
                            {featuredArticle.marketData.slice(0, 2).map((data, index) => (
                              <div key={index} className="flex items-center justify-between text-sm">
                                <span className="font-medium">{data.commodity}</span>
                                <div className="flex items-center gap-2">
                                  <span className="font-semibold">₹{data.currentPrice.toLocaleString()}</span>
                                  {getTrendIcon(data.trend)}
                                  <span className={`font-medium ${
                                    data.changePercent > 0 ? 'text-green-600' : data.changePercent < 0 ? 'text-red-600' : 'text-yellow-600'
                                  }`}>
                                    {data.changePercent > 0 ? '+' : ''}{data.changePercent}%
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                    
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
                    <span className="bg-white/90 backdrop-blur-sm text-amber-700 px-2 py-1 rounded-lg text-xs font-medium">
                      {article.category}
                    </span>
                    <span className={`px-2 py-1 rounded-lg text-xs font-medium ${getAnalysisTypeColor(article.analysisType)}`}>
                      {article.analysisType.toUpperCase()}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3 text-sm text-gray-500">
                    <DollarSign className="w-4 h-4" />
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(article.date)}</span>
                    <span>•</span>
                    <Clock className="w-4 h-4" />
                    <span>{article.readTime}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-amber-600 transition-colors">
                    {article.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  
                  {/* Mini Market Data */}
                  {article.marketData && article.marketData.length > 0 && (
                    <div className="mb-4">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium text-gray-700">{article.marketData[0].commodity}</span>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">₹{article.marketData[0].currentPrice.toLocaleString()}</span>
                            {getTrendIcon(article.marketData[0].trend)}
                            <span className={`font-medium ${
                              article.marketData[0].changePercent > 0 ? 'text-green-600' : article.marketData[0].changePercent < 0 ? 'text-red-600' : 'text-yellow-600'
                            }`}>
                              {article.marketData[0].changePercent > 0 ? '+' : ''}{article.marketData[0].changePercent}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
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
                        className="bg-amber-100 text-amber-700 px-2 py-1 rounded-full text-xs"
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
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
            <p className="mt-4 text-gray-600">Loading market analysis...</p>
          </div>
        )}

        {/* No Results State */}
        {!isLoading && filteredArticles.length === 0 && (
          <div className="text-center py-16">
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400/20 to-orange-400/20 rounded-full blur-xl"></div>
              <BarChart3 className="relative w-16 h-16 text-amber-600 mx-auto" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No analysis found</h3>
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
                <span className="bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {selectedArticle.category}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getAnalysisTypeColor(selectedArticle.analysisType)}`}>
                  {selectedArticle.analysisType.toUpperCase()}
                </span>
              </div>
            </div>
            
            <div className="p-8 md:p-12">
              <div className="flex items-center gap-2 mb-4">
                <DollarSign className="w-4 h-4 text-amber-600" />
                <span className="text-amber-600 font-medium">{selectedArticle.category}</span>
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
              
              {/* Full Market Data Table */}
              {selectedArticle.marketData && selectedArticle.marketData.length > 0 && (
                <div className="mt-8">
                  <h4 className="font-semibold text-gray-900 mb-4">Market Data</h4>
                  <div className="bg-gray-50 rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Commodity</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Current Price</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Previous Price</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Change</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Trend</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedArticle.marketData.map((data, index) => (
                          <tr key={index} className="border-b border-gray-200 last:border-b-0">
                            <td className="px-4 py-3 font-medium text-gray-900">{data.commodity}</td>
                            <td className="px-4 py-3 font-semibold">₹{data.currentPrice.toLocaleString()}</td>
                            <td className="px-4 py-3 text-gray-600">₹{data.previousPrice.toLocaleString()}</td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <span className={`font-medium ${
                                  data.changePercent > 0 ? 'text-green-600' : data.changePercent < 0 ? 'text-red-600' : 'text-yellow-600'
                                }`}>
                                  {data.changePercent > 0 ? '+' : ''}{data.changePercent}%
                                </span>
                                {getTrendIcon(data.trend)}
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span className="text-sm text-gray-600">{data.location}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
              
              <div className="flex flex-wrap gap-2 mt-8">
                {selectedArticle.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm"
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