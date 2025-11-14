import React from 'react';

export default function HarvesterRentalsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Harvester Rentals</h1>
          <p className="text-lg text-gray-600">Professional harvesting equipment for efficient crop collection</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Filters</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input 
                    type="text" 
                    className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                    placeholder="Enter your location"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Harvester Type</label>
                  <select className="w-full p-2 border border-gray-300 rounded-lg text-sm">
                    <option>All Types</option>
                    <option>Combine Harvester</option>
                    <option>Self-Propelled</option>
                    <option>Track Harvester</option>
                    <option>Tractor Mounted</option>
                    <option>Sugarcane Harvester</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Crop Type</label>
                  <select className="w-full p-2 border border-gray-300 rounded-lg text-sm">
                    <option>All Crops</option>
                    <option>Wheat</option>
                    <option>Rice</option>
                    <option>Corn/Maize</option>
                    <option>Sugarcane</option>
                    <option>Cotton</option>
                    <option>Pulses</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Cutting Width</label>
                  <div className="space-y-2">
                    <input 
                      type="range" 
                      min="6" 
                      max="20" 
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-600">
                      <span>6 ft</span>
                      <span>20 ft</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price Range (per acre)</label>
                  <div className="space-y-2">
                    <input 
                      type="range" 
                      min="1200" 
                      max="3500" 
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-600">
                      <span>₹1200</span>
                      <span>₹3500</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Availability</label>
                  <select className="w-full p-2 border border-gray-300 rounded-lg text-sm">
                    <option>Any Date</option>
                    <option>This Week</option>
                    <option>Next Week</option>
                    <option>This Month</option>
                  </select>
                </div>
                
                <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors text-sm">
                  Apply Filters
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {[
                {
                  id: 1,
                  name: 'Claas CropTiger 30',
                  type: 'Combine Harvester',
                  crop: 'Wheat, Rice',
                  width: '12 ft',
                  capacity: '2.5 ton',
                  price: '₹2,200/acre',
                  location: 'Patiala, Punjab',
                  rating: 4.9,
                  reviews: 12,
                  features: ['Self-propelled', '12 ft header', '2.5 ton grain tank'],
                  image: '🚜',
                  owner: 'Punjab Agro Services',
                  contact: '9876543210',
                  available: true
                },
                {
                  id: 2,
                  name: 'John Deere W50',
                  type: 'Self-Propelled',
                  crop: 'Wheat, Rice, Pulses',
                  width: '10 ft',
                  capacity: '2.0 ton',
                  price: '₹1,800/acre',
                  location: 'Karnal, Haryana',
                  rating: 4.8,
                  reviews: 18,
                  features: ['10 ft header', '2.0 ton tank', 'Power steering'],
                  image: '🚜',
                  owner: 'Haryana Harvesters',
                  contact: '9123456789',
                  available: true
                },
                {
                  id: 3,
                  name: 'Preet 987',
                  type: 'Combine Harvester',
                  crop: 'Wheat, Barley',
                  width: '14 ft',
                  capacity: '3.0 ton',
                  price: '₹2,500/acre',
                  location: 'Ludhiana, Punjab',
                  rating: 4.7,
                  reviews: 15,
                  features: ['14 ft header', '3.0 ton tank', 'AC cabin'],
                  image: '🚜',
                  owner: 'Ludhiana Farm Tech',
                  contact: '9988776655',
                  available: true
                },
                {
                  id: 4,
                  name: 'Shaktiman 3737',
                  type: 'Tractor Mounted',
                  crop: 'Wheat, Mustard',
                  width: '8 ft',
                  capacity: '1.5 ton',
                  price: '₹1,400/acre',
                  location: 'Indore, Madhya Pradesh',
                  rating: 4.5,
                  reviews: 8,
                  features: ['8 ft header', 'Tractor mounted', 'Economical'],
                  image: '🚜',
                  owner: 'MP Agro Solutions',
                  contact: '9765432100',
                  available: false
                },
                {
                  id: 5,
                  name: 'Kartar 4000',
                  type: 'Self-Propelled',
                  crop: 'Rice, Wheat',
                  width: '11 ft',
                  capacity: '2.2 ton',
                  price: '₹1,900/acre',
                  location: 'Karnal, Haryana',
                  rating: 4.6,
                  reviews: 21,
                  features: ['11 ft header', '2.2 ton tank', 'Straw chopper'],
                  image: '🚜',
                  owner: 'Karnal Harvesters',
                  contact: '9112233445',
                  available: true
                },
                {
                  id: 6,
                  name: 'Mahindra Arjun 605',
                  type: 'Combine Harvester',
                  crop: 'Cotton, Soybean',
                  width: '9 ft',
                  capacity: '1.8 ton',
                  price: '₹1,600/acre',
                  location: 'Nagpur, Maharashtra',
                  rating: 4.4,
                  reviews: 14,
                  features: ['9 ft header', '1.8 ton tank', 'Multi-crop'],
                  image: '🚜',
                  owner: 'Vidarbha Agro',
                  contact: '9876543211',
                  available: true
                }
              ].map((harvester) => (
                <div key={harvester.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="relative">
                    <div className="h-48 bg-gray-100 flex items-center justify-center">
                      <div className="text-6xl">{harvester.image}</div>
                    </div>
                    {!harvester.available && (
                      <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
                        Booked
                      </div>
                    )}
                    <div className="absolute top-2 left-2 bg-blue-500 text-white px-2 py-1 rounded text-xs font-medium">
                      {harvester.type}
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <div className="mb-3">
                      <h3 className="font-semibold text-gray-800 mb-1">{harvester.name}</h3>
                      <p className="text-sm text-gray-600">{harvester.crop}</p>
                      <div className="flex justify-between text-sm text-gray-600 mt-1">
                        <span>Width: {harvester.width}</span>
                        <span>Capacity: {harvester.capacity}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center mb-3">
                      <div className="flex items-center mr-3">
                        <span className="text-yellow-500 mr-1">⭐</span>
                        <span className="text-sm font-medium">{harvester.rating}</span>
                        <span className="text-sm text-gray-500 ml-1">({harvester.reviews})</span>
                      </div>
                      <div className="text-sm text-gray-600">
                        📍 {harvester.location}
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <p className="text-sm font-medium text-gray-700 mb-2">Features:</p>
                      <div className="space-y-1">
                        {harvester.features.map((feature, index) => (
                          <div key={index} className="flex items-center text-xs text-gray-600">
                            <span className="text-green-500 mr-1">✓</span>
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-lg font-bold text-green-600">{harvester.price}</p>
                        <p className="text-xs text-gray-500">Owner: {harvester.owner}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-600">📞 {harvester.contact}</p>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button 
                        className={`flex-1 py-2 px-3 rounded-lg transition-colors text-sm ${
                          harvester.available 
                            ? 'bg-green-600 text-white hover:bg-green-700' 
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                        disabled={!harvester.available}
                      >
                        Book Now
                      </button>
                      <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-8">
              <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                Load More Harvesters
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Compare Harvesters</h3>
              <p className="text-sm text-gray-600 mb-4">Compare specifications, prices, and features side by side</p>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Compare Now
              </button>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center">
              <div className="text-4xl mb-4">🚛</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">List Your Harvester</h3>
              <p className="text-sm text-gray-600 mb-4">Rent out your harvester during off-season and earn income</p>
              <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                List Harvester
              </button>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center">
              <div className="text-4xl mb-4">📞</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-4">Get assistance with booking and technical support</p>
              <button className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
                1800-HARVEST
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Harvest Season Calendar</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                month: 'March - April',
                crops: ['Wheat', 'Barley', 'Mustard'],
                status: 'peak',
                color: 'bg-yellow-100 text-yellow-800'
              },
              {
                month: 'May - June',
                crops: ['Summer Rice', 'Pulses'],
                status: 'moderate',
                color: 'bg-blue-100 text-blue-800'
              },
              {
                month: 'October - November',
                crops: ['Kharif Rice', 'Cotton', 'Sugarcane'],
                status: 'peak',
                color: 'bg-green-100 text-green-800'
              },
              {
                month: 'December - January',
                crops: ['Rabi Crops', 'Vegetables'],
                status: 'low',
                color: 'bg-gray-100 text-gray-800'
              }
            ].map((season) => (
              <div key={season.month} className="p-4 border border-gray-200 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">{season.month}</h4>
                <div className="mb-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${season.color}`}>
                    {season.status.charAt(0).toUpperCase() + season.status.slice(1)} Season
                  </span>
                </div>
                <div className="space-y-1">
                  {season.crops.map((crop, index) => (
                    <div key={index} className="text-sm text-gray-600 flex items-center">
                      <span className="text-green-500 mr-1">🌾</span>
                      {crop}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Popular Harvester Brands</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: 'Claas', count: 28, logo: 'C' },
              { name: 'John Deere', count: 22, logo: 'JD' },
              { name: 'Preet', count: 19, logo: 'P' },
              { name: 'Shaktiman', count: 16, logo: 'S' },
              { name: 'Kartar', count: 14, logo: 'K' },
              { name: 'Mahindra', count: 12, logo: 'M' }
            ].map((brand) => (
              <div key={brand.name} className="p-4 border border-gray-200 rounded-lg text-center hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="font-bold text-gray-600">{brand.logo}</span>
                </div>
                <h4 className="font-medium text-gray-800 text-sm">{brand.name}</h4>
                <p className="text-xs text-gray-500">{brand.count} available</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}