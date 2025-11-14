import React from 'react';

export default function ShortVideosPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Short Farming Videos</h1>
          <p className="text-lg text-gray-600">Quick tips and tricks for modern farming in under 5 minutes</p>
        </div>

        <div className="mb-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {[
              'All Videos', 'Crop Care', 'Soil Management', 'Pest Control', 'Irrigation',
              'Machinery', 'Weather Tips', 'Organic Farming', 'Greenhouse', 'Livestock'
            ].map((category, index) => (
              <button
                key={index}
                className={`px-4 py-2 rounded-full text-sm transition-colors ${
                  index === 0
                    ? 'bg-green-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          {[
            {
              title: '5 Quick Tips for Tomato Planting',
              thumbnail: '🍅',
              duration: '3:45',
              views: '12.5K',
              likes: '892',
              author: 'Krishi Expert',
              category: 'Crop Care',
              featured: true
            },
            {
              title: 'Soil pH Testing Made Simple',
              thumbnail: '🧪',
              duration: '4:12',
              views: '8.7K',
              likes: '654',
              author: 'Dr. Sharma',
              category: 'Soil Management',
              featured: false
            },
            {
              title: 'Natural Pest Control Methods',
              thumbnail: '🐛',
              duration: '2:58',
              views: '15.2K',
              likes: '1.2K',
              author: 'Organic Guru',
              category: 'Pest Control',
              featured: true
            },
            {
              title: 'Drip Irrigation Setup Guide',
              thumbnail: '💧',
              duration: '4:30',
              views: '9.8K',
              likes: '743',
              author: 'Water Wise',
              category: 'Irrigation',
              featured: false
            },
            {
              title: 'Tractor Maintenance Basics',
              thumbnail: '🚜',
              duration: '5:02',
              views: '6.4K',
              likes: '521',
              author: 'Mechanic Bhai',
              category: 'Machinery',
              featured: false
            },
            {
              title: 'Weather Forecasting for Farmers',
              thumbnail: '🌤️',
              duration: '3:15',
              views: '11.3K',
              likes: '967',
              author: 'Weather Pro',
              category: 'Weather Tips',
              featured: false
            },
            {
              title: 'Composting at Home',
              thumbnail: '🌱',
              duration: '4:45',
              views: '7.9K',
              likes: '634',
              author: 'Green Earth',
              category: 'Organic Farming',
              featured: false
            },
            {
              title: 'Greenhouse Temperature Control',
              thumbnail: '🏠',
              duration: '3:52',
              views: '5.6K',
              likes: '432',
              author: 'Greenhouse Pro',
              category: 'Greenhouse',
              featured: false
            }
          ].map((video, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <div className="bg-gradient-to-br from-green-400 to-blue-500 h-48 flex items-center justify-center text-6xl">
                  {video.thumbnail}
                </div>
                <div className="absolute top-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                  {video.duration}
                </div>
                {video.featured && (
                  <div className="absolute top-2 left-2 bg-yellow-500 text-white text-xs px-2 py-1 rounded">
                    ⭐ Featured
                  </div>
                )}
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                  ▶️ Play
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">{video.title}</h3>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
                  <span className="flex items-center">
                    <span className="mr-1">👤</span>
                    {video.author}
                  </span>
                  <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                    {video.category}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span className="flex items-center">
                    <span className="mr-1">👁️</span>
                    {video.views}
                  </span>
                  <span className="flex items-center">
                    <span className="mr-1">👍</span>
                    {video.likes}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Trending Now</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: 'Monsoon Farming Tips - 2024',
                description: 'Essential tips for farming during monsoon season',
                views: '25.8K',
                trend: '+15%',
                emoji: '🌧️'
              },
              {
                title: 'Organic Fertilizer DIY',
                description: 'Make your own organic fertilizer at home',
                views: '18.9K',
                trend: '+12%',
                emoji: '🌿'
              }
            ].map((trending, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
                <div className="text-4xl">{trending.emoji}</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 mb-1">{trending.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{trending.description}</p>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-gray-500">👁️ {trending.views}</span>
                    <span className="text-green-600 font-medium">📈 {trending.trend}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg shadow-md p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Want to Share Your Knowledge?</h2>
          <p className="text-lg mb-6">Create and upload your own farming videos to help the community</p>
          <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Upload Video
          </button>
        </div>
      </div>
    </div>
  );
}