import React from 'react';

export default function RainfallPredictionPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Rainfall Prediction</h1>
          <p className="text-lg text-gray-600">AI-powered rainfall forecasts for optimal crop planning</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Monthly Rainfall Forecast</h3>
            <div className="space-y-4">
              {[
                { month: 'January', prediction: '45mm', confidence: '85%' },
                { month: 'February', prediction: '38mm', confidence: '82%' },
                { month: 'March', prediction: '52mm', confidence: '88%' },
                { month: 'April', prediction: '78mm', confidence: '91%' },
                { month: 'May', prediction: '125mm', confidence: '94%' },
                { month: 'June', prediction: '180mm', confidence: '96%' }
              ].map((item) => (
                <div key={item.month} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-800">{item.month}</span>
                  <div className="text-right">
                    <div className="font-semibold text-blue-600">{item.prediction}</div>
                    <div className="text-sm text-gray-500">{item.confidence} confidence</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Seasonal Analysis</h3>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">Monsoon Season</h4>
                <p className="text-blue-700 text-sm mb-2">Expected: Above normal rainfall</p>
                <div className="w-full bg-blue-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">Winter Season</h4>
                <p className="text-green-700 text-sm mb-2">Expected: Normal rainfall</p>
                <div className="w-full bg-green-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg">
                <h4 className="font-semibold text-yellow-800 mb-2">Summer Season</h4>
                <p className="text-yellow-700 text-sm mb-2">Expected: Below normal rainfall</p>
                <div className="w-full bg-yellow-200 rounded-full h-2">
                  <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '35%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">Crop-Specific Recommendations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { crop: 'Rice', recommendation: 'Plant in June-July', status: 'optimal' },
              { crop: 'Wheat', recommendation: 'Plant in November', status: 'good' },
              { crop: 'Cotton', recommendation: 'Plant in May-June', status: 'optimal' },
              { crop: 'Sugarcane', recommendation: 'Plant in February-March', status: 'good' },
              { crop: 'Pulses', recommendation: 'Plant in July-August', status: 'optimal' },
              { crop: 'Oilseeds', recommendation: 'Plant in June-July', status: 'good' }
            ].map((item) => (
              <div key={item.crop} className="p-4 border border-gray-200 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">{item.crop}</h4>
                <p className="text-sm text-gray-600 mb-2">{item.recommendation}</p>
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                  item.status === 'optimal' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                }`}>
                  {item.status === 'optimal' ? 'Optimal Timing' : 'Good Timing'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">Historical Data & Trends</h3>
          <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
            <p className="text-gray-500">Rainfall trend chart will be displayed here</p>
          </div>
        </div>
      </div>
    </div>
  );
}