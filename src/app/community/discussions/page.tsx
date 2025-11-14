import React from 'react';

export default function DiscussionsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Community Discussions</h1>
          <p className="text-lg text-gray-600">Connect with fellow farmers, share experiences, and get expert advice</p>
        </div>

        <div className="mb-8">
          <div className="flex flex-wrap gap-4 justify-center mb-6">
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              All Discussions
            </button>
            <button className="px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Crop Management
            </button>
            <button className="px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Machinery
            </button>
            <button className="px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Market Trends
            </button>
            <button className="px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Government Schemes
            </button>
            <button className="px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Weather
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Recent Discussions</h2>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  Start New Discussion
                </button>
              </div>

              <div className="space-y-6">
                {[
                  {
                    title: 'Best practices for cotton cultivation in drought conditions?',
                    author: 'Rajesh Kumar',
                    location: 'Punjab',
                    replies: 23,
                    views: 156,
                    lastReply: '2 hours ago',
                    tags: ['Cotton', 'Drought', 'Irrigation'],
                    category: 'Crop Management',
                    featured: true
                  },
                  {
                    title: 'Which tractor brand is most reliable for 50-acre farm?',
                    author: 'Suresh Patel',
                    location: 'Gujarat',
                    replies: 45,
                    views: 289,
                    lastReply: '4 hours ago',
                    tags: ['Tractor', 'Machinery', 'Brands'],
                    category: 'Machinery',
                    featured: false
                  },
                  {
                    title: 'Government subsidy for drip irrigation system - Need guidance',
                    author: 'Anita Sharma',
                    location: 'Maharashtra',
                    replies: 18,
                    views: 134,
                    lastReply: '6 hours ago',
                    tags: ['Subsidy', 'Drip Irrigation', 'Government'],
                    category: 'Government Schemes',
                    featured: false
                  },
                  {
                    title: 'Tomato prices dropping - Should I store or sell immediately?',
                    author: 'Ramesh Reddy',
                    location: 'Andhra Pradesh',
                    replies: 31,
                    views: 198,
                    lastReply: '8 hours ago',
                    tags: ['Tomato', 'Prices', 'Storage'],
                    category: 'Market Trends',
                    featured: true
                  },
                  {
                    title: 'Organic farming certification process - Step by step guide',
                    author: 'Priya Singh',
                    location: 'Uttar Pradesh',
                    replies: 27,
                    views: 167,
                    lastReply: '12 hours ago',
                    tags: ['Organic', 'Certification', 'Process'],
                    category: 'Crop Management',
                    featured: false
                  },
                  {
                    title: 'Unseasonal rainfall affecting wheat crop - Emergency measures?',
                    author: 'Amit Kumar',
                    location: 'Haryana',
                    replies: 19,
                    views: 142,
                    lastReply: '1 day ago',
                    tags: ['Wheat', 'Rainfall', 'Emergency'],
                    category: 'Weather',
                    featured: false
                  }
                ].map((discussion, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          {discussion.featured && (
                            <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full mr-2">
                              ⭐ Featured
                            </span>
                          )}
                          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                            {discussion.category}
                          </span>
                        </div>
                        <h3 className="font-semibold text-gray-800 mb-2 hover:text-green-600 cursor-pointer">
                          {discussion.title}
                        </h3>
                        <div className="flex items-center text-sm text-gray-500 mb-2">
                          <span className="mr-3">👤 {discussion.author}</span>
                          <span className="mr-3">📍 {discussion.location}</span>
                          <span>🕒 {discussion.lastReply}</span>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {discussion.tags.map((tag, tagIndex) => (
                            <span key={tagIndex} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-4">
                        <span>💬 {discussion.replies} replies</span>
                        <span>👁️ {discussion.views} views</span>
                      </div>
                      <button className="text-green-600 hover:text-green-700 font-medium">
                        Join Discussion →
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center mt-8">
                <div className="flex space-x-2">
                  <button className="px-3 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors">
                    ←
                  </button>
                  <button className="px-3 py-2 bg-green-600 text-white rounded">
                    1
                  </button>
                  <button className="px-3 py-2 bg-white text-gray-700 border border-gray-300 rounded hover:bg-gray-50 transition-colors">
                    2
                  </button>
                  <button className="px-3 py-2 bg-white text-gray-700 border border-gray-300 rounded hover:bg-gray-50 transition-colors">
                    3
                  </button>
                  <button className="px-3 py-2 bg-white text-gray-700 border border-gray-300 rounded hover:bg-gray-50 transition-colors">
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Trending Topics</h3>
              <div className="space-y-3">
                {[
                  { topic: 'Monsoon Preparation 2024', posts: 156 },
                  { topic: 'MSP Price Updates', posts: 134 },
                  { topic: 'Organic Certification', posts: 89 },
                  { topic: 'Farm Mechanization', posts: 78 },
                  { topic: 'Soil Health Management', posts: 67 },
                  { topic: 'Crop Insurance Claims', posts: 54 }
                ].map((item, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                    <span className="text-sm font-medium text-gray-800">{item.topic}</span>
                    <span className="text-xs text-gray-500">{item.posts} posts</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Top Contributors</h3>
              <div className="space-y-3">
                {[
                  { name: 'Dr. Ramesh Kumar', expertise: 'Crop Scientist', posts: 234, badge: '🏆' },
                  { name: 'Suresh Patel', expertise: 'Farm Mechanization', posts: 189, badge: '🥈' },
                  { name: 'Anita Sharma', expertise: 'Organic Farming', posts: 167, badge: '🥉' },
                  { name: 'Rajesh Singh', expertise: 'Soil Expert', posts: 145, badge: '⭐' },
                  { name: 'Priya Verma', expertise: 'Horticulture', posts: 123, badge: '⭐' }
                ].map((user, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl">{user.badge}</div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-800 text-sm">{user.name}</h4>
                      <p className="text-xs text-gray-500">{user.expertise}</p>
                      <p className="text-xs text-gray-400">{user.posts} posts</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Discussion Guidelines</h3>
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>Be respectful and constructive</span>
                </div>
                <div className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>Share your real experiences</span>
                </div>
                <div className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>Provide accurate information</span>
                </div>
                <div className="flex items-start">
                  <span className="text-red-600 mr-2">✗</span>
                  <span>No spam or promotional content</span>
                </div>
                <div className="flex items-start">
                  <span className="text-red-600 mr-2">✗</span>
                  <span>No personal attacks or harassment</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg shadow-md p-6 text-white">
              <h3 className="text-lg font-semibold mb-4">Ask the Expert</h3>
              <p className="text-sm mb-4">Get personalized advice from agricultural experts</p>
              <button className="w-full px-4 py-2 bg-white text-green-600 rounded-lg hover:bg-gray-100 transition-colors font-medium">
                Post Your Question
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}