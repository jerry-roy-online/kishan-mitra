import React from 'react';

export default function TractorRentalsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Tractor Rentals</h1>
          <p className="text-lg text-gray-600">Find the perfect tractor for your farming needs</p>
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
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tractor Type</label>
                  <select className="w-full p-2 border border-gray-300 rounded-lg text-sm">
                    <option>All Types</option>
                    <option>Mini Tractor</option>
                    <option>Utility Tractor</option>
                    <option>Row Crop Tractor</option>
                    <option>Orchard Tractor</option>
                    <option>Heavy Duty Tractor</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Power (HP)</label>
                  <div className="space-y-2">
                    <input 
                      type="range" 
                      min="20" 
                      max="100" 
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-600">
                      <span>20 HP</span>
                      <span>100 HP</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price Range (per day)</label>
                  <div className="space-y-2">
                    <input 
                      type="range" 
                      min="800" 
                      max="5000" 
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-600">
                      <span>₹800</span>
                      <span>₹5000</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Availability</label>
                  <select className="w-full p-2 border border-gray-300 rounded-lg text-sm">
                    <option>Any Date</option>
                    <option>Today</option>
                    <option>This Week</option>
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
                  name: 'Mahindra 575 DI',
                  type: 'Utility Tractor',
                  power: '45 HP',
                  year: '2022',
                  price: '₹1,200/day',
                  location: 'Pune, Maharashtra',
                  rating: 4.8,
                  reviews: 23,
                  features: ['Power Steering', 'Dual Clutch', 'Oil Immersed Brakes'],
                  image: '🚜',
                  owner: 'Ramesh Tractors',
                  contact: '9876543210',
                  available: true
                },
                {
                  id: 2,
                  name: 'John Deere 5050D',
                  type: 'Row Crop Tractor',
                  power: '50 HP',
                  year: '2021',
                  price: '₹1,400/day',
                  location: 'Ahmedabad, Gujarat',
                  rating: 4.9,
                  reviews: 31,
                  features: ['Collar Shift', 'Planetary Gear', 'Power Steering'],
                  image: '🚜',
                  owner: 'Patel Farm Services',
                  contact: '9123456789',
                  available: true
                },
                {
                  id: 3,
                  name: 'Sonalika DI 35',
                  type: 'Mini Tractor',
                  power: '35 HP',
                  year: '2023',
                  price: '₹950/day',
                  location: 'Jaipur, Rajasthan',
                  rating: 4.6,
                  reviews: 18,
                  features: ['Compact Design', 'Fuel Efficient', 'Easy Operation'],
                  image: '🚜',
                  owner: 'Rajasthan Agro',
                  contact: '9988776655',
                  available: true
                },
                {
                  id: 4,
                  name: 'TAFE 45 DI',
                  type: 'Orchard Tractor',
                  power: '45 HP',
                  year: '2020',
                  price: '₹1,100/day',
                  location: 'Nashik, Maharashtra',
                  rating: 4.7,
                  reviews: 27,
                  features: ['Narrow Track', 'Low Height', 'Orchard Friendly'],
                  image: '🚜',
                  owner: 'Nashik Tractors',
                  contact: '9765432100',
                  available: false
                },
                {
                  id: 5,
                  name: 'Eicher 557',
                  type: 'Heavy Duty Tractor',
                  power: '55 HP',
                  year: '2022',
                  price: '₹1,350/day',
                  location: 'Indore, Madhya Pradesh',
                  rating: 4.5,
                  reviews: 19,
                  features: ['Heavy Duty', 'High Torque', 'Fuel Efficient'],
                  image: '🚜',
                  owner: 'MP Agro Services',
                  contact: '9112233445',
                  available: true
                },
                {
                  id: 6,
                  name: 'Swaraj 735 FE',
                  type: 'Utility Tractor',
                  power: '35 HP',
                  year: '2021',
                  price: '₹1,000/day',
                  location: 'Lucknow, Uttar Pradesh',
                  rating: 4.4,
                  reviews: 22,
                  features: ['Smooth Transmission', 'Comfortable Seat', 'Easy Maintenance'],
                  image: '🚜',
                  owner: 'UP Farm Rentals',
                  contact: '9876543211',
                  available: true
                }
              ].map((tractor) => (
                <div key={tractor.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="relative">
                    <div className="h-48 bg-gray-100 flex items-center justify-center">
                      <div className="text-6xl">{tractor.image}</div>
                    </div>
                    {!tractor.available && (
                      <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
                        Booked
                      </div>
                    )}
                    <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-medium">
                      {tractor.year}
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <div className="mb-3">
                      <h3 className="font-semibold text-gray-800 mb-1">{tractor.name}</h3>
                      <p className="text-sm text-gray-600">{tractor.type}</p>
                      <p className="text-sm text-gray-600">{tractor.power}</p>
                    </div>
                    
                    <div className="flex items-center mb-3">
                      <div className="flex items-center mr-3">
                        <span className="text-yellow-500 mr-1">⭐</span>
                        <span className="text-sm font-medium">{tractor.rating}</span>
                        <span className="text-sm text-gray-500 ml-1">({tractor.reviews})</span>
                      </div>
                      <div className="text-sm text-gray-600">
                        📍 {tractor.location}
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <p className="text-sm font-medium text-gray-700 mb-2">Features:</p>
                      <div className="space-y-1">
                        {tractor.features.map((feature, index) => (
                          <div key={index} className="flex items-center text-xs text-gray-600">
                            <span className="text-green-500 mr-1">✓</span>
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-lg font-bold text-green-600">{tractor.price}</p>
                        <p className="text-xs text-gray-500">Owner: {tractor.owner}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-600">📞 {tractor.contact}</p>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button 
                        className={`flex-1 py-2 px-3 rounded-lg transition-colors text-sm ${
                          tractor.available 
                            ? 'bg-green-600 text-white hover:bg-green-700' 
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                        disabled={!tractor.available}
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
                Load More Tractors
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Compare Tractors</h3>
              <p className="text-sm text-gray-600 mb-4">Compare features, prices, and specifications side by side</p>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Compare Now
              </button>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center">
              <div className="text-4xl mb-4">🚛</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">List Your Tractor</h3>
              <p className="text-sm text-gray-600 mb-4">Rent out your tractor and earn extra income</p>
              <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                List Tractor
              </button>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center">
              <div className="text-4xl mb-4">📞</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-4">Call our support team for assistance</p>
              <button className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
                1800-TRACTOR
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Popular Tractor Brands</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: 'Mahindra', count: 45, logo: 'M' },
              { name: 'John Deere', count: 38, logo: 'JD' },
              { name: 'TAFE', count: 32, logo: 'T' },
              { name: 'Sonalika', count: 29, logo: 'S' },
              { name: 'Eicher', count: 24, logo: 'E' },
              { name: 'Swaraj', count: 21, logo: 'S' }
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