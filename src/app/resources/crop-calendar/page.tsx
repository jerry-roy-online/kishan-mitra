'use client';

import { useState } from 'react';
import { Calendar, Search, Filter, MapPin, Thermometer, Droplets, Sun, Clock, ChevronRight, Leaf, Info } from 'lucide-react';

interface Crop {
  id: string;
  name: string;
  category: string;
  plantingSeason: string;
  harvestSeason: string;
  duration: string;
  temperature: string;
  rainfall: string;
  soilType: string;
  region: string;
  description: string;
  plantingTips: string[];
  maintenance: string[];
  companionPlants: string[];
  pests: string[];
  diseases: string[];
  yield: string;
  marketPrice: string;
}

const cropsData: Crop[] = [
  {
    id: '1',
    name: 'Rice',
    category: 'Cereal',
    plantingSeason: 'June - July',
    harvestSeason: 'November - December',
    duration: '120-150 days',
    temperature: '20-35°C',
    rainfall: '100-200 cm',
    soilType: 'Clayey, Loamy',
    region: 'All regions',
    description: 'Rice is the staple food crop of India, requiring abundant water and warm climate for optimal growth.',
    plantingTips: ['Soak seeds for 24 hours before planting', 'Maintain 5-10 cm water depth', 'Use quality seedlings', 'Apply organic manure'],
    maintenance: ['Regular watering', 'Weed control', 'Fertilizer application', 'Pest monitoring'],
    companionPlants: ['Legumes', 'Vegetables'],
    pests: ['Rice stem borer', 'Brown plant hopper', 'Rice gall midge'],
    diseases: ['Blast', 'Bacterial blight', 'Sheath blight'],
    yield: '4-6 tons/hectare',
    marketPrice: '₹18-25/kg'
  },
  {
    id: '2',
    name: 'Wheat',
    category: 'Cereal',
    plantingSeason: 'October - November',
    harvestSeason: 'March - April',
    duration: '110-130 days',
    temperature: '12-25°C',
    rainfall: '30-100 cm',
    soilType: 'Loamy, Clayey',
    region: 'Northern India',
    description: 'Wheat is a major rabi crop requiring cool climate and moderate rainfall for proper development.',
    plantingTips: ['Use certified seeds', 'Proper seed treatment', 'Optimal sowing depth', 'Adequate spacing'],
    maintenance: ['Irrigation management', 'Weed control', 'Nutrient management', 'Disease monitoring'],
    companionPlants: ['Mustard', 'Gram'],
    pests: ['Aphids', 'Termites', 'Army worms'],
    diseases: ['Rust', 'Powdery mildew', 'Loose smut'],
    yield: '3-5 tons/hectare',
    marketPrice: '₹20-28/kg'
  },
  {
    id: '3',
    name: 'Cotton',
    category: 'Fiber',
    plantingSeason: 'April - May',
    harvestSeason: 'October - December',
    duration: '180-200 days',
    temperature: '21-30°C',
    rainfall: '50-100 cm',
    soilType: 'Black cotton soil',
    region: 'Central & Western India',
    description: 'Cotton is an important cash crop requiring long growing season and warm climate conditions.',
    plantingTips: ['Use Bt cotton seeds', 'Proper seed treatment', 'Adequate spacing', 'Deep plowing'],
    maintenance: ['Regular irrigation', 'Nutrient management', 'Pest control', 'Pruning'],
    companionPlants: ['Soybean', 'Groundnut'],
    pests: ['Bollworm', 'Aphids', 'Whitefly'],
    diseases: ['Wilt', 'Blight', 'Root rot'],
    yield: '1.5-2.5 tons/hectare',
    marketPrice: '₹6,000-8,000/quintal'
  },
  {
    id: '4',
    name: 'Sugarcane',
    category: 'Cash Crop',
    plantingSeason: 'February - March',
    harvestSeason: 'December - March',
    duration: '300-360 days',
    temperature: '20-30°C',
    rainfall: '75-150 cm',
    soilType: 'Loamy, Clayey',
    region: 'All regions',
    description: 'Sugarcane is a long-duration crop requiring abundant water and tropical climate conditions.',
    plantingTips: ['Use healthy setts', 'Proper sett treatment', 'Optimal planting depth', 'Adequate spacing'],
    maintenance: ['Regular irrigation', 'Fertilizer application', 'Weed control', 'Earthing up'],
    companionPlants: ['Legumes', 'Vegetables'],
    pests: ['Stem borer', 'Root borer', 'White grub'],
    diseases: ['Red rot', 'Wilt', 'Smut'],
    yield: '60-80 tons/hectare',
    marketPrice: '₹3,000-4,000/ton'
  },
  {
    id: '5',
    name: 'Tomato',
    category: 'Vegetable',
    plantingSeason: 'June - July, October - November',
    harvestSeason: 'September - October, January - February',
    duration: '90-120 days',
    temperature: '18-27°C',
    rainfall: '60-150 cm',
    soilType: 'Loamy, Sandy loam',
    region: 'All regions',
    description: 'Tomato is a popular vegetable crop requiring moderate climate and well-drained soil.',
    plantingTips: ['Use quality seeds', 'Proper nursery management', 'Transplant at right stage', 'Adequate spacing'],
    maintenance: ['Regular watering', 'Staking', 'Pruning', 'Nutrient management'],
    companionPlants: ['Basil', 'Marigold', 'Carrot'],
    pests: ['Fruit borer', 'Whitefly', 'Aphids'],
    diseases: ['Bacterial wilt', 'Early blight', 'Late blight'],
    yield: '25-40 tons/hectare',
    marketPrice: '₹15-40/kg'
  },
  {
    id: '6',
    name: 'Onion',
    category: 'Vegetable',
    plantingSeason: 'May - June, October - November',
    harvestSeason: 'December - January, April - May',
    duration: '120-150 days',
    temperature: '13-24°C',
    rainfall: '75-100 cm',
    soilType: 'Loamy, Sandy loam',
    region: 'All regions',
    description: 'Onion is a bulbous vegetable requiring cool climate and well-drained fertile soil.',
    plantingTips: ['Use quality seeds/sets', 'Proper seed treatment', 'Optimal sowing depth', 'Adequate spacing'],
    maintenance: ['Regular irrigation', 'Weed control', 'Fertilizer application', 'Bulb formation care'],
    companionPlants: ['Carrot', 'Beetroot', 'Lettuce'],
    pests: ['Thrips', 'Onion fly', 'Cutworm'],
    diseases: ['Purple blotch', 'Downy mildew', 'White rot'],
    yield: '20-30 tons/hectare',
    marketPrice: '₹20-60/kg'
  },
  {
    id: '7',
    name: 'Groundnut',
    category: 'Oilseed',
    plantingSeason: 'June - July',
    harvestSeason: 'October - November',
    duration: '90-120 days',
    temperature: '20-30°C',
    rainfall: '50-75 cm',
    soilType: 'Sandy loam, Well-drained',
    region: 'Western & Southern India',
    description: 'Groundnut is an important oilseed crop requiring warm climate and well-drained sandy soils.',
    plantingTips: ['Use quality seeds', 'Proper seed treatment', 'Optimal sowing depth', 'Adequate spacing'],
    maintenance: ['Weed control', 'Pegging care', 'Nutrient management', 'Harvest timing'],
    companionPlants: ['Maize', 'Cotton', 'Sugarcane'],
    pests: ['Aphids', 'Thrips', 'White grub'],
    diseases: ['Tikka disease', 'Rust', 'Root rot'],
    yield: '1.5-2.5 tons/hectare',
    marketPrice: '₹5,000-7,000/quintal'
  },
  {
    id: '8',
    name: 'Mustard',
    category: 'Oilseed',
    plantingSeason: 'September - October',
    harvestSeason: 'February - March',
    duration: '90-110 days',
    temperature: '15-25°C',
    rainfall: '35-75 cm',
    soilType: 'Loamy, Clayey',
    region: 'Northern & Central India',
    description: 'Mustard is a major rabi oilseed crop requiring cool climate and moderate rainfall.',
    plantingTips: ['Use quality seeds', 'Proper seed treatment', 'Optimal sowing time', 'Adequate spacing'],
    maintenance: ['Weed control', 'Irrigation management', 'Nutrient application', 'Harvest timing'],
    companionPlants: ['Wheat', 'Gram', 'Barley'],
    pests: ['Aphids', 'Mustard sawfly', 'Painted bug'],
    diseases: ['White rust', 'Downy mildew', 'Alternaria blight'],
    yield: '1.2-2.0 tons/hectare',
    marketPrice: '₹6,000-8,000/quintal'
  }
];

const categories = ['All', 'Cereal', 'Vegetable', 'Fruit', 'Oilseed', 'Pulse', 'Fiber', 'Cash Crop'];
const seasons = ['All', 'Kharif', 'Rabi', 'Summer', 'Year-round'];

export default function CropCalendarPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSeason, setSelectedSeason] = useState('All');
  const [selectedCrop, setSelectedCrop] = useState<Crop | null>(null);
  const [filteredCrops, setFilteredCrops] = useState(cropsData);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    filterCrops(term, selectedCategory, selectedSeason);
  };

  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category);
    filterCrops(searchTerm, category, selectedSeason);
  };

  const handleSeasonFilter = (season: string) => {
    setSelectedSeason(season);
    filterCrops(searchTerm, selectedCategory, season);
  };

  const filterCrops = (term: string, category: string, season: string) => {
    let filtered = cropsData;

    if (term) {
      filtered = filtered.filter(crop =>
        crop.name.toLowerCase().includes(term.toLowerCase()) ||
        crop.description.toLowerCase().includes(term.toLowerCase()) ||
        crop.region.toLowerCase().includes(term.toLowerCase())
      );
    }

    if (category !== 'All') {
      filtered = filtered.filter(crop => crop.category === category);
    }

    if (season !== 'All') {
      filtered = filtered.filter(crop => {
        if (season === 'Kharif') return crop.plantingSeason.includes('June') || crop.plantingSeason.includes('July');
        if (season === 'Rabi') return crop.plantingSeason.includes('October') || crop.plantingSeason.includes('November');
        if (season === 'Summer') return crop.plantingSeason.includes('February') || crop.plantingSeason.includes('March') || crop.plantingSeason.includes('April') || crop.plantingSeason.includes('May');
        return true;
      });
    }

    setFilteredCrops(filtered);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Cereal': return 'bg-yellow-100 text-yellow-700';
      case 'Vegetable': return 'bg-green-100 text-green-700';
      case 'Fruit': return 'bg-red-100 text-red-700';
      case 'Oilseed': return 'bg-orange-100 text-orange-700';
      case 'Pulse': return 'bg-blue-100 text-blue-700';
      case 'Fiber': return 'bg-purple-100 text-purple-700';
      case 'Cash Crop': return 'bg-pink-100 text-pink-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (selectedCrop) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <div className="container mx-auto px-4 py-12">
          <button
            onClick={() => setSelectedCrop(null)}
            className="mb-8 flex items-center gap-2 text-green-600 hover:text-green-700 transition-colors"
          >
            <ChevronRight className="w-5 h-5 rotate-180" />
            Back to Crop Calendar
          </button>

          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-8 text-white">
              <div className="flex items-center gap-3 mb-4">
                <Leaf className="w-8 h-8" />
                <span className={`px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm`}>
                  {selectedCrop.category}
                </span>
              </div>
              
              <h1 className="text-4xl font-bold mb-4">{selectedCrop.name}</h1>
              <p className="text-xl text-white/90">{selectedCrop.description}</p>
            </div>

            <div className="p-8">
              {/* Growing Conditions */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Thermometer className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-medium text-blue-700">Temperature</span>
                  </div>
                  <p className="text-lg font-bold text-blue-800">{selectedCrop.temperature}</p>
                </div>

                <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Droplets className="w-5 h-5 text-cyan-600" />
                    <span className="text-sm font-medium text-cyan-700">Rainfall</span>
                  </div>
                  <p className="text-lg font-bold text-cyan-800">{selectedCrop.rainfall}</p>
                </div>

                <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Sun className="w-5 h-5 text-amber-600" />
                    <span className="text-sm font-medium text-amber-700">Duration</span>
                  </div>
                  <p className="text-lg font-bold text-amber-800">{selectedCrop.duration}</p>
                </div>

                <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <MapPin className="w-5 h-5 text-emerald-600" />
                    <span className="text-sm font-medium text-emerald-700">Region</span>
                  </div>
                  <p className="text-lg font-bold text-emerald-800">{selectedCrop.region}</p>
                </div>
              </div>

              {/* Season Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Calendar className="w-6 h-6 text-green-600" />
                    <h3 className="text-xl font-bold text-green-800">Planting Season</h3>
                  </div>
                  <p className="text-lg text-green-700">{selectedCrop.plantingSeason}</p>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="w-6 h-6 text-orange-600" />
                    <h3 className="text-xl font-bold text-orange-800">Harvest Season</h3>
                  </div>
                  <p className="text-lg text-orange-700">{selectedCrop.harvestSeason}</p>
                </div>
              </div>

              {/* Detailed Information */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <Info className="w-6 h-6 text-blue-600" />
                    Planting Tips
                  </h3>
                  <ul className="space-y-2">
                    {selectedCrop.plantingTips.map((tip, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                        <span className="text-gray-700">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <Leaf className="w-6 h-6 text-green-600" />
                    Maintenance
                  </h3>
                  <ul className="space-y-2">
                    {selectedCrop.maintenance.map((task, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></span>
                        <span className="text-gray-700">{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">Pests</h3>
                    <div className="space-y-2">
                      {selectedCrop.pests.map((pest, index) => (
                        <div key={index} className="px-3 py-2 bg-red-50 text-red-700 rounded-lg text-sm">
                          {pest}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">Diseases</h3>
                    <div className="space-y-2">
                      {selectedCrop.diseases.map((disease, index) => (
                        <div key={index} className="px-3 py-2 bg-orange-50 text-orange-700 rounded-lg text-sm">
                          {disease}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4">
                    <h4 className="font-bold text-blue-800 mb-2">Expected Yield</h4>
                    <p className="text-blue-700">{selectedCrop.yield}</p>
                  </div>

                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4">
                    <h4 className="font-bold text-green-800 mb-2">Market Price</h4>
                    <p className="text-green-700">{selectedCrop.marketPrice}</p>
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-4">
                    <h4 className="font-bold text-purple-800 mb-2">Soil Type</h4>
                    <p className="text-purple-700">{selectedCrop.soilType}</p>
                  </div>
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
                <Calendar className="w-12 h-12 text-green-600" />
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-green-900 via-emerald-900 to-teal-900 bg-clip-text text-transparent mb-6">
            Crop Calendar
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive planting and harvesting calendar for Indian crops
            <span className="block mt-2 text-lg">Plan your agricultural activities with precision and timing.</span>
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
                placeholder="Search crops by name, region, or characteristics..."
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
            {seasons.map((season) => (
              <button
                key={season}
                onClick={() => handleSeasonFilter(season)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedSeason === season
                    ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-lg'
                    : 'bg-white/40 backdrop-blur-sm text-gray-600 hover:bg-white/60 border border-white/10'
                }`}
              >
                {season}
              </button>
            ))}
          </div>
        </div>

        {/* Crops Grid */}
        <div className="max-w-6xl mx-auto">
          {filteredCrops.length === 0 ? (
            <div className="text-center py-16">
              <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No crops found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCrops.map((crop) => (
                <div
                  key={crop.id}
                  className="group bg-white/60 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden cursor-pointer"
                  onClick={() => setSelectedCrop(crop)}
                >
                  <div className="p-6">
                    {/* Category Badge */}
                    <div className="flex justify-between items-start mb-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(crop.category)}`}>
                        {crop.category}
                      </span>
                      <span className="text-xs text-gray-500">{crop.region}</span>
                    </div>

                    {/* Crop Icon */}
                    <div className="flex justify-center mb-4">
                      <div className="p-3 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl">
                        <Leaf className="w-8 h-8 text-green-600" />
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-gray-800 mb-3 text-center group-hover:text-green-600 transition-colors">
                      {crop.name}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-4 text-center leading-relaxed">
                      {crop.description}
                    </p>

                    {/* Crop Details */}
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">Planting:</span>
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                          {crop.plantingSeason}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">Harvest:</span>
                        <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">
                          {crop.harvestSeason}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">Duration:</span>
                        <span className="text-gray-700 font-medium">{crop.duration}</span>
                      </div>
                      
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">Temperature:</span>
                        <span className="text-gray-700 font-medium">{crop.temperature}</span>
                      </div>
                    </div>

                    {/* Action Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCrop(crop);
                      }}
                      className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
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

        {/* Season Calendar Overview */}
        <div className="max-w-6xl mx-auto mt-16">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full mb-4">
                <Calendar className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Seasonal Calendar Overview</h3>
              <p className="text-gray-600">Understanding Indian agricultural seasons</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6">
                <h4 className="text-xl font-bold text-blue-800 mb-3">Kharif Season</h4>
                <p className="text-blue-700 mb-3">June - October</p>
                <p className="text-blue-600 text-sm">Monsoon crops like rice, cotton, sugarcane, and soybean are grown during this season.</p>
              </div>
              
              <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6">
                <h4 className="text-xl font-bold text-orange-800 mb-3">Rabi Season</h4>
                <p className="text-orange-700 mb-3">October - March</p>
                <p className="text-orange-600 text-sm">Winter crops like wheat, mustard, gram, and barley are cultivated in this season.</p>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6">
                <h4 className="text-xl font-bold text-green-800 mb-3">Summer Season</h4>
                <p className="text-green-700 mb-3">April - June</p>
                <p className="text-green-600 text-sm">Short-duration crops like vegetables, fruits, and fodder crops are grown with irrigation.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}