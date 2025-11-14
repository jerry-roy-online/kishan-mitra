import React from 'react';

export default function SuccessStoriesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Success Stories</h1>
          <p className="text-lg text-gray-600">Inspiring stories of farmers who transformed their agricultural practices</p>
        </div>

        <div className="mb-8">
          <div className="flex flex-wrap gap-4 justify-center mb-6">
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              All Stories
            </button>
            <button className="px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Crop Success
            </button>
            <button className="px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Technology Adoption
            </button>
            <button className="px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Organic Farming
            </button>
            <button className="px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Government Schemes
            </button>
            <button className="px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Export Success
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="space-y-8">
              {[
                {
                  title: 'From 2 Acres to 50 Acres: Ramesh\'s Organic Farming Journey',
                  author: 'Ramesh Kumar',
                  location: 'Punjab',
                  category: 'Organic Farming',
                  readTime: '5 min read',
                  image: '🌾',
                  featured: true,
                  views: 2341,
                  likes: 156,
                  summary: 'How Ramesh transformed his small farm into a successful organic farming enterprise, increasing his income by 300% and inspiring hundreds of other farmers.',
                  achievements: [
                    'Increased farm size from 2 to 50 acres',
                    '300% income growth in 5 years',
                    'Export contracts to Europe',
                    'Trained 500+ farmers in organic practices'
                  ],
                  crops: ['Wheat', 'Basmati Rice', 'Vegetables']
                },
                {
                  title: 'Smart Irrigation Saves 40% Water: Priya\'s Success Story',
                  author: 'Priya Sharma',
                  location: 'Rajasthan',
                  category: 'Technology Adoption',
                  readTime: '4 min read',
                  image: '💧',
                  featured: false,
                  views: 1876,
                  likes: 123,
                  summary: 'Priya implemented smart drip irrigation and sensor-based farming, reducing water consumption by 40% while increasing crop yields by 25%.',
                  achievements: [
                    '40% water savings annually',
                    '25% increase in crop yields',
                    'Government award for water conservation',
                    'ROI achieved in 2 years'
                  ],
                  crops: ['Cotton', 'Mustard', 'Cumin']
                },
                {
                  title: 'Export Success: How Anita Built a ₹1 Crore Spice Business',
                  author: 'Anita Verma',
                  location: 'Kerala',
                  category: 'Export Success',
                  readTime: '6 min read',
                  image: '🌶️',
                  featured: true,
                  views: 3124,
                  likes: 201,
                  summary: 'Anita started with 5 acres of spice cultivation and built a ₹1 crore export business supplying organic spices to international markets.',
                  achievements: [
                    '₹1 crore annual turnover',
                    'Export to 12 countries',
                    'Organic certification for 50+ products',
                    'Employment for 200+ women'
                  ],
                  crops: ['Black Pepper', 'Cardamom', 'Cinnamon', 'Turmeric']
                }
              ].map((story, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        {story.featured && (
                          <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                            ⭐ Featured
                          </span>
                        )}
                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                          {story.category}
                        </span>
                        <span className="text-xs text-gray-500">{story.readTime}</span>
                      </div>
                      <div className="text-3xl">{story.image}</div>
                    </div>

                    <h2 className="text-xl font-semibold text-gray-800 mb-3 hover:text-green-600 cursor-pointer">
                      {story.title}
                    </h2>

                    <div className="flex items-center text-sm text-gray-500 mb-3">
                      <span className="mr-3">👤 {story.author}</span>
                      <span className="mr-3">📍 {story.location}</span>
                      <span className="mr-3">👁️ {story.views.toLocaleString()} views</span>
                      <span>❤️ {story.likes} likes</span>
                    </div>

                    <p className="text-gray-600 mb-4">{story.summary}</p>

                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-800 mb-2">Key Achievements:</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {story.achievements.map((achievement, idx) => (
                          <div key={idx} className="flex items-center text-sm text-gray-600">
                            <span className="text-green-600 mr-2">✓</span>
                            {achievement}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-800 mb-2">Crops/Products:</h4>
                      <div className="flex flex-wrap gap-2">
                        {story.crops.map((crop, idx) => (
                          <span key={idx} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                            {crop}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <button className="text-green-600 hover:text-green-700 font-medium">
                        Read Full Story →
                      </button>
                      <div className="flex items-center space-x-2">
                        <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 transition-colors">
                          Share
                        </button>
                        <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 transition-colors">
                          Save
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Submit Your Story</h3>
              <p className="text-sm text-gray-600 mb-4">Share your farming success story and inspire others!</p>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <input
                  type="text"
                  placeholder="Location (Village, District, State)"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <select className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent">
                  <option>Select Category</option>
                  <option>Organic Farming</option>
                  <option>Technology Adoption</option>
                  <option>Crop Success</option>
                  <option>Government Schemes</option>
                  <option>Export Success</option>
                  <option>Diversification</option>
                  <option>Water Management</option>
                </select>
                <textarea
                  placeholder="Brief summary of your success story..."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  rows={4}
                />
                <button className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium">
                  Submit Story
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Most Popular Stories</h3>
              <div className="space-y-3">
                {[
                  { title: 'Zero Budget Natural Farming Success', views: 4567, likes: 234 },
                  { title: 'From Debt to Profit: Dairy Farming Story', views: 3890, likes: 198 },
                  { title: 'Smart Greenhouse Revolution', views: 3234, likes: 167 },
                  { title: 'Organic Spice Export to Europe', views: 2987, likes: 145 },
                  { title: 'Solar Pump Irrigation Success', views: 2654, likes: 123 }
                ].map((story, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                    <h4 className="font-medium text-gray-800 text-sm mb-2">{story.title}</h4>
                    <div className="flex items-center text-xs text-gray-500 space-x-3">
                      <span>👁️ {story.views.toLocaleString()}</span>
                      <span>❤️ {story.likes}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Success Metrics</h3>
              <div className="space-y-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">500+</div>
                  <div className="text-sm text-gray-600">Success Stories</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">50,000+</div>
                  <div className="text-sm text-gray-600">Farmers Inspired</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">₹100Cr+</div>
                  <div className="text-sm text-gray-600">Additional Income Generated</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Story Categories</h3>
              <div className="space-y-2">
                {[
                  { category: 'Organic Farming', count: 156, icon: '🌱' },
                  { category: 'Technology Adoption', count: 134, icon: '🔬' },
                  { category: 'Export Success', count: 89, icon: '🌍' },
                  { category: 'Crop Innovation', count: 78, icon: '🌾' },
                  { category: 'Government Schemes', count: 67, icon: '🏛️' },
                  { category: 'Water Management', count: 45, icon: '💧' }
                ].map((cat, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                    <div className="flex items-center">
                      <span className="text-xl mr-3">{cat.icon}</span>
                      <span className="font-medium text-gray-800 text-sm">{cat.category}</span>
                    </div>
                    <span className="text-sm text-gray-500">{cat.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg shadow-md p-6 text-white">
              <h3 className="text-lg font-semibold mb-4">Get Featured</h3>
              <p className="text-sm mb-4">Have an inspiring story? Get featured on our homepage and reach thousands of farmers!</p>
              <button className="w-full px-4 py-2 bg-white text-green-600 rounded-lg hover:bg-gray-100 transition-colors font-medium">
                Apply for Feature
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}