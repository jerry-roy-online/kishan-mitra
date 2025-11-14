import React from 'react';

export default function VideosPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Farming Videos</h1>
          <p className="text-lg text-gray-600">Learn from our collection of farming videos</p>
        </div>

        <div className="mb-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {[
              'All Videos', 'Crop Cultivation', 'Soil Preparation', 'Seed Sowing', 'Irrigation',
              'Fertilization', 'Pest Management', 'Harvesting', 'Post-Harvest', 'Storage'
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {[
            {
              title: 'Complete Wheat Farming Guide',
              description: 'Learn everything about wheat cultivation from land preparation to harvest',
              duration: '45 min',
              views: '2.3K',
              likes: '1.2K',
              author: 'John Doe',
              category: 'Crop Cultivation',
              featured: true
            },
            {
              title: 'Tomato Greenhouse Cultivation',
              description: 'Master greenhouse tomato farming with climate control and hydroponics',
              duration: '1.2 hours',
              views: '1.8K',
              likes: '980',
              author: 'Jane Smith',
              category: 'Crop Cultivation',
              featured: true
            },
            {
              title: 'Organic Compost Making',
              description: 'Create nutrient-rich compost using farm waste and organic materials',
              duration: '30 min',
              views: '3.1K',
              likes: '2.5K',
              author: 'Peter Jones',
              category: 'Soil Preparation',
              featured: false
            },
            {
              title: 'Drip Irrigation Installation',
              description: 'Step-by-step guide to install efficient drip irrigation system',
              duration: '55 min',
              views: '2.7K',
              likes: '1.8K',
              author: 'Mary Johnson',
              category: 'Irrigation',
              featured: false
            },
            {
              title: 'Pest Identification & Control',
              description: 'Identify common pests and learn integrated pest management techniques',
              duration: '40 min',
              views: '1.9K',
              likes: '1.1K',
              author: 'David Williams',
              category: 'Pest Management',
              featured: false
            },
            {
              title: 'Soil Testing & Analysis',
              description: 'Learn professional soil testing methods and interpretation of results',
              duration: '35 min',
              views: '1.5K',
              likes: '800',
              author: 'Sarah Brown',
              category: 'Soil Preparation',
              featured: false
            }
          ].map((video, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <div className="bg-gradient-to-br from-green-400 to-blue-500 h-48 flex items-center justify-center text-6xl">
                  ▶️
                </div>
                {video.featured && (
                  <div className="absolute top-4 left-4 bg-yellow-500 text-white text-sm px-3 py-1 rounded">
                    ⭐ Featured
                  </div>
                )}
                <div className="absolute top-4 right-4 bg-black bg-opacity-75 text-white text-sm px-3 py-1 rounded">
                  {video.duration}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-gray-800 mb-2">{video.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{video.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span className="flex items-center">
                    <span className="mr-1">👁️</span>
                    {video.views}
                  </span>
                  <span className="flex items-center">
                    <span className="mr-1">👍</span>
                    {video.likes}
                  </span>
                  <span className="flex items-center">
                    <span className="mr-1">👤</span>
                    {video.author}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}