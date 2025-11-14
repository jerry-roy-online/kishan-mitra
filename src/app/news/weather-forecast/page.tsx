'use client';

import { useState, useEffect } from 'react';
import { Calendar, Clock, User, Tag, Search, Cloud, Sun, CloudRain, CloudSnow, Wind, Thermometer, Droplets, Eye, MapPin, AlertTriangle } from 'lucide-react';
import Image from 'next/image';

interface WeatherData {
  location: string;
  currentTemp: number;
  minTemp: number;
  maxTemp: number;
  humidity: number;
  windSpeed: number;
  visibility: number;
  condition: 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'stormy';
  precipitation: number;
  uvIndex: number;
  pressure: number;
}

interface ForecastDay {
  date: string;
  day: string;
  condition: 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'stormy';
  minTemp: number;
  maxTemp: number;
  precipitation: number;
  humidity: number;
  windSpeed: number;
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
  weatherData?: WeatherData;
  forecast?: ForecastDay[];
  alertLevel?: 'green' | 'yellow' | 'orange' | 'red';
  regions: string[];
}

const weatherArticles: Article[] = [
  {
    id: '1',
    title: 'Monsoon Arrives Early in Kerala, Set to Advance Rapidly',
    excerpt: 'Southwest monsoon has made an early onset over Kerala and is expected to advance rapidly across the country.',
    content: 'The southwest monsoon has arrived in Kerala three days ahead of its normal onset date, bringing relief to farmers and water managers across the country. The India Meteorological Department (IMD) has confirmed the monsoon\'s arrival and predicts rapid advancement over the next few weeks. Heavy rainfall is expected in coastal Karnataka, Kerala, and parts of Tamil Nadu over the next 5-7 days. Farmers are advised to begin sowing operations in rainfed areas. The early onset is expected to boost agricultural prospects for the kharif season.',
    author: 'Dr. Rajesh Kumar',
    authorAvatar: 'https://via.placeholder.com/60x60/1e40af/ffffff?text=RK',
    date: '2024-01-15',
    readTime: '6 min read',
    category: 'Monsoon',
    tags: ['Monsoon', 'Kerala', 'Rainfall', 'Agriculture'],
    image: 'https://via.placeholder.com/800x400/1e40af/ffffff?text=Monsoon+Arrival',
    featured: true,
    views: 2100,
    likes: 165,
    alertLevel: 'green',
    regions: ['Kerala', 'Karnataka', 'Tamil Nadu', 'Maharashtra'],
    weatherData: {
      location: 'Kerala',
      currentTemp: 28,
      minTemp: 24,
      maxTemp: 32,
      humidity: 85,
      windSpeed: 12,
      visibility: 8,
      condition: 'rainy',
      precipitation: 45,
      uvIndex: 6,
      pressure: 1008
    },
    forecast: [
      { date: '2024-01-16', day: 'Today', condition: 'rainy', minTemp: 24, maxTemp: 32, precipitation: 45, humidity: 85, windSpeed: 12 },
      { date: '2024-01-17', day: 'Tomorrow', condition: 'cloudy', minTemp: 25, maxTemp: 33, precipitation: 25, humidity: 80, windSpeed: 10 },
      { date: '2024-01-18', day: 'Wednesday', condition: 'rainy', minTemp: 24, maxTemp: 31, precipitation: 60, humidity: 90, windSpeed: 15 },
      { date: '2024-01-19', day: 'Thursday', condition: 'rainy', minTemp: 23, maxTemp: 30, precipitation: 70, humidity: 92, windSpeed: 18 },
      { date: '2024-01-20', day: 'Friday', condition: 'cloudy', minTemp: 25, maxTemp: 32, precipitation: 30, humidity: 82, windSpeed: 8 }
    ]
  },
  {
    id: '2',
    title: 'Heat Wave Conditions Expected in Northern Plains',
    excerpt: 'Temperatures likely to soar above 45°C in several parts of north India over the next week.',
    content: 'The India Meteorological Department has issued a heat wave warning for northern plains, including parts of Punjab, Haryana, Uttar Pradesh, and Rajasthan. Daytime temperatures are expected to exceed 45°C in many areas, with some locations potentially reaching 47-48°C. The heat wave conditions are attributed to dry northwesterly winds and clear skies. Farmers are advised to take precautions for their crops and livestock. The extreme heat may impact wheat and mustard crops in the reproductive phase.',
    author: 'Dr. Priya Sharma',
    authorAvatar: 'https://via.placeholder.com/60x60/dc2626/ffffff?text=PS',
    date: '2024-01-14',
    readTime: '5 min read',
    category: 'Heat Wave',
    tags: ['Heat Wave', 'Temperature', 'Northern India', 'Alert'],
    image: 'https://via.placeholder.com/800x400/dc2626/ffffff?text=Heat+Wave+Warning',
    featured: false,
    views: 1850,
    likes: 142,
    alertLevel: 'orange',
    regions: ['Punjab', 'Haryana', 'Uttar Pradesh', 'Rajasthan', 'Delhi'],
    weatherData: {
      location: 'Delhi',
      currentTemp: 44,
      minTemp: 32,
      maxTemp: 46,
      humidity: 25,
      windSpeed: 8,
      visibility: 6,
      condition: 'sunny',
      precipitation: 0,
      uvIndex: 10,
      pressure: 1002
    },
    forecast: [
      { date: '2024-01-15', day: 'Today', condition: 'sunny', minTemp: 32, maxTemp: 46, precipitation: 0, humidity: 25, windSpeed: 8 },
      { date: '2024-01-16', day: 'Tomorrow', condition: 'sunny', minTemp: 33, maxTemp: 47, precipitation: 0, humidity: 22, windSpeed: 6 },
      { date: '2024-01-17', day: 'Wednesday', condition: 'sunny', minTemp: 34, maxTemp: 45, precipitation: 0, humidity: 28, windSpeed: 10 },
      { date: '2024-01-18', day: 'Thursday', condition: 'cloudy', minTemp: 30, maxTemp: 42, precipitation: 5, humidity: 35, windSpeed: 12 },
      { date: '2024-01-19', day: 'Friday', condition: 'rainy', minTemp: 28, maxTemp: 38, precipitation: 25, humidity: 65, windSpeed: 15 }
    ]
  },
  {
    id: '3',
    title: 'Cyclone Alert: Low Pressure System Forms in Bay of Bengal',
    excerpt: 'A low pressure area has developed over the Bay of Bengal, likely to intensify into a cyclonic storm.',
    content: 'A significant low pressure system has formed over the central Bay of Bengal, with meteorologists predicting it could intensify into a cyclonic storm within the next 48 hours. The system is currently located about 500 km southeast of Visakhapatnam and is moving northwestwards. Coastal districts of Andhra Pradesh and Odisha are on high alert. Fishermen have been advised not to venture into the sea. The potential cyclone could bring heavy to very heavy rainfall to coastal areas and may cause damage to standing crops.',
    author: 'Dr. Suresh Reddy',
    authorAvatar: 'https://via.placeholder.com/60x60/ea580c/ffffff?text=SR',
    date: '2024-01-13',
    readTime: '4 min read',
    category: 'Cyclone',
    tags: ['Cyclone', 'Bay of Bengal', 'Alert', 'Coastal'],
    image: 'https://via.placeholder.com/800x400/ea580c/ffffff?text=Cyclone+Alert',
    featured: false,
    views: 1680,
    likes: 128,
    alertLevel: 'red',
    regions: ['Andhra Pradesh', 'Odisha', 'West Bengal', 'Tamil Nadu'],
    weatherData: {
      location: 'Visakhapatnam',
      currentTemp: 30,
      minTemp: 26,
      maxTemp: 33,
      humidity: 90,
      windSpeed: 45,
      visibility: 3,
      condition: 'stormy',
      precipitation: 85,
      uvIndex: 3,
      pressure: 995
    },
    forecast: [
      { date: '2024-01-14', day: 'Today', condition: 'stormy', minTemp: 26, maxTemp: 33, precipitation: 85, humidity: 90, windSpeed: 45 },
      { date: '2024-01-15', day: 'Tomorrow', condition: 'rainy', minTemp: 25, maxTemp: 31, precipitation: 70, humidity: 88, windSpeed: 35 },
      { date: '2024-01-16', day: 'Wednesday', condition: 'rainy', minTemp: 26, maxTemp: 32, precipitation: 60, humidity: 85, windSpeed: 25 },
      { date: '2024-01-17', day: 'Thursday', condition: 'cloudy', minTemp: 27, maxTemp: 33, precipitation: 30, humidity: 75, windSpeed: 15 },
      { date: '2024-01-18', day: 'Friday', condition: 'sunny', minTemp: 28, maxTemp: 34, precipitation: 10, humidity: 65, windSpeed: 8 }
    ]
  },
  {
    id: '4',
    title: 'Winter Crop Protection Advisory Issued for Northern States',
    excerpt: 'Farmers advised to take protective measures as cold wave conditions may affect standing rabi crops.',
    content: 'The agricultural meteorology division has issued an advisory for farmers in northern states to protect their standing rabi crops from potential cold wave conditions. Temperatures are expected to drop by 3-5°C below normal in the coming week. Wheat, mustard, and gram crops are particularly vulnerable to frost damage. Farmers are advised to irrigate their fields, apply light mulch, and use smoke screens during night hours to protect crops from frost. Horticultural crops may also require special protection measures.',
    author: 'Dr. Anita Verma',
    authorAvatar: 'https://via.placeholder.com/60x60/6b7280/ffffff?text=AV',
    date: '2024-01-12',
    readTime: '5 min read',
    category: 'Winter Weather',
    tags: ['Winter', 'Cold Wave', 'Crop Protection', 'Advisory'],
    image: 'https://via.placeholder.com/800x400/6b7280/ffffff?text=Winter+Crops+Protection',
    featured: false,
    views: 1450,
    likes: 115,
    alertLevel: 'yellow',
    regions: ['Punjab', 'Haryana', 'Uttar Pradesh', 'Rajasthan', 'Madhya Pradesh'],
    weatherData: {
      location: 'Chandigarh',
      currentTemp: 8,
      minTemp: 4,
      maxTemp: 18,
      humidity: 70,
      windSpeed: 5,
      visibility: 4,
      condition: 'cloudy',
      precipitation: 5,
      uvIndex: 2,
      pressure: 1015
    },
    forecast: [
      { date: '2024-01-13', day: 'Today', condition: 'cloudy', minTemp: 4, maxTemp: 18, precipitation: 5, humidity: 70, windSpeed: 5 },
      { date: '2024-01-14', day: 'Tomorrow', condition: 'sunny', minTemp: 3, maxTemp: 19, precipitation: 0, humidity: 65, windSpeed: 3 },
      { date: '2024-01-15', day: 'Wednesday', condition: 'cloudy', minTemp: 2, maxTemp: 17, precipitation: 10, humidity: 75, windSpeed: 8 },
      { date: '2024-01-16', day: 'Thursday', condition: 'snowy', minTemp: -1, maxTemp: 12, precipitation: 25, humidity: 85, windSpeed: 12 },
      { date: '2024-01-17', day: 'Friday', condition: 'cloudy', minTemp: 1, maxTemp: 16, precipitation: 5, humidity: 72, windSpeed: 6 }
    ]
  },
  {
    id: '5',
    title: 'Pre-Monsoon Rainfall Deficit in Western India',
    excerpt: 'Maharashtra and Gujarat report 25% below normal pre-monsoon rainfall, raising concerns for kharif sowing.',
    content: 'Western India, particularly Maharashtra and Gujarat, has experienced a significant deficit in pre-monsoon rainfall this year. The region has received 25% below normal rainfall during the March-May period, raising concerns about soil moisture levels and kharif crop sowing. The deficit is most pronounced in Marathwada and Saurashtra regions. Farmers are advised to delay sowing until proper monsoon rainfall and consider drought-resistant crop varieties. Water conservation measures are being recommended for areas facing acute water shortage.',
    author: 'Dr. Ramesh Patil',
    authorAvatar: 'https://via.placeholder.com/60x60/16a34a/ffffff?text=RP',
    date: '2024-01-11',
    readTime: '4 min read',
    category: 'Rainfall',
    tags: ['Pre-Monsoon', 'Rainfall Deficit', 'Western India', 'Water Shortage'],
    image: 'https://via.placeholder.com/800x400/16a34a/ffffff?text=Rainfall+Deficit',
    featured: false,
    views: 1320,
    likes: 98,
    alertLevel: 'yellow',
    regions: ['Maharashtra', 'Gujarat', 'Rajasthan', 'Madhya Pradesh'],
    weatherData: {
      location: 'Pune',
      currentTemp: 35,
      minTemp: 22,
      maxTemp: 38,
      humidity: 45,
      windSpeed: 8,
      visibility: 7,
      condition: 'sunny',
      precipitation: 0,
      uvIndex: 9,
      pressure: 1005
    },
    forecast: [
      { date: '2024-01-12', day: 'Today', condition: 'sunny', minTemp: 22, maxTemp: 38, precipitation: 0, humidity: 45, windSpeed: 8 },
      { date: '2024-01-13', day: 'Tomorrow', condition: 'sunny', minTemp: 23, maxTemp: 39, precipitation: 0, humidity: 42, windSpeed: 6 },
      { date: '2024-01-14', day: 'Wednesday', condition: 'cloudy', minTemp: 24, maxTemp: 37, precipitation: 5, humidity: 50, windSpeed: 10 },
      { date: '2024-01-15', day: 'Thursday', condition: 'rainy', minTemp: 22, maxTemp: 34, precipitation: 35, humidity: 75, windSpeed: 15 },
      { date: '2024-01-16', day: 'Friday', condition: 'cloudy', minTemp: 23, maxTemp: 36, precipitation: 10, humidity: 55, windSpeed: 8 }
    ]
  },
  {
    id: '6',
    title: 'Humidity Levels Rise in Eastern India, Disease Alert for Crops',
    excerpt: 'High humidity conditions in eastern states may lead to increased disease pressure on standing crops.',
    content: 'Eastern Indian states including West Bengal, Bihar, and Odisha are experiencing unusually high humidity levels, with relative humidity exceeding 85% in many areas. These conditions are conducive to the development of various fungal and bacterial diseases in standing crops. Paddy, vegetables, and fruit crops are particularly vulnerable. The agricultural department has issued advisories for farmers to increase field surveillance, ensure proper drainage, and apply preventive fungicides where necessary. Timely harvesting of mature crops is also recommended.',
    author: 'Dr. Sujata Roy',
    authorAvatar: 'https://via.placeholder.com/60x60/9333ea/ffffff?text=SR',
    date: '2024-01-10',
    readTime: '5 min read',
    category: 'Humidity',
    tags: ['Humidity', 'Disease Alert', 'Eastern India', 'Crop Protection'],
    image: 'https://via.placeholder.com/800x400/9333ea/ffffff?text=Humidity+Disease+Alert',
    featured: false,
    views: 1180,
    likes: 87,
    alertLevel: 'yellow',
    regions: ['West Bengal', 'Bihar', 'Odisha', 'Jharkhand'],
    weatherData: {
      location: 'Kolkata',
      currentTemp: 32,
      minTemp: 26,
      maxTemp: 35,
      humidity: 88,
      windSpeed: 6,
      visibility: 5,
      condition: 'cloudy',
      precipitation: 15,
      uvIndex: 5,
      pressure: 1006
    },
    forecast: [
      { date: '2024-01-11', day: 'Today', condition: 'cloudy', minTemp: 26, maxTemp: 35, precipitation: 15, humidity: 88, windSpeed: 6 },
      { date: '2024-01-12', day: 'Tomorrow', condition: 'rainy', minTemp: 25, maxTemp: 33, precipitation: 45, humidity: 92, windSpeed: 8 },
      { date: '2024-01-13', day: 'Wednesday', condition: 'rainy', minTemp: 24, maxTemp: 32, precipitation: 55, humidity: 90, windSpeed: 10 },
      { date: '2024-01-14', day: 'Thursday', condition: 'cloudy', minTemp: 26, maxTemp: 34, precipitation: 20, humidity: 85, windSpeed: 5 },
      { date: '2024-01-15', day: 'Friday', condition: 'sunny', minTemp: 27, maxTemp: 36, precipitation: 5, humidity: 75, windSpeed: 4 }
    ]
  }
];

const categories = ['All', 'Monsoon', 'Heat Wave', 'Cyclone', 'Winter Weather', 'Rainfall', 'Humidity'];
const alertLevels = ['All', 'Green', 'Yellow', 'Orange', 'Red'];

export default function WeatherForecastPage() {
  const [articles, setArticles] = useState<Article[]>(weatherArticles);
  const [filteredArticles, setFilteredArticles] = useState<Article[]>(weatherArticles);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedAlertLevel, setSelectedAlertLevel] = useState('All');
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
          article.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
          article.regions.some(region => region.toLowerCase().includes(searchTerm.toLowerCase()))
        );
      }

      if (selectedCategory !== 'All') {
        filtered = filtered.filter(article => article.category === selectedCategory);
      }

      if (selectedAlertLevel !== 'All') {
        filtered = filtered.filter(article => article.alertLevel === selectedAlertLevel.toLowerCase());
      }

      setFilteredArticles(filtered);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm, selectedCategory, selectedAlertLevel, articles]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case 'sunny':
        return <Sun className="w-6 h-6 text-yellow-500" />;
      case 'cloudy':
        return <Cloud className="w-6 h-6 text-gray-500" />;
      case 'rainy':
        return <CloudRain className="w-6 h-6 text-blue-500" />;
      case 'snowy':
        return <CloudSnow className="w-6 h-6 text-blue-300" />;
      case 'stormy':
        return <Wind className="w-6 h-6 text-purple-600" />;
      default:
        return <Cloud className="w-6 h-6 text-gray-500" />;
    }
  };

  const getAlertColor = (level: string) => {
    switch (level) {
      case 'green':
        return 'bg-green-100 text-green-700';
      case 'yellow':
        return 'bg-yellow-100 text-yellow-700';
      case 'orange':
        return 'bg-orange-100 text-orange-700';
      case 'red':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getAlertIcon = (level: string) => {
    switch (level) {
      case 'red':
      case 'orange':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const featuredArticle = filteredArticles.find(article => article.featured);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-sky-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-cyan-400/20 to-blue-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative container mx-auto px-4 py-12">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-sky-600 rounded-full blur-lg opacity-20 animate-pulse"></div>
              <div className="relative p-4 bg-white/80 backdrop-blur-sm rounded-full border border-white/20 shadow-xl">
                <Cloud className="w-12 h-12 text-blue-600" />
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-900 via-sky-900 to-cyan-900 bg-clip-text text-transparent mb-6">
            Weather Forecast
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Accurate weather forecasts, agricultural advisories, and climate insights
            <span className="block mt-2 text-lg">for farming and agricultural planning.</span>
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="max-w-5xl mx-auto mb-12">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-sky-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
            
            <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-white/30">
              <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search weather forecasts..."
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
                  <p className="text-sm font-medium text-gray-700 mb-2">Alert Level</p>
                  <div className="flex flex-wrap gap-2">
                    {alertLevels.map((level) => (
                      <button
                        key={level}
                        onClick={() => setSelectedAlertLevel(level)}
                        className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 ${
                          selectedAlertLevel === level
                            ? 'bg-sky-600 text-white shadow-lg transform scale-105'
                            : 'bg-white/50 text-gray-700 hover:bg-sky-100 hover:text-sky-700'
                        }`}
                      >
                        {level}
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
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/30 to-sky-600/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
              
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
                      {featuredArticle.alertLevel && (
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getAlertColor(featuredArticle.alertLevel)} flex items-center gap-1`}>
                          {getAlertIcon(featuredArticle.alertLevel)}
                          {featuredArticle.alertLevel.toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="p-8 md:p-12">
                    <div className="flex items-center gap-2 mb-4">
                      <Cloud className="w-4 h-4 text-blue-600" />
                      <span className="text-blue-600 font-medium">{featuredArticle.category}</span>
                    </div>
                    
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                      {featuredArticle.title}
                    </h2>
                    
                    <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                      {featuredArticle.excerpt}
                    </p>
                    
                    {/* Weather Data for Featured Article */}
                    {featuredArticle.weatherData && (
                      <div className="mb-6">
                        <h4 className="font-semibold text-gray-900 mb-3">Current Conditions</h4>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-2">
                              <Thermometer className="w-4 h-4 text-red-500" />
                              <div>
                                <p className="text-sm text-gray-600">Temperature</p>
                                <p className="font-semibold">{featuredArticle.weatherData.currentTemp}°C</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Droplets className="w-4 h-4 text-blue-500" />
                              <div>
                                <p className="text-sm text-gray-600">Humidity</p>
                                <p className="font-semibold">{featuredArticle.weatherData.humidity}%</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Wind className="w-4 h-4 text-gray-500" />
                              <div>
                                <p className="text-sm text-gray-600">Wind Speed</p>
                                <p className="font-semibold">{featuredArticle.weatherData.windSpeed} km/h</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {getWeatherIcon(featuredArticle.weatherData.condition)}
                              <div>
                                <p className="text-sm text-gray-600">Condition</p>
                                <p className="font-semibold capitalize">{featuredArticle.weatherData.condition}</p>
                              </div>
                            </div>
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
                          <MapPin className="w-4 h-4" />
                          <span>{featuredArticle.regions.length} regions</span>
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
                    {article.alertLevel && (
                      <span className={`px-2 py-1 rounded-lg text-xs font-medium ${getAlertColor(article.alertLevel)} flex items-center gap-1`}>
                        {getAlertIcon(article.alertLevel)}
                        {article.alertLevel.toUpperCase()}
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3 text-sm text-gray-500">
                    <Cloud className="w-4 h-4" />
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
                  
                  {/* Mini Weather Data */}
                  {article.weatherData && (
                    <div className="mb-4">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {getWeatherIcon(article.weatherData.condition)}
                            <div>
                              <p className="text-sm font-semibold">{article.weatherData.currentTemp}°C</p>
                              <p className="text-xs text-gray-600 capitalize">{article.weatherData.condition}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-gray-600">Humidity</p>
                            <p className="text-sm font-semibold">{article.weatherData.humidity}%</p>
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
                        <MapPin className="w-4 h-4" />
                        <span>{article.regions.length}</span>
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
            <p className="mt-4 text-gray-600">Loading weather forecasts...</p>
          </div>
        )}

        {/* No Results State */}
        {!isLoading && filteredArticles.length === 0 && (
          <div className="text-center py-16">
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-sky-400/20 rounded-full blur-xl"></div>
              <Cloud className="relative w-16 h-16 text-blue-600 mx-auto" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No forecasts found</h3>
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
                {selectedArticle.alertLevel && (
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getAlertColor(selectedArticle.alertLevel)} flex items-center gap-1`}>
                    {getAlertIcon(selectedArticle.alertLevel)}
                    {selectedArticle.alertLevel.toUpperCase()}
                  </span>
                )}
              </div>
            </div>
            
            <div className="p-8 md:p-12">
              <div className="flex items-center gap-2 mb-4">
                <Cloud className="w-4 h-4 text-blue-600" />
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
              
              {/* Full Weather Data */}
              {selectedArticle.weatherData && (
                <div className="mt-8">
                  <h4 className="font-semibold text-gray-900 mb-4">Current Weather Conditions</h4>
                  <div className="bg-gray-50 rounded-lg p-6">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                      <div className="flex items-center gap-3">
                        <Thermometer className="w-6 h-6 text-red-500" />
                        <div>
                          <p className="text-sm text-gray-600">Temperature</p>
                          <p className="font-semibold text-lg">{selectedArticle.weatherData.currentTemp}°C</p>
                          <p className="text-xs text-gray-500">{selectedArticle.weatherData.minTemp}°C - {selectedArticle.weatherData.maxTemp}°C</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Droplets className="w-6 h-6 text-blue-500" />
                        <div>
                          <p className="text-sm text-gray-600">Humidity</p>
                          <p className="font-semibold text-lg">{selectedArticle.weatherData.humidity}%</p>
                          <p className="text-xs text-gray-500">Precipitation: {selectedArticle.weatherData.precipitation}%</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Wind className="w-6 h-6 text-gray-500" />
                        <div>
                          <p className="text-sm text-gray-600">Wind Speed</p>
                          <p className="font-semibold text-lg">{selectedArticle.weatherData.windSpeed} km/h</p>
                          <p className="text-xs text-gray-500">Visibility: {selectedArticle.weatherData.visibility} km</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {getWeatherIcon(selectedArticle.weatherData.condition)}
                        <div>
                          <p className="text-sm text-gray-600">Condition</p>
                          <p className="font-semibold text-lg capitalize">{selectedArticle.weatherData.condition}</p>
                          <p className="text-xs text-gray-500">UV Index: {selectedArticle.weatherData.uvIndex}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {/* 5-Day Forecast */}
              {selectedArticle.forecast && selectedArticle.forecast.length > 0 && (
                <div className="mt-8">
                  <h4 className="font-semibold text-gray-900 mb-4">5-Day Forecast</h4>
                  <div className="bg-gray-50 rounded-lg overflow-hidden">
                    <div className="grid grid-cols-5 gap-0">
                      {selectedArticle.forecast.map((day, index) => (
                        <div key={index} className="p-4 text-center border-r border-gray-200 last:border-r-0">
                          <p className="text-sm font-medium text-gray-600 mb-2">{day.day}</p>
                          <div className="flex justify-center mb-2">
                            {getWeatherIcon(day.condition)}
                          </div>
                          <p className="text-sm font-semibold text-gray-900">{day.maxTemp}°</p>
                          <p className="text-xs text-gray-500">{day.minTemp}°</p>
                          <p className="text-xs text-gray-500 mt-1">{day.precipitation}%</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              
              {/* Affected Regions */}
              {selectedArticle.regions && selectedArticle.regions.length > 0 && (
                <div className="mt-8">
                  <h4 className="font-semibold text-gray-900 mb-4">Affected Regions</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedArticle.regions.map((region) => (
                      <span
                        key={region}
                        className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center gap-1"
                      >
                        <MapPin className="w-3 h-3" />
                        {region}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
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