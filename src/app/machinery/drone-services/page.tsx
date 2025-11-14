import React from 'react';

export default function DroneServicesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Drone Services</h1>
          <p className="text-lg text-gray-600">Advanced agricultural drone solutions for precision farming</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center mb-4">
              <div className="text-5xl mb-3">🚁</div>
              <h3 className="text-xl font-semibold text-gray-800">Crop Monitoring</h3>
            </div>
            <p className="text-gray-600 mb-4">High-resolution aerial imaging for crop health assessment and early problem detection.</p>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span>Basic Survey</span>
                <span className="font-medium text-green-600">₹150/acre</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Detailed Analysis</span>
                <span className="font-medium text-green-600">₹250/acre</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Weekly Monitoring</span>
                <span className="font-medium text-green-600">₹800/acre/month</span>
              </div>
            </div>
            <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
              Book Service
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center mb-4">
              <div className="text-5xl mb-3">💧</div>
              <h3 className="text-xl font-semibold text-gray-800">Spraying Services</h3>
            </div>
            <p className="text-gray-600 mb-4">Precise pesticide, fertilizer, and nutrient application with minimal waste.</p>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span>Pesticide Spray</span>
                <span className="font-medium text-green-600">₹200/acre</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Fertilizer Application</span>
                <span className="font-medium text-green-600">₹180/acre</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Herbicide Spray</span>
                <span className="font-medium text-green-600">₹220/acre</span>
              </div>
            </div>
            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
              Book Service
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center mb-4">
              <div className="text-5xl mb-3">🌱</div>
              <h3 className="text-xl font-semibold text-gray-800">Seeding & Planting</h3>
            </div>
            <p className="text-gray-600 mb-4">Precision seeding and planting with optimal spacing and depth control.</p>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span>Rice Seeding</span>
                <span className="font-medium text-green-600">₹300/acre</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Wheat Seeding</span>
                <span className="font-medium text-green-600">₹280/acre</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Pulse Planting</span>
                <span className="font-medium text-green-600">₹320/acre</span>
              </div>
            </div>
            <button className="w-full bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors">
              Book Service
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Drone Fleet</h3>
            <div className="space-y-4">
              {[
                {
                  name: 'DJI Agras T30',
                  capacity: '30L tank',
                  coverage: '40 acres/day',
                  features: ['30L spray tank', '16 nozzles', 'RTK positioning', '40 min flight time'],
                  price: '₹400/hour',
                  image: '🚁'
                },
                {
                  name: 'DJI Phantom 4 RTK',
                  capacity: 'Survey drone',
                  coverage: '500 acres/day',
                  features: ['20MP camera', 'RTK accuracy', '30 min flight time', 'Real-time mapping'],
                  price: '₹300/hour',
                  image: '📸'
                },
                {
                  name: 'XAG P30',
                  capacity: '16L tank',
                  coverage: '25 acres/day',
                  features: ['16L tank', 'Smart spraying', 'Terrain following', '25 min flight time'],
                  price: '₹350/hour',
                  image: '🚁'
                }
              ].map((drone, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-start space-x-4">
                    <div className="text-3xl">{drone.image}</div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800 mb-1">{drone.name}</h4>
                      <p className="text-sm text-gray-600 mb-2">{drone.capacity} • {drone.coverage}</p>
                      <div className="grid grid-cols-2 gap-2 mb-3">
                        {drone.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center text-xs text-gray-600">
                            <span className="text-green-500 mr-1">✓</span>
                            {feature}
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-green-600">{drone.price}</span>
                        <button className="px-3 py-1 bg-green-600 text-white rounded text-xs hover:bg-green-700 transition-colors">
                          Book
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Service Packages</h3>
            <div className="space-y-4">
              {[
                {
                  name: 'Basic Crop Survey',
                  description: 'Single aerial survey with basic health report',
                  includes: ['RGB imaging', 'NDVI analysis', 'Problem area identification', 'Basic report'],
                  price: '₹150/acre',
                  duration: '1 day',
                  popular: false
                },
                {
                  name: 'Premium Monitoring',
                  description: 'Weekly monitoring with detailed analytics',
                  includes: ['Multi-spectral imaging', 'Weekly reports', 'Growth tracking', 'Yield prediction', 'Expert consultation'],
                  price: '₹800/acre/month',
                  duration: '1 month',
                  popular: true
                },
                {
                  name: 'Complete Care Package',
                  description: 'Full season monitoring and spraying services',
                  includes: ['Full season monitoring', '3 spray applications', 'Soil analysis', 'Weather alerts', '24/7 support'],
                  price: '₹2,500/acre/season',
                  duration: 'Full season',
                  popular: false
                }
              ].map((pkg, index) => (
                <div key={index} className={`p-4 border rounded-lg ${pkg.popular ? 'border-blue-300 bg-blue-50' : 'border-gray-200'}`}>
                  {pkg.popular && (
                    <div className="mb-2">
                      <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium">Most Popular</span>
                    </div>
                  )}
                  <h4 className="font-semibold text-gray-800 mb-1">{pkg.name}</h4>
                  <p className="text-sm text-gray-600 mb-3">{pkg.description}</p>
                  <div className="space-y-1 mb-3">
                    {pkg.includes.map((item, idx) => (
                      <div key={idx} className="flex items-center text-xs text-gray-600">
                        <span className="text-green-500 mr-1">✓</span>
                        {item}
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="font-bold text-green-600">{pkg.price}</span>
                      <p className="text-xs text-gray-500">{pkg.duration}</p>
                    </div>
                    <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors text-sm">
                      Select
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Service Areas</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { state: 'Punjab', districts: ['Ludhiana', 'Patiala', 'Amritsar', 'Jalandhar'], active: true },
              { state: 'Haryana', districts: ['Karnal', 'Ambala', 'Hisar', 'Rohtak'], active: true },
              { state: 'Uttar Pradesh', districts: ['Meerut', 'Ghaziabad', 'Lucknow', 'Varanasi'], active: true },
              { state: 'Maharashtra', districts: ['Pune', 'Nashik', 'Aurangabad', 'Nagpur'], active: true },
              { state: 'Gujarat', districts: ['Ahmedabad', 'Vadodara', 'Surat', 'Rajkot'], active: false },
              { state: 'Rajasthan', districts: ['Jaipur', 'Udaipur', 'Jodhpur', 'Kota'], active: false },
              { state: 'Karnataka', districts: ['Bangalore', 'Mysore', 'Hubli', 'Belgaum'], active: false },
              { state: 'Tamil Nadu', districts: ['Chennai', 'Coimbatore', 'Madurai', 'Trichy'], active: false }
            ].map((area, index) => (
              <div key={index} className={`p-4 border rounded-lg ${area.active ? 'border-green-300 bg-green-50' : 'border-gray-200 bg-gray-50'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-800">{area.state}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    area.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {area.active ? 'Active' : 'Coming Soon'}
                  </span>
                </div>
                <div className="space-y-1">
                  {area.districts.map((district, idx) => (
                    <div key={idx} className="text-xs text-gray-600 flex items-center">
                      <span className={`w-1 h-1 rounded-full mr-2 ${
                        area.active ? 'bg-green-500' : 'bg-gray-400'
                      }`}></span>
                      {district}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Projects</h3>
            <div className="space-y-4">
              {[
                {
                  farmer: 'Rajesh Kumar',
                  location: 'Ludhiana, Punjab',
                  service: 'Crop Monitoring + Spraying',
                  crop: 'Wheat (25 acres)',
                  date: '2 days ago',
                  rating: 4.9,
                  image: '🌾'
                },
                {
                  farmer: 'Sunita Devi',
                  location: 'Karnal, Haryana',
                  service: 'Rice Seeding',
                  crop: 'Rice (15 acres)',
                  date: '5 days ago',
                  rating: 4.8,
                  image: '🌾'
                },
                {
                  farmer: 'Arjun Singh',
                  location: 'Meerut, UP',
                  service: 'Pest Control Spray',
                  crop: 'Cotton (30 acres)',
                  date: '1 week ago',
                  rating: 4.7,
                  image: '🌾'
                }
              ].map((project, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <div className="text-2xl">{project.image}</div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-medium text-gray-800">{project.farmer}</h4>
                          <p className="text-sm text-gray-600">{project.location}</p>
                        </div>
                        <div className="flex items-center">
                          <span className="text-yellow-500 mr-1">⭐</span>
                          <span className="text-sm font-medium">{project.rating}</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 mb-1">{project.service}</p>
                      <p className="text-sm text-green-600 font-medium">{project.crop}</p>
                      <p className="text-xs text-gray-500 mt-2">{project.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Technology Benefits</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-green-600 text-sm">💰</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">Cost Effective</h4>
                  <p className="text-sm text-gray-600">Reduce input costs by 30-40% with precise application and minimal waste.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-600 text-sm">⏱️</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">Time Saving</h4>
                  <p className="text-sm text-gray-600">Complete spraying 10x faster than traditional methods with better coverage.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-orange-600 text-sm">🎯</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">Precision Application</h4>
                  <p className="text-sm text-gray-600">Target specific areas with centimeter-level accuracy and optimal droplet size.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-purple-600 text-sm">🌱</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">Crop Health</h4>
                  <p className="text-sm text-gray-600">Early detection of diseases, pests, and nutrient deficiencies for timely intervention.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-red-600 text-sm">👷</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">Safety First</h4>
                  <p className="text-sm text-gray-600">Eliminate human exposure to chemicals and reduce accidents in difficult terrain.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Book Your Service</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Service Type</label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg">
                    <option>Crop Monitoring</option>
                    <option>Pesticide Spraying</option>
                    <option>Fertilizer Application</option>
                    <option>Seeding/Planting</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Crop Type</label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg">
                    <option>Wheat</option>
                    <option>Rice</option>
                    <option>Cotton</option>
                    <option>Sugarcane</option>
                    <option>Vegetables</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Area (in acres)</label>
                  <input 
                    type="number" 
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    placeholder="Enter area in acres"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input 
                    type="text" 
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    placeholder="Enter your location"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date</label>
                  <input 
                    type="date" 
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  />
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Get Quote
                </button>
              </form>
            </div>
            <div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-3">Why Choose Our Drone Services?</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Certified drone pilots and licensed operations
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Advanced equipment with latest technology
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Comprehensive insurance coverage
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    24/7 customer support and assistance
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Detailed reports and recommendations
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Flexible scheduling and competitive pricing
                  </li>
                </ul>
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Special Offer:</strong> Get 10% discount on your first service booking!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}