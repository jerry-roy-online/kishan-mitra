import React from 'react';

export default function QnAPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Q&A Community</h1>
          <p className="text-lg text-gray-600">Get your farming questions answered by experts and fellow farmers</p>
        </div>

        <div className="mb-8">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search questions or ask your own..."
                className="w-full px-4 py-4 pl-12 pr-32 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <div className="absolute left-4 top-4 text-gray-400">
                🔍
              </div>
              <button className="absolute right-2 top-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                Ask Question
              </button>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex flex-wrap gap-2 justify-center">
            {[
              'All Questions', 'Answered', 'Unanswered', 'Popular', 'Recent',
              'Crops', 'Machinery', 'Weather', 'Market', 'Schemes', 'Diseases'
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Recent Questions</h2>
              
              <div className="space-y-6">
                {[
                  {
                    question: 'What is the ideal spacing for mango plantation in high-density orchards?',
                    author: 'Vikram Singh',
                    location: 'Maharashtra',
                    time: '2 hours ago',
                    answers: 3,
                    views: 89,
                    votes: 12,
                    tags: ['Mango', 'Plantation', 'Spacing'],
                    category: 'Crops',
                    status: 'answered',
                    bestAnswer: true
                  },
                  {
                    question: 'How to identify and treat bacterial blight in pomegranate?',
                    author: 'Ramesh Kumar',
                    location: 'Karnataka',
                    time: '4 hours ago',
                    answers: 2,
                    views: 67,
                    votes: 8,
                    tags: ['Pomegranate', 'Bacterial Blight', 'Treatment'],
                    category: 'Diseases',
                    status: 'answered',
                    bestAnswer: false
                  },
                  {
                    question: 'Which drip irrigation system is best for sugarcane cultivation?',
                    author: 'Suresh Patel',
                    location: 'Gujarat',
                    time: '6 hours ago',
                    answers: 0,
                    views: 45,
                    votes: 5,
                    tags: ['Sugarcane', 'Drip Irrigation', 'Water Management'],
                    category: 'Machinery',
                    status: 'unanswered',
                    bestAnswer: false
                  }
                ].map((item, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          item.status === 'answered'
                            ? 'bg-green-100 text-green-800'
                            : item.status === 'unanswered'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {item.status === 'answered' ? '✓ Answered' : item.status === 'unanswered' ? '❓ Unanswered' : '⚠ Partial'}
                        </span>
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                          {item.category}
                        </span>
                        {item.bestAnswer && (
                          <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                            ⭐ Best Answer
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="font-semibold text-gray-800 mb-2 hover:text-green-600 cursor-pointer">
                      {item.question}
                    </h3>

                    <div className="flex items-center text-sm text-gray-500 mb-3">
                      <span className="mr-3">👤 {item.author}</span>
                      <span className="mr-3">📍 {item.location}</span>
                      <span>🕒 {item.time}</span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.tags.map((tag, tagIndex) => (
                        <span key={tagIndex} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center">
                          <span className="mr-1">👍</span>
                          {item.votes} votes
                        </span>
                        <span className="flex items-center">
                          <span className="mr-1">💬</span>
                          {item.answers} answers
                        </span>
                        <span className="flex items-center">
                          <span className="mr-1">👁️</span>
                          {item.views} views
                        </span>
                      </div>
                      <button className="text-green-600 hover:text-green-700 font-medium">
                        {item.status === 'answered' ? 'View Answers' : 'Answer Question'} →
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
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Ask Your Question</h3>
              <div className="space-y-4">
                <textarea
                  placeholder="Type your farming question here..."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  rows={4}
                />
                <select className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent">
                  <option>Select Category</option>
                  <option>Crops</option>
                  <option>Machinery</option>
                  <option>Weather</option>
                  <option>Market</option>
                  <option>Schemes</option>
                  <option>Diseases</option>
                  <option>Soil</option>
                  <option>Water Management</option>
                </select>
                <input
                  type="text"
                  placeholder="Add tags (comma separated)"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <button className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium">
                  Post Question
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Top Answerers</h3>
              <div className="space-y-3">
                {[
                  { name: 'Dr. Ramesh Kumar', expertise: 'Crop Scientist', answers: 567, badge: '🏆' },
                  { name: 'Suresh Patel', expertise: 'Farm Mechanization', answers: 432, badge: '🥈' },
                  { name: 'Anita Sharma', expertise: 'Organic Farming', answers: 389, badge: '🥉' },
                  { name: 'Rajesh Singh', expertise: 'Soil Expert', answers: 345, badge: '⭐' },
                  { name: 'Priya Verma', expertise: 'Horticulture', answers: 298, badge: '⭐' }
                ].map((expert, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl">{expert.badge}</div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-800 text-sm">{expert.name}</h4>
                      <p className="text-xs text-gray-500">{expert.expertise}</p>
                      <p className="text-xs text-green-600">{expert.answers} answers</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg shadow-md p-6 text-white">
              <h3 className="text-lg font-semibold mb-4">Become an Expert</h3>
              <p className="text-sm mb-4">Share your knowledge and help fellow farmers</p>
              <button className="w-full px-4 py-2 bg-white text-green-600 rounded-lg hover:bg-gray-100 transition-colors font-medium">
                Join as Expert
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}