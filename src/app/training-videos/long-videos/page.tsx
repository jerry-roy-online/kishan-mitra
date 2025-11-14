import React from 'react';

export default function LongVideosPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Detailed Training Videos</h1>
          <p className="text-lg text-gray-600">Comprehensive farming tutorials and in-depth guides</p>
        </div>

        <div className="mb-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {[
              'All Videos', 'Complete Courses', 'Seasonal Guides', 'Crop Management', 'Farm Setup',
              'Business Planning', 'Advanced Techniques', 'Technology', 'Marketing', 'Government Schemes'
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {[
            {
              title: 'Complete Rice Cultivation Course',
              description: 'From seed selection to harvest - A comprehensive 2-hour course covering all aspects of rice farming including modern techniques, pest management, and profit maximization.',
              duration: '2:15:30',
              views: '45.2K',
              likes: '3.2K',
              author: 'Dr. Rajesh Kumar',
              category: 'Complete Courses',
              episodes: 12,
              level: 'Beginner to Advanced',
              featured: true,
              progress: 0
            },
            {
              title: 'Organic Farming Masterclass',
              description: 'Learn sustainable farming practices, composting techniques, natural pest control, and certification processes in this comprehensive 3-part series.',
              duration: '3:45:20',
              views: '38.7K',
              likes: '2.8K',
              author: 'Organic Farming Institute',
              category: 'Complete Courses',
              episodes: 18,
              level: 'Intermediate',
              featured: true,
              progress: 0
            },
            {
              title: 'Modern Greenhouse Setup Guide',
              description: 'Step-by-step guide to setting up a profitable greenhouse farm including structure selection, climate control, crop planning, and cost analysis.',
              duration: '1:52:45',
              views: '28.9K',
              likes: '1.9K',
              author: 'Greenhouse Expert Team',
              category: 'Farm Setup',
              episodes: 8,
              level: 'Intermediate',
              featured: false,
              progress: 0
            },
            {
              title: 'Farm Business Planning 2024',
              description: 'Complete business planning guide for farmers including market analysis, financial planning, government schemes, and profit optimization strategies.',
              duration: '2:30:15',
              views: '31.4K',
              likes: '2.1K',
              author: 'Agri Business Consultants',
              category: 'Business Planning',
              episodes: 15,
              level: 'Advanced',
              featured: false,
              progress: 0
            }
          ].map((video, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <div className="bg-gradient-to-br from-green-500 to-blue-600 h-64 flex items-center justify-center text-8xl">
                  🎥
                </div>
                <div className="absolute top-4 right-4 bg-black bg-opacity-75 text-white text-sm px-3 py-2 rounded">
                  {video.duration}
                </div>
                {video.featured && (
                  <div className="absolute top-4 left-4 bg-yellow-500 text-white text-sm px-3 py-2 rounded">
                    ⭐ Featured Course
                  </div>
                )}
                <div className="absolute bottom-4 right-4 bg-green-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-green-700 cursor-pointer">
                  ▶️ Watch Now
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                    {video.category}
                  </span>
                  <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                    {video.level}
                  </span>
                </div>
                <h3 className="font-bold text-xl text-gray-800 mb-3">{video.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{video.description}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span className="flex items-center">
                    <span className="mr-1">👤</span>
                    {video.author}
                  </span>
                  <span className="flex items-center">
                    <span className="mr-1">📺</span>
                    {video.episodes} episodes
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span className="flex items-center">
                    <span className="mr-1">👁️</span>
                    {video.views}
                  </span>
                  <span className="flex items-center">
                    <span className="mr-1">👍</span>
                    {video.likes}
                  </span>
                </div>

                <div className="border-t pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Course Progress</span>
                    <span className="text-sm text-gray-600">0%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{width: '0%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Popular Series</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Kharif Season Guide',
                episodes: 10,
                duration: '5.5 hours',
                views: '67K',
                emoji: '🌾',
                description: 'Complete guide for Kharif crops'
              },
              {
                title: 'Rabi Crop Management',
                episodes: 8,
                duration: '4.2 hours',
                views: '54K',
                emoji: '🌱',
                description: 'Advanced techniques for Rabi season'
              },
              {
                title: 'Horticulture Basics',
                episodes: 15,
                duration: '8.1 hours',
                views: '43K',
                emoji: '🍎',
                description: 'Fruit and vegetable farming'
              }
            ].map((series, index) => (
              <div key={index} className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
                <div className="text-4xl mb-3">{series.emoji}</div>
                <h3 className="font-semibold text-gray-800 mb-2">{series.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{series.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>📺 {series.episodes} episodes</span>
                  <span>⏱️ {series.duration}</span>
                </div>
                <div className="text-xs text-gray-500 mt-2">👁️ {series.views} views</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Learning Paths</h3>
            <div className="space-y-4">
              {[
                {
                  title: 'Beginner Farmer',
                  courses: 8,
                  duration: '15 hours',
                  progress: 0,
                  icon: '🌱'
                },
                {
                  title: 'Advanced Techniques',
                  courses: 12,
                  duration: '25 hours',
                  progress: 0,
                  icon: '🚀'
                },
                {
                  title: 'Organic Farming Expert',
                  courses: 10,
                  duration: '20 hours',
                  progress: 0,
                  icon: '🌿'
                }
              ].map((path, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors">
                  <div className="text-2xl">{path.icon}</div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800">{path.title}</h4>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                      <span>📚 {path.courses} courses</span>
                      <span>⏱️ {path.duration}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600 mb-1">{path.progress}%</div>
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{width: `${path.progress}%`}}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">New Releases</h3>
            <div className="space-y-4">
              {[
                {
                  title: 'AI in Agriculture 2024',
                  duration: '1:30:45',
                  releaseDate: '2 days ago',
                  views: '5.2K',
                  icon: '🤖'
                },
                {
                  title: 'Climate Smart Farming',
                  duration: '2:15:20',
                  releaseDate: '5 days ago',
                  views: '8.7K',
                  icon: '🌍'
                },
                {
                  title: 'Precision Agriculture',
                  duration: '1:45:30',
                  releaseDate: '1 week ago',
                  views: '12.3K',
                  icon: '🎯'
                }
              ].map((release, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors">
                  <div className="text-2xl">{release.icon}</div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800">{release.title}</h4>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                      <span>🕒 {release.duration}</span>
                      <span>📅 {release.releaseDate}</span>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500">
                    👁️ {release.views}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg shadow-md p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Start Your Learning Journey</h2>
          <p className="text-lg mb-6">Access premium courses and become a farming expert</p>
          <div className="flex justify-center space-x-4">
            <button className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Browse Free Courses
            </button>
            <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors">
              Premium Membership
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}