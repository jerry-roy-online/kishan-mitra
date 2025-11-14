import React from 'react';

export default function StateSchemesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">State Government Schemes</h1>
          <p className="text-lg text-gray-600">Explore agricultural schemes and initiatives by State Governments</p>
        </div>

        <div className="mb-8">
          <div className="flex flex-wrap gap-4 justify-center mb-6">
            <select className="px-4 py-3 border border-gray-300 rounded-lg bg-white">
              <option>Select State</option>
              <option>Punjab</option>
              <option>Haryana</option>
              <option>Madhya Pradesh</option>
              <option>Maharashtra</option>
              <option>Karnataka</option>
              <option>Tamil Nadu</option>
              <option>Uttar Pradesh</option>
              <option>Rajasthan</option>
            </select>
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              All Schemes
            </button>
            <button className="px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Subsidy Schemes
            </button>
            <button className="px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Loan Schemes
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Punjab Agriculture Infrastructure Scheme</h3>
                <p className="text-sm text-green-600 font-medium mb-2">Infrastructure Development</p>
                <p className="text-gray-600 mb-4">Financial assistance for setting up agricultural infrastructure including cold storage, warehouses, and processing units.</p>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Subsidy:</span>
                    <span className="font-medium">33-50% of project cost</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Max Amount:</span>
                    <span className="font-medium">₹50 lakhs</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Eligibility:</span>
                    <span className="font-medium">All farmers & FPOs</span>
                  </div>
                </div>
              </div>
              <div className="text-3xl ml-4">🏗️</div>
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
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Haryana Mukhyamantri Kisan Kalyan Yojana</h3>
                <p className="text-sm text-blue-600 font-medium mb-2">Financial Assistance</p>
                <p className="text-gray-600 mb-4">Additional financial assistance of ₹6,000 per year to farmers over and above PM-KISAN benefits.</p>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Benefit Amount:</span>
                    <span className="font-medium">₹6,000/year</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Installments:</span>
                    <span className="font-medium">2 per year (₹3,000 each)</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Combined with PM-KISAN:</span>
                    <span className="font-medium">₹12,000/year</span>
                  </div>
                </div>
              </div>
              <div className="text-3xl ml-4">💰</div>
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
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Madhya Pradesh Krishi Rin Samadhan Yojana</h3>
                <p className="text-sm text-orange-600 font-medium mb-2">Loan Waiver Scheme</p>
                <p className="text-gray-600 mb-4">Loan waiver scheme for small and marginal farmers with outstanding crop loans up to ₹2 lakhs.</p>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Max Waiver:</span>
                    <span className="font-medium">₹2 lakhs</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Eligibility:</span>
                    <span className="font-medium">Small & Marginal Farmers</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Loan Type:</span>
                    <span className="font-medium">Crop loans from banks</span>
                  </div>
                </div>
              </div>
              <div className="text-3xl ml-4">📝</div>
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
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Maharashtra Baliraja Sanjivani Yojana</h3>
                <p className="text-sm text-purple-600 font-medium mb-2">Crop Insurance</p>
                <p className="text-gray-600 mb-4">Comprehensive crop insurance scheme with additional state government support for premium payment.</p>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Premium Sharing:</span>
                    <span className="font-medium">State pays 50% of farmer share</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Coverage:</span>
                    <span className="font-medium">All major crops</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Additional Benefit:</span>
                    <span className="font-medium">₹25,000 for crop loss</span>
                  </div>
                </div>
              </div>
              <div className="text-3xl ml-4">🛡️</div>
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
          <h3 className="text-xl font-semibold text-gray-800 mb-6">State-Specific Schemes by Region</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                state: 'Punjab',
                schemes: [
                  { name: 'Punjab Agriculture Infrastructure Scheme', type: 'Infrastructure', status: 'Active' },
                  { name: 'Punjab Crop Diversification Scheme', type: 'Crop Diversification', status: 'Active' },
                  { name: 'Punjab Farm Mechanization Scheme', type: 'Equipment Subsidy', status: 'Active' }
                ],
                color: 'border-green-500'
              },
              {
                state: 'Haryana',
                schemes: [
                  { name: 'Mukhyamantri Kisan Kalyan Yojana', type: 'Financial Assistance', status: 'Active' },
                  { name: 'Haryana Bhavantar Bharpai Yojana', type: 'Price Support', status: 'Active' },
                  { name: 'Haryana Micro Irrigation Scheme', type: 'Irrigation', status: 'Active' }
                ],
                color: 'border-blue-500'
              },
              {
                state: 'Madhya Pradesh',
                schemes: [
                  { name: 'Krishi Rin Samadhan Yojana', type: 'Loan Waiver', status: 'Active' },
                  { name: 'MP Sanchay Krishi Yojana', type: 'Conservation', status: 'Active' },
                  { name: 'MP Zero Budget Natural Farming', type: 'Organic Farming', status: 'Active' }
                ],
                color: 'border-orange-500'
              },
              {
                state: 'Maharashtra',
                schemes: [
                  { name: 'Baliraja Sanjivani Yojana', type: 'Crop Insurance', status: 'Active' },
                  { name: 'Maharashtra Shetkari Sanman Yojana', type: 'Loan Waiver', status: 'Active' },
                  { name: 'Maharashtra Solar Agriculture Scheme', type: 'Solar Energy', status: 'Active' }
                ],
                color: 'border-purple-500'
              },
              {
                state: 'Karnataka',
                schemes: [
                  { name: 'Karnataka Raitha Siri Scheme', type: 'Crop Support', status: 'Active' },
                  { name: 'Karnataka Farm Mechanization', type: 'Equipment Subsidy', status: 'Active' },
                  { name: 'Karnataka Irrigation Scheme', type: 'Irrigation', status: 'Active' }
                ],
                color: 'border-yellow-500'
              },
              {
                state: 'Tamil Nadu',
                schemes: [
                  { name: 'Tamil Nadu CM Farm Insurance Scheme', type: 'Crop Insurance', status: 'Active' },
                  { name: 'Tamil Nadu Farm Mechanization', type: 'Equipment Subsidy', status: 'Active' },
                  { name: 'Tamil Nadu Micro Irrigation', type: 'Irrigation', status: 'Active' }
                ],
                color: 'border-red-500'
              }
            ].map((state, index) => (
              <div key={index} className={`p-4 border-l-4 ${state.color} bg-gray-50 rounded-lg`}>
                <h4 className="font-semibold text-gray-800 mb-3">{state.state}</h4>
                <div className="space-y-2 mb-3">
                  {state.schemes.map((scheme, idx) => (
                    <div key={idx} className="flex justify-between items-center">
                      <div>
                        <span className="text-sm font-medium text-gray-700 block">{scheme.name}</span>
                        <span className="text-xs text-gray-500">{scheme.type}</span>
                      </div>
                      <span className="text-xs px-2 py-1 bg-green-100 text-green-600 rounded">
                        {scheme.status}
                      </span>
                    </div>
                  ))}
                </div>
                <button className="w-full px-4 py-2 text-sm border border-gray-300 rounded hover:bg-white transition-colors">
                  View All Schemes
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">State Application Status</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select State</label>
                <select className="w-full p-3 border border-gray-300 rounded-lg">
                  <option>Select State</option>
                  <option>Punjab</option>
                  <option>Haryana</option>
                  <option>Madhya Pradesh</option>
                  <option>Maharashtra</option>
                  <option>Karnataka</option>
                  <option>Tamil Nadu</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Application Number</label>
                <input 
                  type="text" 
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  placeholder="Enter application number"
                />
              </div>
              <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                Check Status
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">State Eligibility Checker</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select State</label>
                <select className="w-full p-3 border border-gray-300 rounded-lg">
                  <option>Select State</option>
                  <option>Punjab</option>
                  <option>Haryana</option>
                  <option>Madhya Pradesh</option>
                  <option>Maharashtra</option>
                  <option>Karnataka</option>
                  <option>Tamil Nadu</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Farmer Category</label>
                <select className="w-full p-3 border border-gray-300 rounded-lg">
                  <option>Select Category</option>
                  <option>Small Farmer (&lt;2 hectares)</option>
                  <option>Marginal Farmer (&lt;1 hectare)</option>
                  <option>Large Farmer (&gt;2 hectares)</option>
                </select>
              </div>
              <button className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors">
                Check Eligibility
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">State Portal Links</h3>
            <div className="space-y-2">
              {[
                { name: 'Punjab Agriculture Portal', url: '#', icon: '🌾' },
                { name: 'Haryana Agriculture Portal', url: '#', icon: '🔗' },
                { name: 'MP Agriculture Portal', url: '#', icon: '🏞️' },
                { name: 'Maharashtra Agriculture Portal', url: '#', icon: '🏔️' },
                { name: 'Karnataka Agriculture Portal', url: '#', icon: '🌺' },
                { name: 'Tamil Nadu Agriculture Portal', url: '#', icon: '🏝️' }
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

        <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-lg shadow-md p-6 text-white">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Need Help with State Schemes?</h3>
            <p className="mb-6">Get assistance from our state-specific agricultural experts for scheme applications and documentation.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors font-medium">
                Chat with Expert
              </button>
              <button className="px-6 py-3 bg-white text-green-600 rounded-lg hover:bg-gray-100 transition-colors font-medium">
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