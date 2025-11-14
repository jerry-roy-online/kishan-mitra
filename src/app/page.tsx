"use client";

import ModernHeroSection from '@/components/ModernHeroSection'
import ModernWeatherCard from '@/components/ModernWeatherCard'
import FreeConsultationBanner from '@/components/FreeConsultationBanner'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tractor, Users, ShoppingCart, Stethoscope, Phone, Play, Newspaper, Plus, Minus, Star, Calendar, Clock, Shield } from 'lucide-react'
import { useState } from 'react'

export default function Home() {
  // State for managing quantities for each product
  const [quantities, setQuantities] = useState<{[key: number]: number}>({});

  // Function to update quantity for a specific product
  const updateQuantity = (productId: number, change: number) => {
    setQuantities(prev => {
      const currentQuantity = prev[productId] || 1;
      const newQuantity = Math.max(1, currentQuantity + change);
      return {
        ...prev,
        [productId]: newQuantity
      };
    });
  };
  const products = [
    { id: 1, title: 'Hybrid Maize Seeds', category: 'Seeds', price: '₹450', unit: 'per/kg', emoji: '🌱' },
    { id: 2, title: 'Organic Fertilizer 5kg', category: 'Fertilizers', price: '₹699', unit: 'per/5kg', emoji: '🧪' },
    { id: 3, title: 'Neem-based Pesticide', category: 'Pesticides', price: '₹299', unit: 'per/l', emoji: '🪴' },
    { id: 4, title: 'Hand Tool Set', category: 'Tools', price: '₹1,199', unit: 'per/set', emoji: '🛠️' },
    { id: 5, title: 'Mini Sprinkler Kit', category: 'Irrigation', price: '₹899', unit: 'per/kit', emoji: '💧' },
    { id: 6, title: 'Tractor Rental (per day)', category: 'Machinery', price: 'Enquiry Only', unit: 'per/day', emoji: '🚜' },
    { id: 7, title: 'Soil Testing Kit', category: 'Lab', price: '₹1,499', unit: 'per/kit', emoji: '🔬' },
    { id: 8, title: 'Drone Sprayer', category: 'Machinery', price: 'Enquiry Only', unit: 'per/day', emoji: '🛩️' },
  ];
  return (
    <div className="min-h-screen" suppressHydrationWarning={true}>
      {/* Desktop Hero Section - Hidden on mobile and tablet */}
      <div className="hidden lg:block" suppressHydrationWarning={true}>
        <ModernHeroSection />
      </div>
      
      {/* Weather Card - Visible on mobile and tablet, hidden on desktop */}
      <div className="lg:hidden bg-gradient-to-br from-green-50 to-blue-50 min-h-[25vh] flex items-center justify-center px-4 py-4" suppressHydrationWarning={true}>
        <div className="w-full max-w-[300px]">
          <ModernWeatherCard />
        </div>
      </div>

      {/* Free Consultation Banner - Visible only on tablet and mobile */}
      <div className="lg:hidden bg-gradient-to-br from-green-50 to-blue-50 px-4 pb-6" suppressHydrationWarning={true}>
        <FreeConsultationBanner />
      </div>

      {/* Products Section - All devices */}
      <div className="bg-gradient-to-br from-green-50 to-blue-50" suppressHydrationWarning={true}>
        <div className="container mx-auto px-4 py-12 md:py-16">
          {/* Header */}
          <div className="flex items-end justify-between mb-8 md:mb-10" suppressHydrationWarning>
            <div>
              <h2 className="font-bold text-[20px] sm:text-[22px] md:text-[26px] lg:text-[30px] text-gray-900">Featured Products</h2>
              <p className="hidden lg:block text-gray-600 mt-2">Explore seeds, fertilizers, pesticides, tools, machinery and more.</p>
            </div>
            <a href="#" className="text-green-700 hover:text-green-800 text-sm md:text-base font-semibold">View All Products →</a>
          </div>

          {/* Responsive Grid */}
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 lg:gap-7 max-w-6xl mx-auto">
            {products.map((p) => (
              <div key={p.id} className="group bg-white rounded-[14px] lg:rounded-[16px] shadow-[0_4px_12px_rgba(0,0,0,0.06)] lg:shadow-[0_8px_18px_rgba(0,0,0,0.08)] overflow-hidden transition-all lg:hover:scale-[1.02] lg:hover:shadow-[0_10px_24px_rgba(0,0,0,0.12)]" suppressHydrationWarning={true}>
                {/* Image area */}
                <div className="w-full" suppressHydrationWarning={true}>
                  {/* Mobile/Tablet visual */}
                  <div className="lg:hidden aspect-square bg-gray-100 flex items-center justify-center" suppressHydrationWarning={true}>
                    <span className="text-4xl" suppressHydrationWarning={true}>{p.emoji}</span>
                  </div>
                  {/* Desktop visual */}
                  <div className="hidden lg:flex h-[200px] bg-gray-100 items-center justify-center" suppressHydrationWarning={true}>
                    <span className="text-5xl" suppressHydrationWarning={true}>{p.emoji}</span>
                  </div>
                </div>

                {/* Info area */}
                <div className="p-3 md:p-4 lg:p-5">
                  <div className="text-[13px] md:text-[14px] lg:text-[16px] font-semibold text-gray-900">
                    {p.title}
                  </div>
                  <div className="text-[11px] md:text-[12px] text-gray-500 mt-1">{p.category}</div>

                  {/* Rating - desktop only */}
                  <div className="hidden lg:flex items-center gap-1 text-yellow-500 mt-2">
                    <span>★ ★ ★ ★ ☆</span>
                  </div>

                  {/* New Price Section */}
                  <div className="mt-3" suppressHydrationWarning={true}>
                    {/* Quantity and Price Controls */}
                    <div className="flex items-center justify-between mb-2" suppressHydrationWarning={true}>
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-1 md:gap-2" suppressHydrationWarning={true}>
                        <button 
                          onClick={() => updateQuantity(p.id, -1)}
                          className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 hover:text-gray-800 transition-colors"
                          suppressHydrationWarning={true}
                        >
                          <Minus className="w-3 h-3 md:w-4 md:h-4" suppressHydrationWarning={true} />
                        </button>
                        <span className="text-xs md:text-sm font-medium text-gray-900 min-w-[16px] md:min-w-[20px] text-center" suppressHydrationWarning={true}>
                          {quantities[p.id] || 1}
                        </span>
                        <button 
                          onClick={() => updateQuantity(p.id, 1)}
                          className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 hover:text-gray-800 transition-colors"
                          suppressHydrationWarning={true}
                        >
                          <Plus className="w-3 h-3 md:w-4 md:h-4" suppressHydrationWarning={true} />
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right" suppressHydrationWarning={true}>
                        <div className="text-gray-900 font-bold text-sm md:text-base" suppressHydrationWarning={true}>
                          {/* Hide "Enquiry Only" text on mobile, show on desktop */}
                          <span className="hidden lg:inline" suppressHydrationWarning={true}>{p.price}</span>
                          <span className="lg:hidden" suppressHydrationWarning={true}>
                            {p.price === 'Enquiry Only' ? '' : p.price}
                          </span>
                        </div>
                        {p.unit && p.price !== 'Enquiry Only' && (
                          <div className="text-[10px] md:text-[11px] text-gray-500" suppressHydrationWarning={true}>
                            {p.unit}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Add to Cart Button */}
                    {p.price === 'Enquiry Only' ? (
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="w-full border-green-600 text-green-600 hover:bg-green-50"
                        suppressHydrationWarning={true}
                      >
                        Enquiry Now
                      </Button>
                    ) : (
                      <>
                        {/* Desktop Add to Cart Button */}
                        <div className="hidden lg:block" suppressHydrationWarning={true}>
                          <Button 
                            size="sm" 
                            className="w-full bg-green-600 hover:bg-green-700"
                            suppressHydrationWarning={true}
                          >
                            Add to Cart
                          </Button>
                        </div>
                        
                        {/* Mobile Plus Button */}
                        <div className="flex lg:hidden" suppressHydrationWarning={true}>
                          <button className="w-full h-8 bg-green-600 hover:bg-green-700 text-white rounded-md flex items-center justify-center transition-colors" suppressHydrationWarning={true}>
                            <Plus className="w-4 h-4" suppressHydrationWarning={true} />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Services Section */}
      <div className="bg-gradient-to-br from-green-50 to-blue-50" suppressHydrationWarning={true}>
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your comprehensive agricultural services platform. Connect farmers, traders, and agricultural professionals 
              with modern technology and traditional wisdom.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto mb-16" suppressHydrationWarning={true}>
            {/* For Farmers Card */}
            <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100" suppressHydrationWarning={true}>
              <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-green-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300" suppressHydrationWarning={true}></div>
              <div className="relative p-6" suppressHydrationWarning={true}>
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl" suppressHydrationWarning={true}>
                  <Users className="h-8 w-8 text-green-600" suppressHydrationWarning={true} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center" suppressHydrationWarning={true}>For Farmers</h3>
                <p className="text-gray-600 text-center mb-6 leading-relaxed" suppressHydrationWarning={true}>
                  Crop guidance, soil health, weather alerts, government schemes, and training resources
                </p>
                <Button className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105" suppressHydrationWarning={true}>
                  Explore Farmer Services
                </Button>
              </div>
            </div>

            {/* Marketplace Card */}
            <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100" suppressHydrationWarning={true}>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300" suppressHydrationWarning={true}></div>
              <div className="relative p-6" suppressHydrationWarning={true}>
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl" suppressHydrationWarning={true}>
                  <ShoppingCart className="h-8 w-8 text-blue-600" suppressHydrationWarning={true} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center" suppressHydrationWarning={true}>Marketplace</h3>
                <p className="text-gray-600 text-center mb-6 leading-relaxed" suppressHydrationWarning={true}>
                  Buy seeds, fertilizers, pesticides, tools, machinery, and organic products
                </p>
                <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105" suppressHydrationWarning={true}>
                  Visit Marketplace
                </Button>
              </div>
            </div>

            {/* Machinery Card */}
            <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100" suppressHydrationWarning={true}>
              <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-orange-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300" suppressHydrationWarning={true}></div>
              <div className="relative p-6" suppressHydrationWarning={true}>
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl" suppressHydrationWarning={true}>
                  <Tractor className="h-8 w-8 text-orange-600" suppressHydrationWarning={true} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center" suppressHydrationWarning={true}>Machinery</h3>
                <p className="text-gray-600 text-center mb-6 leading-relaxed" suppressHydrationWarning={true}>
                  Rent tractors, harvesters, drones, and access cold storage facilities
                </p>
                <Button className="w-full bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105" suppressHydrationWarning={true}>
                  Find Machinery
                </Button>
              </div>
            </div>

            {/* Agriculture Care Card */}
            <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100" suppressHydrationWarning={true}>
              <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-red-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300" suppressHydrationWarning={true}></div>
              <div className="relative p-6" suppressHydrationWarning={true}>
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-red-100 to-red-200 rounded-2xl" suppressHydrationWarning={true}>
                  <Stethoscope className="h-8 w-8 text-red-600" suppressHydrationWarning={true} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center" suppressHydrationWarning={true}>Agriculture Care</h3>
                <p className="text-gray-600 text-center mb-6 leading-relaxed" suppressHydrationWarning={true}>
                  Consult crop doctors, veterinary doctors, get disease diagnosis and expert advice
                </p>
                <Button className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105" suppressHydrationWarning={true}>
                  Get Expert Help
                </Button>
              </div>
            </div>

            {/* Videos Card */}
            <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100" suppressHydrationWarning={true}>
              <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-purple-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300" suppressHydrationWarning={true}></div>
              <div className="relative p-6" suppressHydrationWarning={true}>
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl" suppressHydrationWarning={true}>
                  <Play className="h-8 w-8 text-purple-600" suppressHydrationWarning={true} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center" suppressHydrationWarning={true}>Videos</h3>
                <p className="text-gray-600 text-center mb-6 leading-relaxed" suppressHydrationWarning={true}>
                  Watch farming tutorials, expert classes, and educational videos
                </p>
                <Button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105" suppressHydrationWarning={true}>
                  Start Learning
                </Button>
              </div>
            </div>

            {/* Latest News Card */}
            <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100" suppressHydrationWarning={true}>
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-indigo-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300" suppressHydrationWarning={true}></div>
              <div className="relative p-6" suppressHydrationWarning={true}>
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-indigo-100 to-indigo-200 rounded-2xl" suppressHydrationWarning={true}>
                  <Newspaper className="h-8 w-8 text-indigo-600" suppressHydrationWarning={true} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center" suppressHydrationWarning={true}>Latest News</h3>
                <p className="text-gray-600 text-center mb-6 leading-relaxed" suppressHydrationWarning={true}>
                  Stay updated with agriculture news, government updates, and market analysis
                </p>
                <Button className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105" suppressHydrationWarning={true}>
                  Read News
                </Button>
              </div>
            </div>
          </div>


        </div>
      </div>

      {/* Doctors Section */}
      <div className="bg-white">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Our Expert Doctors
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect with experienced agricultural specialists and veterinary doctors for expert consultation and guidance.
            </p>
          </div>

          {/* Doctors Grid */}
          <div className="grid gap-8 md:gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto mb-16">
            {/* Doctor 1 - Crop Specialist */}
            <div className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 transform hover:-translate-y-2" suppressHydrationWarning={true}>
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full -mr-10 -mt-10 opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
              <div className="relative p-8">
                <div className="flex flex-col items-center">
                  <div className="relative mb-6">
                    <div className="w-24 h-24 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                      <Shield className="w-10 h-10 text-green-600" suppressHydrationWarning={true} />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center border-2 border-white">
                      <span className="text-white text-xs font-bold">★</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 text-center" suppressHydrationWarning={true}>Dr. Rajesh Kumar</h3>
                  <p className="text-green-600 font-semibold mb-3 text-center" suppressHydrationWarning={true}>Senior Crop Specialist</p>
                  <p className="text-gray-600 text-center mb-6 leading-relaxed" suppressHydrationWarning={true}>15+ years experience in crop disease diagnosis, soil health management, and organic farming practices.</p>
                  <div className="flex items-center gap-2 mb-6">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" suppressHydrationWarning={true} />
                      ))}
                    </div>
                    <span className="text-gray-600 text-sm font-medium">4.9 (127 reviews)</span>
                  </div>
                  <div className="flex gap-3 mb-6">
                    <div className="text-center">
                      <div className="text-lg font-bold text-gray-900">500+</div>
                      <div className="text-xs text-gray-500">Farms Consulted</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-gray-900">95%</div>
                      <div className="text-xs text-gray-500">Success Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-gray-900">12</div>
                      <div className="text-xs text-gray-500">Awards Won</div>
                    </div>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg" suppressHydrationWarning={true}>
                    Book Consultation
                  </Button>
                </div>
              </div>
            </div>

            {/* Doctor 2 - Veterinary Specialist */}
            <div className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 transform hover:-translate-y-2" suppressHydrationWarning={true}>
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full -mr-10 -mt-10 opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
              <div className="relative p-8">
                <div className="flex flex-col items-center">
                  <div className="relative mb-6">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                      <Stethoscope className="w-10 h-10 text-blue-600" suppressHydrationWarning={true} />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white">
                      <span className="text-white text-xs font-bold">★</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 text-center" suppressHydrationWarning={true}>Dr. Priya Sharma</h3>
                  <p className="text-blue-600 font-semibold mb-3 text-center" suppressHydrationWarning={true}>Veterinary Doctor</p>
                  <p className="text-gray-600 text-center mb-6 leading-relaxed" suppressHydrationWarning={true}>Expert in livestock health management, disease prevention, and animal nutrition consulting.</p>
                  <div className="flex items-center gap-2 mb-6">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" suppressHydrationWarning={true} />
                      ))}
                    </div>
                    <span className="text-gray-600 text-sm font-medium">4.8 (89 reviews)</span>
                  </div>
                  <div className="flex gap-3 mb-6">
                    <div className="text-center">
                      <div className="text-lg font-bold text-gray-900">300+</div>
                      <div className="text-xs text-gray-500">Animals Treated</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-gray-900">98%</div>
                      <div className="text-xs text-gray-500">Recovery Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-gray-900">8</div>
                      <div className="text-xs text-gray-500">Certifications</div>
                    </div>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg" suppressHydrationWarning={true}>
                    Book Consultation
                  </Button>
                </div>
              </div>
            </div>

            {/* Doctor 3 - Soil Scientist */}
            <div className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 transform hover:-translate-y-2" suppressHydrationWarning={true}>
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full -mr-10 -mt-10 opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
              <div className="relative p-8">
                <div className="flex flex-col items-center">
                  <div className="relative mb-6">
                    <div className="w-24 h-24 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                      <Shield className="w-10 h-10 text-orange-600" suppressHydrationWarning={true} />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center border-2 border-white">
                      <span className="text-white text-xs font-bold">★</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 text-center" suppressHydrationWarning={true}>Dr. Anil Verma</h3>
                  <p className="text-orange-600 font-semibold mb-3 text-center" suppressHydrationWarning={true}>Soil Scientist</p>
                  <p className="text-gray-600 text-center mb-6 leading-relaxed" suppressHydrationWarning={true}>Specialized in soil testing, nutrient management, and sustainable farming practices.</p>
                  <div className="flex items-center gap-2 mb-6">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" suppressHydrationWarning={true} />
                      ))}
                    </div>
                    <span className="text-gray-600 text-sm font-medium">4.7 (156 reviews)</span>
                  </div>
                  <div className="flex gap-3 mb-6">
                    <div className="text-center">
                      <div className="text-lg font-bold text-gray-900">800+</div>
                      <div className="text-xs text-gray-500">Soil Tests</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-gray-900">92%</div>
                      <div className="text-xs text-gray-500">Improvement Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-gray-900">15</div>
                      <div className="text-xs text-gray-500">Publications</div>
                    </div>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg" suppressHydrationWarning={true}>
                    Book Consultation
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section for Doctors */}
          <div className="text-center bg-gradient-to-r from-teal-50 to-cyan-50 rounded-3xl shadow-xl p-8 md:p-12 max-w-4xl mx-auto border border-teal-200" suppressHydrationWarning={true}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6" suppressHydrationWarning={true}>Need Expert Agricultural Advice?</h2>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed max-w-2xl mx-auto" suppressHydrationWarning={true}>Our team of experienced doctors is ready to help you with crop diseases, livestock health, soil analysis, and farming best practices. Book a consultation today!</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center" suppressHydrationWarning={true}>
              <Button size="lg" className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-2" suppressHydrationWarning={true}>
                <Phone className="w-5 h-5" suppressHydrationWarning={true} />
                Call Now: +91 98765 43210
              </Button>
              <Button size="lg" variant="outline" className="border-teal-600 text-teal-600 hover:bg-teal-50 font-semibold px-8 py-4 rounded-xl transition-all duration-300 flex items-center gap-2" suppressHydrationWarning={true}>
                <Calendar className="w-5 h-5" suppressHydrationWarning={true} />
                Schedule Online
              </Button>
            </div>
            <div className="mt-8 flex items-center justify-center gap-8 text-sm text-gray-600" suppressHydrationWarning={true}>
              <div className="flex items-center gap-2" suppressHydrationWarning={true}>
                <Clock className="w-4 h-4" suppressHydrationWarning={true} />
                <span>Available 24/7</span>
              </div>
              <div className="flex items-center gap-2" suppressHydrationWarning={true}>
                <Shield className="w-4 h-4" suppressHydrationWarning={true} />
                <span>Certified Experts</span>
              </div>
              <div className="flex items-center gap-2" suppressHydrationWarning={true}>
                <Star className="w-4 h-4" suppressHydrationWarning={true} />
                <span>4.8+ Rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
