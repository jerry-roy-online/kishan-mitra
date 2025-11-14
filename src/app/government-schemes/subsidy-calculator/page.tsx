import React from 'react';

export default function SubsidyCalculatorPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Subsidy Calculator</h1>
          <p className="text-lg text-gray-600">Calculate your eligible subsidy amount for various agricultural schemes</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Equipment Subsidy Calculator</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Equipment Type</label>
                <select className="w-full p-3 border border-gray-300 rounded-lg">
                  <option>Select Equipment</option>
                  <option>Tractor (up to 35 HP)</option>
                  <option>Tractor (35-50 HP)</option>
                  <option>Tractor (above 50 HP)</option>
                  <option>Power Tiller</option>
                  <option>Combine Harvester</option>
                  <option>Rotavator</option>
                  <option>Zero Till Seed Drill</option>
                  <option>Happy Seeder</option>
                  <option>Sprinkler System</option>
                  <option>Drip Irrigation</option>
                  <option>Power Weeder</option>
                  <option>Reaper Binder</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Equipment Cost (₹)</label>
                <input 
                  type="number" 
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  placeholder="Enter equipment cost"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Farmer Category</label>
                <select className="w-full p-3 border border-gray-300 rounded-lg">
                  <option>Select Category</option>
                  <option>Small Farmer (&lt;2 hectares)</option>
                  <option>Marginal Farmer (&lt;1 hectare)</option>
                  <option>Large Farmer (&gt;2 hectares)</option>
                  <option>SC/ST Farmer</option>
                  <option>Women Farmer</option>
                  <option>North Eastern States</option>
                  <option>Hill Areas</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">State/Region</label>
                <select className="w-full p-3 border border-gray-300 rounded-lg">
                  <option>Select State</option>
                  <option>Punjab</option>
                  <option>Haryana</option>
                  <option>Madhya Pradesh</option>
                  <option>Maharashtra</option>
                  <option>Karnataka</option>
                  <option>Tamil Nadu</option>
                  <option>Uttar Pradesh</option>
                  <option>Rajasthan</option>
                  <option>West Bengal</option>
                  <option>Other States</option>
                </select>
              </div>
              
              <button className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors">
                Calculate Subsidy
              </button>
              
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-3">Subsidy Calculation Result</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Equipment Cost:</span>
                    <span className="font-medium">₹8,50,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Subsidy Rate:</span>
                    <span className="font-medium">50%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Subsidy Amount:</span>
                    <span className="font-medium text-green-600">₹4,25,000</span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="font-semibold">Your Contribution:</span>
                    <span className="font-semibold text-blue-600">₹4,25,000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Infrastructure Subsidy Calculator</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Infrastructure Type</label>
                <select className="w-full p-3 border border-gray-300 rounded-lg">
                  <option>Select Infrastructure</option>
                  <option>Cold Storage Unit</option>
                  <option>Pack House</option>
                  <option>Sorting/Grading Unit</option>
                  <option>Warehousing Godown</option>
                  <option>Custom Hiring Center</option>
                  <option>Food Processing Unit</option>
                  <option>Primary Processing Center</option>
                  <option>Collection Center</option>
                  <option>Ripening Chamber</option>
                  <option>Reefer Vehicle</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Project Cost (₹)</label>
                <input 
                  type="number" 
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  placeholder="Enter project cost"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Project Location</label>
                <select className="w-full p-3 border border-gray-300 rounded-lg">
                  <option>Select Location Type</option>
                  <option>Rural Area</option>
                  <option>Semi-Urban Area</option>
                  <option>Urban Area</option>
                  <option>Hilly Area</option>
                  <option>North Eastern Region</option>
                  <option>Difficult Areas</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Beneficiary Type</label>
                <select className="w-full p-3 border border-gray-300 rounded-lg">
                  <option>Select Type</option>
                  <option>Individual Farmer</option>
                  <option>Group of Farmers</option>
                  <option>Farmer Producer Organization (FPO)</option>
                  <option>Self Help Group (SHG)</option>
                  <option>Cooperative Society</option>
                  <option>Private Company</option>
                </select>
              </div>
              
              <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                Calculate Subsidy
              </button>
              
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-3">Subsidy Calculation Result</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Project Cost:</span>
                    <span className="font-medium">₹25,00,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Subsidy Rate:</span>
                    <span className="font-medium">35%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Subsidy Amount:</span>
                    <span className="font-medium text-green-600">₹8,75,000</span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="font-semibold">Your Contribution:</span>
                    <span className="font-semibold text-blue-600">₹16,25,000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">Subsidy Rates Reference</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Farm Machinery</h4>
              <div className="space-y-2">
                {[
                  { equipment: 'Tractor (up to 35 HP)', general: '25%', scst: '35%', ne: '35%' },
                  { equipment: 'Power Tiller', general: '40%', scst: '50%', ne: '50%' },
                  { equipment: 'Combine Harvester', general: '40%', scst: '50%', ne: '50%' },
                  { equipment: 'Rotavator', general: '50%', scst: '50%', ne: '50%' },
                  { equipment: 'Zero Till Drill', general: '50%', scst: '50%', ne: '50%' }
                ].map((item, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    <h5 className="font-medium text-gray-700 text-sm">{item.equipment}</h5>
                    <div className="text-xs text-gray-600 space-y-1 mt-1">
                      <div className="flex justify-between">
                        <span>General:</span>
                        <span className="font-medium">{item.general}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>SC/ST:</span>
                        <span className="font-medium">{item.scst}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>NE/Hilly:</span>
                        <span className="font-medium">{item.ne}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Irrigation Systems</h4>
              <div className="space-y-2">
                {[
                  { equipment: 'Drip Irrigation', general: '55%', scst: '55%', ne: '55%' },
                  { equipment: 'Sprinkler System', general: '55%', scst: '55%', ne: '55%' },
                  { equipment: 'Micro Sprinkler', general: '55%', scst: '55%', ne: '55%' },
                  { equipment: 'Rain Gun', general: '50%', scst: '50%', ne: '50%' },
                  { equipment: 'PVC Pipes', general: '50%', scst: '50%', ne: '50%' }
                ].map((item, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    <h5 className="font-medium text-gray-700 text-sm">{item.equipment}</h5>
                    <div className="text-xs text-gray-600 space-y-1 mt-1">
                      <div className="flex justify-between">
                        <span>General:</span>
                        <span className="font-medium">{item.general}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>SC/ST:</span>
                        <span className="font-medium">{item.scst}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>NE/Hilly:</span>
                        <span className="font-medium">{item.ne}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Infrastructure</h4>
              <div className="space-y-2">
                {[
                  { equipment: 'Cold Storage', general: '35%', scst: '35%', ne: '50%' },
                  { equipment: 'Pack House', general: '50%', scst: '50%', ne: '50%' },
                  { equipment: 'Warehousing', general: '33%', scst: '33%', ne: '50%' },
                  { equipment: 'Processing Unit', general: '35%', scst: '35%', ne: '50%' },
                  { equipment: 'Collection Center', general: '50%', scst: '50%', ne: '50%' }
                ].map((item, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    <h5 className="font-medium text-gray-700 text-sm">{item.equipment}</h5>
                    <div className="text-xs text-gray-600 space-y-1 mt-1">
                      <div className="flex justify-between">
                        <span>General:</span>
                        <span className="font-medium">{item.general}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>SC/ST:</span>
                        <span className="font-medium">{item.scst}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>NE/Hilly:</span>
                        <span className="font-medium">{item.ne}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Subsidy Calculator Tips</h3>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>Check your farmer category for higher subsidy rates</span>
              </div>
              <div className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>SC/ST farmers get additional 10% subsidy in most schemes</span>
              </div>
              <div className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>North Eastern states have special higher subsidy rates</span>
              </div>
              <div className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>Women farmers are eligible for additional benefits</span>
              </div>
              <div className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>Group applications get higher subsidy rates</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Popular Schemes</h3>
            <div className="space-y-3">
              {[
                { name: 'SMAM - Farm Machinery', maxSubsidy: '₹30 lakhs', rate: '40-50%' },
                { name: 'PMKSY - Irrigation', maxSubsidy: '₹5 lakhs', rate: '55%' },
                { name: 'MIDH - Horticulture', maxSubsidy: '₹50 lakhs', rate: '50%' },
                { name: 'NABARD - Infrastructure', maxSubsidy: '₹2 crores', rate: '35%' },
                { name: 'PM-FME - Processing', maxSubsidy: '₹10 lakhs', rate: '35%' }
              ].map((scheme, index) => (
                <div key={index} className="p-3 border border-gray-200 rounded-lg">
                  <h4 className="font-medium text-gray-800 text-sm">{scheme.name}</h4>
                  <div className="text-xs text-gray-600 space-y-1 mt-1">
                    <div className="flex justify-between">
                      <span>Max Subsidy:</span>
                      <span className="font-medium">{scheme.maxSubsidy}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Subsidy Rate:</span>
                      <span className="font-medium">{scheme.rate}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Subsidy Process</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">1</div>
                <div>
                  <h4 className="font-medium text-gray-800 text-sm">Calculate Subsidy</h4>
                  <p className="text-xs text-gray-600">Use our calculator to estimate eligible amount</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">2</div>
                <div>
                  <h4 className="font-medium text-gray-800 text-sm">Apply Online</h4>
                  <p className="text-xs text-gray-600">Submit application with required documents</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">3</div>
                <div>
                  <h4 className="font-medium text-gray-800 text-sm">Verification</h4>
                  <p className="text-xs text-gray-600">Official verification of application & documents</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">4</div>
                <div>
                  <h4 className="font-medium text-gray-800 text-sm">Subsidy Release</h4>
                  <p className="text-xs text-gray-600">Direct benefit transfer to your account</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg shadow-md p-6 text-white">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Need Help with Subsidy Applications?</h3>
            <p className="mb-6">Get expert assistance for subsidy calculations and application processes.</p>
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