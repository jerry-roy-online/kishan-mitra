import React from 'react';

export default function MarketReportsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Market Reports</h1>
          <p className="text-lg text-gray-600">Comprehensive agricultural market analysis and commodity reports</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Daily Market Summary</h3>
            <div className="space-y-4">
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-green-800">Market Status</span>
                  <span className="px-2 py-1 bg-green-200 text-green-800 text-xs rounded-full">Bullish</span>
                </div>
                <p className="text-sm text-green-700">Overall market showing positive trend with 65% commodities in green</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-gray-50 rounded">
                  <p className="text-2xl font-bold text-green-600">₹2,847</p>
                  <p className="text-sm text-gray-600">Avg Price/Qtl</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded">
                  <p className="text-2xl font-bold text-blue-600">1.2L</p>
                  <p className="text-sm text-gray-600">Total Volume</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Weekly Performance</h3>
            <div className="space-y-3">
              {[
                { metric: 'Market Cap', value: '₹8.4L Cr', change: '+5.2%' },
                { metric: 'Trading Volume', value: '8.5M Tons', change: '+12.1%' },
                { metric: 'Price Volatility', value: '8.3%', change: '-2.1%' },
                { metric: 'Farmer Participation', value: '2.3L', change: '+8.7%' }
              ].map((item) => (
                <div key={item.metric} className="flex justify-between items-center p-2 border-b border-gray-200 last:border-b-0">
                  <span className="text-gray-700">{item.metric}</span>
                  <div className="text-right">
                    <p className="font-semibold">{item.value}</p>
                    <span className={`text-sm ${
                      item.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {item.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">Commodity Reports</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                commodity: 'Rice',
                grade: 'Basmati',
                price: '₹3,200',
                change: '+3.5%',
                volume: '1.2L qtls',
                trend: 'up'
              },
              {
                commodity: 'Wheat',
                grade: 'MP Sharbati',
                price: '₹2,150',
                change: '-1.2%',
                volume: '95K qtls',
                trend: 'down'
              },
              {
                commodity: 'Cotton',
                grade: 'Shankar-6',
                price: '₹6,200',
                change: '+8.3%',
                volume: '2.8L bales',
                trend: 'up'
              },
              {
                commodity: 'Sugarcane',
                grade: 'Co-86032',
                price: '₹3,800',
                change: '+2.1%',
                volume: '5.1L tons',
                trend: 'up'
              },
              {
                commodity: 'Turmeric',
                grade: 'Alleppey',
                price: '₹8,500',
                change: '+12.5%',
                volume: '45K qtls',
                trend: 'up'
              },
              {
                commodity: 'Soybean',
                grade: 'JS-335',
                price: '₹4,800',
                change: '+6.7%',
                volume: '1.8L qtls',
                trend: 'up'
              }
            ].map((item) => (
              <div key={item.commodity} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-800">{item.commodity}</h4>
                    <p className="text-sm text-gray-600">{item.grade}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.trend === 'up' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {item.change}
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Current Price:</span>
                    <span className="font-medium">{item.price}/qtl</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Volume:</span>
                    <span className="font-medium">{item.volume}</span>
                  </div>
                </div>
                <button className="w-full mt-3 px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
                  View Detailed Report
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Market News & Updates</h3>
            <div className="space-y-4">
              {[
                {
                  title: 'Monsoon Progress Boosts Crop Outlook',
                  summary: 'Good rainfall across major growing regions improves yield prospects',
                  time: '2 hours ago',
                  category: 'Weather'
                },
                {
                  title: 'Export Demand Rises for Spices',
                  summary: 'International buyers showing increased interest in Indian spices',
                  time: '4 hours ago',
                  category: 'Exports'
                },
                {
                  title: 'Government Announces MSP Hike',
                  summary: 'Minimum support price increased for wheat and pulses',
                  time: '6 hours ago',
                  category: 'Policy'
                },
                {
                  title: 'Storage Facilities Expansion',
                  summary: 'New cold storage units to reduce post-harvest losses',
                  time: '8 hours ago',
                  category: 'Infrastructure'
                }
              ].map((news) => (
                <div key={news.title} className="p-3 border-l-4 border-blue-500 bg-blue-50">
                  <div className="flex justify-between items-start mb-2">
                    <h5 className="font-medium text-gray-800 text-sm">{news.title}</h5>
                    <span className="px-2 py-1 bg-blue-200 text-blue-800 text-xs rounded">{news.category}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{news.summary}</p>
                  <p className="text-xs text-gray-500">{news.time}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Regional Market Analysis</h3>
            <div className="space-y-4">
              {[
                {
                  region: 'North India',
                  status: 'Active',
                  commodities: ['Wheat', 'Rice', 'Sugarcane'],
                  trend: 'positive'
                },
                {
                  region: 'West India',
                  status: 'Very Active',
                  commodities: ['Cotton', 'Pulses', 'Oilseeds'],
                  trend: 'positive'
                },
                {
                  region: 'South India',
                  status: 'Moderate',
                  commodities: ['Rice', 'Spices', 'Coffee'],
                  trend: 'neutral'
                },
                {
                  region: 'East India',
                  status: 'Active',
                  commodities: ['Rice', 'Jute', 'Pulses'],
                  trend: 'positive'
                }
              ].map((region) => (
                <div key={region.region} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <h5 className="font-semibold text-gray-800">{region.region}</h5>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      region.status === 'Very Active' ? 'bg-green-100 text-green-800' :
                      region.status === 'Active' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {region.status}
                    </span>
                  </div>
                  <div className="mb-2">
                    <p className="text-sm text-gray-600 mb-1">Key Commodities:</p>
                    <div className="flex flex-wrap gap-1">
                      {region.commodities.map((commodity) => (
                        <span key={commodity} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                          {commodity}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center">
                    <span className="text-sm text-gray-600 mr-2">Trend:</span>
                    <span className={`text-sm font-medium ${
                      region.trend === 'positive' ? 'text-green-600' :
                      region.trend === 'negative' ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {region.trend === 'positive' ? '↗ Positive' :
                       region.trend === 'negative' ? '↘ Negative' : '→ Neutral'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">Download Reports</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Daily Market Report', type: 'PDF', size: '2.3 MB' },
              { title: 'Weekly Analysis', type: 'PDF', size: '4.1 MB' },
              { title: 'Monthly Outlook', type: 'PDF', size: '6.8 MB' },
              { title: 'Annual Review', type: 'PDF', size: '12.5 MB' },
              { title: 'Commodity Database', type: 'Excel', size: '8.2 MB' },
              { title: 'Price History', type: 'CSV', size: '15.3 MB' },
              { title: 'Market Intelligence', type: 'PDF', size: '3.7 MB' },
              { title: 'Export Statistics', type: 'Excel', size: '5.9 MB' }
            ].map((report) => (
              <div key={report.title} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center mr-3">
                    <span className="text-blue-600 text-xs font-bold">{report.type}</span>
                  </div>
                  <div>
                    <h5 className="font-medium text-gray-800 text-sm">{report.title}</h5>
                    <p className="text-xs text-gray-500">{report.size}</p>
                  </div>
                </div>
                <button className="w-full px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}