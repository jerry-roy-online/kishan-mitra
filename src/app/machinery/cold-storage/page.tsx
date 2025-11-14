import React from 'react';

export default function ColdStoragePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Cold Storage Solutions</h1>
          <p className="text-lg text-gray-600">Professional cold storage facilities for perishable agricultural produce</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center mb-4">
              <div className="text-5xl mb-3">🥶</div>
              <h3 className="text-xl font-semibold text-gray-800">Temperature Controlled</h3>
            </div>
            <p className="text-gray-600 mb-4">Precise temperature control for different types of produce with real-time monitoring.</p>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span>0-4°C (Fruits & Vegetables)</span>
                <span className="font-medium text-green-600">₹8/day/quintal</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>-18°C (Frozen Products)</span>
                <span className="font-medium text-green-600">₹12/day/quintal</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>10-15°C (Potatoes, Onions)</span>
                <span className="font-medium text-green-600">₹6/day/quintal</span>
              </div>
            </div>
            <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
              Book Storage
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center mb-4">
              <div className="text-5xl mb-3">💧</div>
              <h3 className="text-xl font-semibold text-gray-800">Humidity Control</h3>
            </div>
            <p className="text-gray-600 mb-4">Advanced humidity control systems to maintain optimal storage conditions.</p>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span>85-90% RH (Leafy Vegetables)</span>
                <span className="font-medium text-blue-600">₹10/day/quintal</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>60-70% RH (Fruits)</span>
                <span className="font-medium text-blue-600">₹8/day/quintal</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>50-60% RH (Dry Products)</span>
                <span className="font-medium text-blue-600">₹6/day/quintal</span>
              </div>
            </div>
            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
              Book Storage
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center mb-4">
              <div className="text-5xl mb-3">📦</div>
              <h3 className="text-xl font-semibold text-gray-800">Bulk Storage</h3>
            </div>
            <p className="text-gray-600 mb-4">Large capacity storage facilities for bulk agricultural commodities.</p>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span>Small Lot (1-10 MT)</span>
                <span className="font-medium text-orange-600">₹5/day/quintal</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Medium Lot (10-50 MT)</span>
                <span className="font-medium text-orange-600">₹4/day/quintal</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Large Lot (50+ MT)</span>
                <span className="font-medium text-orange-600">₹3/day/quintal</span>
              </div>
            </div>
            <button className="w-full bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors">
              Get Quote
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Storage Calculator</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Produce Type</label>
                <select className="w-full p-3 border border-gray-300 rounded-lg">
                  <option>Select Produce</option>
                  <option>Apples</option>
                  <option>Potatoes</option>
                  <option>Onions</option>
                  <option>Tomatoes</option>
                  <option>Mangoes</option>
                  <option>Leafy Vegetables</option>
                  <option>Dairy Products</option>
                  <option>Frozen Foods</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Quantity (in quintals)</label>
                <input 
                  type="number" 
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  placeholder="Enter quantity in quintals"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Storage Duration (days)</label>
                <input 
                  type="number" 
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  placeholder="Enter number of days"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Storage Type</label>
                <select className="w-full p-3 border border-gray-300 rounded-lg">
                  <option>Regular Cold Storage</option>
                  <option>Controlled Atmosphere</option>
                  <option>Freezer Storage</option>
                  <option>Modified Atmosphere</option>
                </select>
              </div>
              <button className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors">
                Calculate Cost
              </button>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Estimated Cost:</span>
                  <span className="font-bold text-green-600">₹2,400</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Storage Fee:</span>
                  <span className="text-sm text-gray-600">₹2,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Handling Charges:</span>
                  <span className="text-sm text-gray-600">₹400</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Available Facilities</h3>
            <div className="space-y-4">
              {[
                {
                  name: 'Punjab Cold Storage Hub',
                  location: 'Ludhiana, Punjab',
                  capacity: '5000 MT',
                  temperature: '-20°C to +15°C',
                  features: ['Multi-temperature zones', '24/7 monitoring', 'Backup power', 'Loading docks'],
                  contact: '9876543210',
                  rating: 4.8
                },
                {
                  name: 'Haryana Fresh Storage',
                  location: 'Karnal, Haryana',
                  capacity: '3000 MT',
                  temperature: '0°C to +10°C',
                  features: ['Humidity control', 'Ethylene management', 'Quality testing', 'Transport service'],
                  contact: '9123456789',
                  rating: 4.6
                },
                {
                  name: 'MP Agro Cold Chain',
                  location: 'Indore, Madhya Pradesh',
                  capacity: '4000 MT',
                  temperature: '-25°C to +20°C',
                  features: ['IQF facility', 'Blast freezing', 'Packaging unit', 'Export facility'],
                  contact: '9988776655',
                  rating: 4.7
                }
              ].map((facility, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-800">{facility.name}</h4>
                      <p className="text-sm text-gray-600">{facility.location}</p>
                    </div>
                    <div className="flex items-center">
                      <span className="text-yellow-500 mr-1">⭐</span>
                      <span className="text-sm font-medium">{facility.rating}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <p className="text-xs text-gray-500">Capacity</p>
                      <p className="text-sm font-medium">{facility.capacity}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Temperature Range</p>
                      <p className="text-sm font-medium">{facility.temperature}</p>
                    </div>
                  </div>
                  <div className="mb-3">
                    <p className="text-xs text-gray-500 mb-1">Features:</p>
                    <div className="flex flex-wrap gap-1">
                      {facility.features.map((feature, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-xs text-gray-500">Contact</p>
                      <p className="text-sm font-medium">{facility.contact}</p>
                    </div>
                    <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors text-sm">
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Storage Guidelines</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Fruits & Vegetables</h4>
              <div className="space-y-2">
                {[
                  { item: 'Apples', temp: '0-2°C', humidity: '90-95%', duration: '6-8 months' },
                  { item: 'Tomatoes', temp: '12-15°C', humidity: '85-90%', duration: '2-4 weeks' },
                  { item: 'Potatoes', temp: '4-8°C', humidity: '90-95%', duration: '6-8 months' },
                  { item: 'Onions', temp: '0-2°C', humidity: '65-70%', duration: '6-8 months' }
                ].map((item, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    <h5 className="font-medium text-gray-700">{item.item}</h5>
                    <div className="text-xs text-gray-600 space-y-1">
                      <div>Temp: {item.temp}</div>
                      <div>Humidity: {item.humidity}</div>
                      <div>Duration: {item.duration}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Dairy & Frozen</h4>
              <div className="space-y-2">
                {[
                  { item: 'Milk Products', temp: '0-4°C', humidity: '80-85%', duration: '1-2 weeks' },
                  { item: 'Cheese', temp: '2-6°C', humidity: '75-80%', duration: '2-6 months' },
                  { item: 'Frozen Vegetables', temp: '-18°C', humidity: '95%', duration: '12 months' },
                  { item: 'Ice Cream', temp: '-25°C', humidity: '95%', duration: '6 months' }
                ].map((item, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    <h5 className="font-medium text-gray-700">{item.item}</h5>
                    <div className="text-xs text-gray-600 space-y-1">
                      <div>Temp: {item.temp}</div>
                      <div>Humidity: {item.humidity}</div>
                      <div>Duration: {item.duration}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Dry Goods</h4>
              <div className="space-y-2">
                {[
                  { item: 'Grains', temp: '10-15°C', humidity: '50-60%', duration: '12 months' },
                  { item: 'Pulses', temp: '10-15°C', humidity: '50-60%', duration: '12 months' },
                  { item: 'Spices', temp: '15-20°C', humidity: '40-50%', duration: '24 months' },
                  { item: 'Nuts', temp: '0-4°C', humidity: '60-65%', duration: '12 months' }
                ].map((item, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    <h5 className="font-medium text-gray-700">{item.item}</h5>
                    <div className="text-xs text-gray-600 space-y-1">
                      <div>Temp: {item.temp}</div>
                      <div>Humidity: {item.humidity}</div>
                      <div>Duration: {item.duration}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Storage Analytics</h3>
              <p className="text-sm text-gray-600 mb-4">Track storage conditions and get alerts for optimal preservation.</p>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                View Analytics
              </button>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Transport Service</h3>
              <p className="text-sm text-gray-600 mb-4">Pickup and delivery service for your stored produce.</p>
              <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                Book Transport
              </button>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center">
              <div className="text-4xl mb-4">📞</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">24/7 Support</h3>
              <p className="text-sm text-gray-600 mb-4">Round-the-clock support for all your storage needs.</p>
              <button className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
                1800-COLD
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}