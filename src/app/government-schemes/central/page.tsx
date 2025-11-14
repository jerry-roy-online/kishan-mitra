import React from 'react';

export default function CentralSchemesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Central Government Schemes</h1>
          <p className="text-lg text-gray-600">Explore agricultural schemes and initiatives by the Central Government</p>
        </div>

        <div className="mb-8">
          <div className="flex flex-wrap gap-4 justify-center mb-6">
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              All Schemes
            </button>
            <button className="px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Subsidy Schemes
            </button>
            <button className="px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Loan Schemes
            </button>
            <button className="px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Insurance Schemes
            </button>
            <button className="px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Infrastructure
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)</h3>
                <p className="text-sm text-green-600 font-medium mb-2">Income Support Scheme</p>
                <p className="text-gray-600 mb-4">Financial assistance of ₹6,000 per year to small and marginal farmers in three equal installments.</p>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Benefit Amount:</span>
                    <span className="font-medium">₹6,000/year</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Eligibility:</span>
                    <span className="font-medium">Small & Marginal Farmers</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Installments:</span>
                    <span className="font-medium">3 per year (₹2,000 each)</span>
                  </div>
                </div>
              </div>
              <div className="text-3xl ml-4">👨‍🌾</div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                Apply Now
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                Details
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">PM-KUSUM (Kisan Urja Suraksha evam Utthaan Mahabhiyan)</h3>
                <p className="text-sm text-blue-600 font-medium mb-2">Solar Energy Scheme</p>
                <p className="text-gray-600 mb-4">Promotes solar energy in agriculture through solar pumps and grid-connected solar power plants.</p>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Subsidy:</span>
                    <span className="font-medium">30-50% of cost</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Components:</span>
                    <span className="font-medium">Solar pumps, plants, grid</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Target:</span>
                    <span className="font-medium">20 lakh farmers</span>
                  </div>
                </div>
              </div>
              <div className="text-3xl ml-4">☀️</div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                Apply Now
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                Details
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">PM-FBY (Pradhan Mantri Fasal Bima Yojana)</h3>
                <p className="text-sm text-orange-600 font-medium mb-2">Crop Insurance Scheme</p>
                <p className="text-gray-600 mb-4">Comprehensive crop insurance to protect farmers from losses due to natural calamities.</p>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Premium:</span>
                    <span className="font-medium">1.5-2% (Kharif), 2% (Rabi)</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Coverage:</span>
                    <span className="font-medium">All food & oilseed crops</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Risk Coverage:</span>
                    <span className="font-medium">Yield loss, post-harvest</span>
                  </div>
                </div>
              </div>
              <div className="text-3xl ml-4">🌾</div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors">
                Apply Now
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                Details
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">SMAM (Sub-Mission on Agricultural Mechanization)</h3>
                <p className="text-sm text-purple-600 font-medium mb-2">Farm Equipment Subsidy</p>
                <p className="text-gray-600 mb-4">Promotes farm mechanization through subsidies on agricultural equipment and machinery.</p>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Subsidy:</span>
                    <span className="font-medium">40-50% of cost</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Equipment:</span>
                    <span className="font-medium">Tractors, harvesters, etc.</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Special Focus:</span>
                    <span className="font-medium">Small & marginal farmers</span>
                  </div>
                </div>
              </div>
              <div className="text-3xl ml-4">🚜</div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors">
                Apply Now
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                Details
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">Popular Schemes by Category</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                category: 'Soil Health',
                schemes: [
                  { name: 'Soil Health Card Scheme', status: 'Active' },
                  { name: 'Paramparagat Krishi Vikas Yojana', status: 'Active' }
                ],
                icon: '🌱',
                color: 'text-green-600'
              },
              {
                category: 'Irrigation',
                schemes: [
                  { name: 'Pradhan Mantri Krishi Sinchai Yojana', status: 'Active' },
                  { name: 'Per Drop More Crop', status: 'Active' }
                ],
                icon: '💧',
                color: 'text-blue-600'
              },
              {
                category: 'Credit & Loan',
                schemes: [
                  { name: 'Kisan Credit Card', status: 'Active' },
                  { name: 'Interest Subvention Scheme', status: 'Active' }
                ],
                icon: '💳',
                color: 'text-purple-600'
              },
              {
                category: 'Marketing',
                schemes: [
                  { name: 'e-NAM (Electronic National Agriculture Market)', status: 'Active' },
                  { name: 'GrAM (Gramin Agricultural Market)', status: 'Active' }
                ],
                icon: '📱',
                color: 'text-orange-600'
              }
            ].map((category, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center mb-3">
                  <span className="text-2xl mr-3">{category.icon}</span>
                  <h4 className={`font-semibold ${category.color}`}>{category.category}</h4>
                </div>
                <div className="space-y-2">
                  {category.schemes.map((scheme, idx) => (
                    <div key={idx} className="flex justify-between items-center">
                      <span className="text-sm text-gray-700">{scheme.name}</span>
                      <span className="text-xs px-2 py-1 bg-green-100 text-green-600 rounded">
                        {scheme.status}
                      </span>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-3 px-4 py-2 text-sm border border-gray-300 rounded hover:bg-gray-50 transition-colors">
                  View All
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Application Status</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Application Number</label>
                <input 
                  type="text" 
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  placeholder="Enter your application number"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Number</label>
                <input 
                  type="text" 
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  placeholder="Enter registered mobile number"
                />
              </div>
              <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                Check Status
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Eligibility Checker</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Farmer Category</label>
                <select className="w-full p-3 border border-gray-300 rounded-lg">
                  <option>Select Category</option>
                  <option>Small Farmer (&lt;2 hectares)</option>
                  <option>Marginal Farmer (&lt;1 hectare)</option>
                  <option>Large Farmer (&gt;2 hectares)</option>
                  <option>Landless Agricultural Laborer</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Annual Income</label>
                <select className="w-full p-3 border border-gray-300 rounded-lg">
                  <option>Select Income Range</option>
                  <option>Below ₹1 Lakh</option>
                  <option>₹1-2 Lakh</option>
                  <option>₹2-5 Lakh</option>
                  <option>Above ₹5 Lakh</option>
                </select>
              </div>
              <button className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors">
                Check Eligibility
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Links</h3>
            <div className="space-y-2">
              {[
                { name: 'PM-KISAN Portal', url: '#', icon: '🔗' },
                { name: 'Farmer Portal', url: '#', icon: '🌾' },
                { name: 'DBT Agriculture', url: '#', icon: '💰' },
                { name: 'Soil Health Card', url: '#', icon: '🧪' },
                { name: 'Crop Insurance Portal', url: '#', icon: '🛡️' },
                { name: 'Agriculture Insurance', url: '#', icon: '📋' }
              ].map((link, index) => (
                <a key={index} href={link.url} className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <span className="mr-3">{link.icon}</span>
                  <span className="text-sm font-medium">{link.name}</span>
                  <span className="ml-auto text-gray-400">→</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg shadow-md p-6 text-white">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Need Help with Applications?</h3>
            <p className="mb-6">Get assistance from our agricultural experts for scheme applications and documentation.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-6 py-3 bg-white text-green-600 rounded-lg hover:bg-gray-100 transition-colors font-medium">
                Chat with Expert
              </button>
              <button className="px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors font-medium">
                Schedule Call
              </button>
              <button className="px-6 py-3 bg-white text-purple-600 rounded-lg hover:bg-gray-100 transition-colors font-medium">
                Download Guide
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}