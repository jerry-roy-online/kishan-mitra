'use client';

import { useState } from 'react';
import { BookOpen, Clock, User, Tag, Search, Filter, ChevronRight, Star, TrendingUp, Award, Lightbulb } from 'lucide-react';

interface Guide {
  id: string;
  title: string;
  description: string;
  content: string;
  author: string;
  readTime: string;
  category: string;
  tags: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  rating: number;
  views: number;
  image: string;
  featured: boolean;
}

const guidesData: Guide[] = [
  {
    id: '1',
    title: 'Complete Guide to Modern Irrigation Techniques',
    description: 'Learn about drip irrigation, sprinkler systems, and water conservation methods',
    content: 'Modern irrigation techniques have revolutionized agriculture by maximizing water efficiency and crop yields. This comprehensive guide covers everything from basic drip irrigation setup to advanced automated systems, helping farmers reduce water consumption by up to 40% while maintaining optimal crop health.',
    author: 'Dr. Rajesh Kumar',
    readTime: '15 min read',
    category: 'Irrigation',
    tags: ['Water Conservation', 'Technology', 'Efficiency'],
    difficulty: 'Intermediate',
    rating: 4.8,
    views: 2540,
    image: 'https://via.placeholder.com/600x300/3b82f6/ffffff?text=Irrigation+Guide',
    featured: true
  },
  {
    id: '2',
    title: 'Organic Farming: From Basics to Certification',
    description: 'Step-by-step guide to transitioning to organic farming and obtaining certification',
    content: 'Organic farming is not just a trend but a sustainable approach to agriculture that benefits both the environment and consumers. This guide walks you through the entire process of converting conventional farms to organic practices, including soil preparation, natural pest control, and navigating the certification process.',
    author: 'Priya Sharma',
    readTime: '20 min read',
    category: 'Organic Farming',
    tags: ['Sustainability', 'Certification', 'Natural Methods'],
    difficulty: 'Beginner',
    rating: 4.9,
    views: 1890,
    image: 'https://via.placeholder.com/600x300/10b981/ffffff?text=Organic+Farming',
    featured: true
  },
  {
    id: '3',
    title: 'Soil Health Management and Testing',
    description: 'Understanding soil composition, testing methods, and improvement techniques',
    content: 'Healthy soil is the foundation of successful agriculture. This guide explains how to assess soil health, interpret test results, and implement improvement strategies. Learn about soil pH, nutrient balance, organic matter content, and biological activity to optimize your farming practices.',
    author: 'Prof. Anita Desai',
    readTime: '18 min read',
    category: 'Soil Management',
    tags: ['Soil Testing', 'Nutrients', 'pH Balance'],
    difficulty: 'Advanced',
    rating: 4.7,
    views: 1650,
    image: 'https://via.placeholder.com/600x300/059669/ffffff?text=Soil+Health',
    featured: false
  },
  {
    id: '4',
    title: 'Pest Management: Integrated Approaches',
    description: 'Comprehensive guide to pest control using integrated pest management techniques',
    content: 'Integrated Pest Management (IPM) combines biological, cultural, and chemical methods to control pests effectively while minimizing environmental impact. This guide covers pest identification, monitoring techniques, natural predators, and strategic pesticide use for sustainable crop protection.',
    author: 'Vikram Patel',
    readTime: '22 min read',
    category: 'Pest Control',
    tags: ['IPM', 'Natural Predators', 'Sustainable'],
    difficulty: 'Intermediate',
    rating: 4.6,
    views: 2100,
    image: 'https://via.placeholder.com/600x300/0d9488/ffffff?text=Pest+Management',
    featured: false
  },
  {
    id: '5',
    title: 'Greenhouse Farming for Beginners',
    description: 'Essential guide to starting and managing a successful greenhouse operation',
    content: 'Greenhouse farming offers controlled environment agriculture that can significantly increase yields and extend growing seasons. This beginner-friendly guide covers greenhouse selection, climate control, crop scheduling, and cost management to help you establish a profitable operation.',
    author: 'Suresh Reddy',
    readTime: '25 min read',
    category: 'Greenhouse',
    tags: ['Controlled Environment', 'Climate Control', 'Year-round'],
    difficulty: 'Beginner',
    rating: 4.5,
    views: 3200,
    image: 'https://via.placeholder.com/600x300/0f766e/ffffff?text=Greenhouse+Farming',
    featured: true
  },
  {
    id: '6',
    title: 'Farm Equipment Maintenance Guide',
    description: 'Proper maintenance schedules and techniques for agricultural machinery',
    content: 'Regular maintenance of farm equipment is crucial for preventing costly breakdowns and ensuring optimal performance. This guide provides detailed maintenance schedules, troubleshooting tips, and best practices for tractors, harvesters, irrigation systems, and other essential farm machinery.',
    author: 'Dr. Meena Gupta',
    readTime: '12 min read',
    category: 'Equipment',
    tags: ['Maintenance', 'Machinery', 'Preventive'],
    difficulty: 'Intermediate',
    rating: 4.4,
    views: 1450,
    image: 'https://via.placeholder.com/600x300/047857/ffffff?text=Equipment+Guide',
    featured: false
  },
  {
    id: '7',
    title: 'Crop Rotation Strategies for Maximum Yield',
    description: 'Advanced crop rotation techniques to improve soil health and increase productivity',
    content: 'Strategic crop rotation is one of the most effective ways to maintain soil fertility and break pest cycles. This advanced guide explores complex rotation patterns, cover cropping integration, and how to design rotation schedules that maximize both soil health and economic returns.',
    author: 'Ramesh Singh',
    readTime: '16 min read',
    category: 'Crop Management',
    tags: ['Rotation', 'Soil Fertility', 'Planning'],
    difficulty: 'Advanced',
    rating: 4.8,
    views: 1750,
    image: 'https://via.placeholder.com/600x300/065f46/ffffff?text=Crop+Rotation',
    featured: false
  },
  {
    id: '8',
    title: 'Water Conservation in Agriculture',
    description: 'Innovative techniques for reducing water usage while maintaining crop quality',
    content: 'Water scarcity is becoming an increasingly critical issue in agriculture. This guide presents innovative conservation techniques including rainwater harvesting, drought-resistant crops, soil moisture monitoring, and precision irrigation systems that can reduce water usage by up to 50%.',
    author: 'Sunita Verma',
    readTime: '19 min read',
    category: 'Water Management',
    tags: ['Conservation', 'Drought', 'Efficiency'],
    difficulty: 'Intermediate',
    rating: 4.7,
    views: 2300,
    image: 'https://via.placeholder.com/600x300/1e40af/ffffff?text=Water+Conservation',
    featured: false
  }
];

const categories = ['All', 'Irrigation', 'Organic Farming', 'Soil Management', 'Pest Control', 'Greenhouse', 'Equipment', 'Crop Management', 'Water Management'];
const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function GuidesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null);
  const [filteredGuides, setFilteredGuides] = useState(guidesData);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    filterGuides(term, selectedCategory, selectedDifficulty);
  };

  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category);
    filterGuides(searchTerm, category, selectedDifficulty);
  };

  const handleDifficultyFilter = (difficulty: string) => {
    setSelectedDifficulty(difficulty);
    filterGuides(searchTerm, selectedCategory, difficulty);
  };

  const filterGuides = (term: string, category: string, difficulty: string) => {
    let filtered = guidesData;

    if (term) {
      filtered = filtered.filter(guide =>
        guide.title.toLowerCase().includes(term.toLowerCase()) ||
        guide.description.toLowerCase().includes(term.toLowerCase()) ||
        guide.tags.some(tag => tag.toLowerCase().includes(term.toLowerCase()))
      );
    }

    if (category !== 'All') {
      filtered = filtered.filter(guide => guide.category === category);
    }

    if (difficulty !== 'All') {
      filtered = filtered.filter(guide => guide.difficulty === difficulty);
    }

    setFilteredGuides(filtered);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-700';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'Advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  if (selectedGuide) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <div className="container mx-auto px-4 py-12">
          <button
            onClick={() => setSelectedGuide(null)}
            className="mb-8 flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
          >
            <ChevronRight className="w-5 h-5 rotate-180" />
            Back to Guides
          </button>

          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="relative h-64 bg-gradient-to-r from-green-500 to-emerald-500">
              <img
                src={selectedGuide.image}
                alt={selectedGuide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                  {selectedGuide.category}
                </span>
              </div>
            </div>

            <div className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(selectedGuide.difficulty)}`}>
                  {selectedGuide.difficulty}
                </span>
                <div className="flex items-center gap-1">
                  {renderStars(selectedGuide.rating)}
                  <span className="ml-2 text-gray-600 text-sm">({selectedGuide.rating})</span>
                </div>
              </div>

              <h1 className="text-4xl font-bold text-gray-800 mb-4">{selectedGuide.title}</h1>
              
              <div className="flex items-center gap-6 text-gray-600 mb-8">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{selectedGuide.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{selectedGuide.readTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  <span>{selectedGuide.views.toLocaleString()} views</span>
                </div>
              </div>

              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed mb-6">{selectedGuide.description}</p>
                <p className="text-gray-600 leading-relaxed">{selectedGuide.content}</p>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="flex flex-wrap gap-2">
                  {selectedGuide.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
                <BookOpen className="w-12 h-12 text-green-600" />
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-green-900 via-emerald-900 to-teal-900 bg-clip-text text-transparent mb-6">
            Agricultural Guides
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive guides and tutorials to help you master modern farming techniques
            <span className="block mt-2 text-lg">and improve your agricultural practices.</span>
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="relative group mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
            <div className="relative flex items-center bg-white/80 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl p-2">
              <Search className="w-6 h-6 text-green-600 ml-4" />
              <input
                type="text"
                placeholder="Search guides by title, description, or tags..."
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
                    ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg'
                    : 'bg-white/60 backdrop-blur-sm text-gray-600 hover:bg-white/80 border border-white/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {difficulties.map((difficulty) => (
              <button
                key={difficulty}
                onClick={() => handleDifficultyFilter(difficulty)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedDifficulty === difficulty
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                    : 'bg-white/40 backdrop-blur-sm text-gray-600 hover:bg-white/60 border border-white/10'
                }`}
              >
                {difficulty}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Guides */}
        {filteredGuides.some(guide => guide.featured) && (
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <Award className="w-8 h-8 text-yellow-500" />
              <h2 className="text-3xl font-bold text-gray-800">Featured Guides</h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              {filteredGuides.filter(guide => guide.featured).map((guide) => (
                <div
                  key={guide.id}
                  className="group bg-white/60 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden cursor-pointer"
                  onClick={() => setSelectedGuide(guide)}
                >
                  <div className="relative h-48 bg-gradient-to-br from-yellow-400 to-orange-400">
                    <img
                      src={guide.image}
                      alt={guide.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-yellow-700">
                        Featured
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(guide.difficulty)}`}>
                        {guide.difficulty}
                      </span>
                      <div className="flex items-center gap-1">
                        {renderStars(guide.rating)}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-green-600 transition-colors">
                      {guide.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {guide.description}
                    </p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{guide.readTime}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4" />
                        <span>{guide.views.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Guides */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-8">
            <Lightbulb className="w-8 h-8 text-blue-500" />
            <h2 className="text-3xl font-bold text-gray-800">All Guides</h2>
          </div>
          
          {filteredGuides.length === 0 ? (
            <div className="text-center py-16">
              <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No guides found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredGuides.map((guide) => (
                <div
                  key={guide.id}
                  className="group bg-white/60 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden cursor-pointer"
                  onClick={() => setSelectedGuide(guide)}
                >
                  <div className="relative h-48 bg-gradient-to-br from-green-400 to-emerald-400">
                    <img
                      src={guide.image}
                      alt={guide.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(guide.difficulty)}`}>
                        {guide.difficulty}
                      </span>
                      <div className="flex items-center gap-1">
                        {renderStars(guide.rating)}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-green-600 transition-colors">
                      {guide.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {guide.description}
                    </p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        <span>{guide.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{guide.readTime}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <TrendingUp className="w-4 h-4" />
                        <span>{guide.views.toLocaleString()} views</span>
                      </div>
                      <button className="flex items-center gap-2 text-green-600 hover:text-green-700 font-medium transition-colors">
                        Read More
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}