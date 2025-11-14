import React from 'react';

export default function PriceAnalyticsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Price Analytics</h1>
          <p className="text-lg text-gray-600">Comprehensive market price analysis and forecasting for agricultural commodities</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Market Overview</h3>
            <div className="space-y-4">
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-green-800 font-medium">Bullish Crops</span>
                  <span className="text-green-600 text-sm">8 commodities</span>
                </div>
              </div>
              <div className="p-3 bg-red-50 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-red-800 font-medium">Bearish Crops</span>
                  <span className="text-red-600 text-sm">5 commodities</span>
                </div>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-yellow-800 font-medium">Stable</span>
                  <span className="text-yellow-600 text-sm">12 commodities</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Top Gainers</h3>
            <div className="space-y-3">
              {[
                { crop: 'Turmeric', price: '₹8,500', change: '+12.5%' },
                { crop: 'Cotton', price: '₹6,200', change: '+8.3%' },
                { crop: 'Soybean', price: '₹4,800', change: '+6.7%' },
                { crop: 'Chili', price: '₹12,000', change: '+5.2%' }
              ].map((item) => (
                <div key={item.crop} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium text-gray-800">{item.crop}</p>
                    <p className="text-sm text-gray-600">{item.price}/quintal</p>
                  </div>
                  <span className="text-green-600 font-medium">{item.change}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Top Losers</h3>
            <div className="space-y-3">
              {[
                { crop: 'Onion', price: '₹2,200', change: '-15.2%' },
                { crop: 'Potato', price: '₹1,800', change: '-9.8%' },
                { crop: 'Tomato', price: '₹3,500', change: '-7.4%' },
                { crop: 'Wheat', price: '₹2,100', change: '-3.1%' }
              ].map((item) => (
                <div key={item.crop} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium text-gray-800">{item.crop}</p>
                    <p className="text-sm text-gray-600">{item.price}/quintal</p>
                  </div>
                  <span className="text-red-600 font-medium">{item.change}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">Price Trend Analysis</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-medium text-gray-700 mb-4">Commodity Price Chart</h4>
              <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
                <p className="text-gray-500">Interactive price chart will be displayed here</p>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-medium text-gray-700 mb-4">Key Insights</h4>
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <h5 className="font-medium text-blue-800 mb-1">Market Sentiment</h5>
                  <p className="text-sm text-blue-700">Positive trend in spice commodities due to export demand</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <h5 className="font-medium text-green-800 mb-1">Supply Analysis</h5>
                  <p className="text-sm text-green-700">Good monsoon expected to boost kharif crop production</p>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <h5 className="font-medium text-yellow-800 mb-1">Demand Forecast</h5>
                  <p className="text-sm text-yellow-700">Festival season likely to increase demand for pulses and oilseeds</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Regional Price Comparison</h3>
            <div className="space-y-3">
              {[
                { region: 'Mumbai', crop: 'Rice', price: '₹3,200', trend: 'up' },
                { region: 'Delhi', crop: 'Wheat', price: '₹2,150', trend: 'down' },
                { region: 'Chennai', crop: 'Sugarcane', price: '₹3,800', trend: 'up' },
                { region: 'Kolkata', crop: 'Pulses', price: '₹5,200', trend: 'stable' }
              ].map((item) => (
                <div key={`${item.region}-${item.crop}`} className="flex justify-between items-center p-3 border border-gray-200 rounded">
                  <div>
                    <p className="font-medium text-gray-800">{item.region}</p>
                    <p className="text-sm text-gray-600">{item.crop}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-800">{item.price}</p>
                    <span className={`text-sm ${
                      item.trend === 'up' ? 'text-green-600' : 
                      item.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {item.trend === 'up' ? '↗' : item.trend === 'down' ? '↘' : '→'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Price Forecast</h3>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">Next 30 Days</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-green-700">Rice:</span>
                    <span className="text-sm font-medium text-green-600">+5-7%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-green-700">Cotton:</span>
                    <span className="text-sm font-medium text-green-600">+3-5%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-green-700">Pulses:</span>
                    <span className="text-sm font-medium text-green-600">+2-4%</span>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">Next 90 Days</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-blue-700">Wheat:</span>
                    <span className="text-sm font-medium text-blue-600">Stable</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-blue-700">Sugarcane:</span>
                    <span className="text-sm font-medium text-blue-600">+8-10%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-blue-700">Oilseeds:</span>
                    <span className="text-sm font-medium text-blue-600">+6-8%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">Market Intelligence</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 border border-gray-200 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-3">Export Trends</h4>
              <div className="space-y-2">
                <p className="text-sm text-gray-600">• Rice exports up 15%</p>
                <p className="text-sm text-gray-600">• Spice demand rising</p>
                <p className="text-sm text-gray-600">• Cotton exports steady</p>
              </div>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-3">Government Policies</h4>
              <div className="space-y-2">
                <p className="text-sm text-gray-600">• MSP increased for wheat</p>
                <p className="text-sm text-gray-600">• Export incentives</p>
                <p className="text-sm text-gray-600">• Storage facility expansion</p>
              </div>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-3">Weather Impact</h4>
              <div className="space-y-2">
                <p className="text-sm text-gray-600">• Monsoon progress good</p>
                <p className="text-sm text-gray-600">• Reservoir levels healthy</p>
                <p className="text-sm text-gray-600">• Crop outlook positive</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}