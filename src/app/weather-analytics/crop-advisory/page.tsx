import React from 'react';

export default function CropAdvisoryPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Crop Advisory</h1>
          <p className="text-lg text-gray-600">Expert guidance for crop selection and management based on weather conditions</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Current Season</h3>
            <div className="text-center mb-4">
              <div className="text-3xl mb-2">🌾</div>
              <h4 className="text-lg font-semibold text-green-800">Kharif Season</h4>
              <p className="text-sm text-gray-600">June - October</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-gray-700">• Monsoon dependent crops</p>
              <p className="text-sm text-gray-700">• High humidity conditions</p>
              <p className="text-sm text-gray-700">• Warm temperature range</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Weather Alert</h3>
            <div className="space-y-3">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <div className="flex items-center mb-2">
                  <span className="text-yellow-600 mr-2">⚠️</span>
                  <span className="font-semibold text-yellow-800">Moderate Alert</span>
                </div>
                <p className="text-sm text-yellow-700">Possible rainfall in next 48 hours</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <div className="flex items-center mb-2">
                  <span className="text-blue-600 mr-2">💧</span>
                  <span className="font-semibold text-blue-800">Irrigation Advisory</span>
                </div>
                <p className="text-sm text-blue-700">Reduce watering frequency</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Soil Conditions</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Moisture Level:</span>
                <span className="font-medium text-blue-600">Optimal</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Temperature:</span>
                <span className="font-medium">26-32°C</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">pH Level:</span>
                <span className="font-medium">6.5-7.5</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Nutrients:</span>
                <span className="font-medium text-green-600">Good</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">Recommended Crops for Current Conditions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { crop: 'Rice', icon: '🌾', status: 'optimal', profit: 'High' },
              { crop: 'Cotton', icon: '🌱', status: 'optimal', profit: 'Very High' },
              { crop: 'Sugarcane', icon: '🎋', status: 'good', profit: 'High' },
              { crop: 'Soybean', icon: '🫘', status: 'optimal', profit: 'Medium' },
              { crop: 'Maize', icon: '🌽', status: 'good', profit: 'Medium' },
              { crop: 'Pulses', icon: '🫘', status: 'optimal', profit: 'High' },
              { crop: 'Groundnut', icon: '🥜', status: 'good', profit: 'Medium' },
              { crop: 'Sesame', icon: '🌰', status: 'good', profit: 'Medium' }
            ].map((item) => (
              <div key={item.crop} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="text-center mb-3">
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <h4 className="font-semibold text-gray-800">{item.crop}</h4>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Status:</span>
                    <span className={`font-medium ${
                      item.status === 'optimal' ? 'text-green-600' : 'text-blue-600'
                    }`}>
                      {item.status === 'optimal' ? 'Optimal' : 'Good'}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Profit:</span>
                    <span className="font-medium text-green-600">{item.profit}</span>
                  </div>
                </div>
                <button className="w-full mt-3 px-3 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors">
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Planting Schedule</h3>
            <div className="space-y-4">
              {[
                { week: 'This Week', activity: 'Rice nursery preparation', priority: 'high' },
                { week: 'Next Week', activity: 'Cotton sowing begins', priority: 'medium' },
                { week: 'Week 3', activity: 'Soybean planting', priority: 'high' },
                { week: 'Week 4', activity: 'Pulses sowing', priority: 'medium' }
              ].map((item) => (
                <div key={item.week} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h5 className="font-medium text-gray-800">{item.week}</h5>
                    <p className="text-sm text-gray-600">{item.activity}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.priority === 'high' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {item.priority === 'high' ? 'High Priority' : 'Medium'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Key Recommendations</h3>
            <div className="space-y-3">
              <div className="p-3 bg-green-50 rounded-lg">
                <h5 className="font-medium text-green-800 mb-1">🌱 Seed Treatment</h5>
                <p className="text-sm text-green-700">Treat seeds with fungicides before sowing</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <h5 className="font-medium text-blue-800 mb-1">💧 Water Management</h5>
                <p className="text-sm text-blue-700">Maintain proper drainage in fields</p>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg">
                <h5 className="font-medium text-yellow-800 mb-1">🐛 Pest Control</h5>
                <p className="text-sm text-yellow-700">Monitor for early pest infestation</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <h5 className="font-medium text-purple-800 mb-1">🌿 Fertilizer</h5>
                <p className="text-sm text-purple-700">Apply recommended NPK ratios</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}