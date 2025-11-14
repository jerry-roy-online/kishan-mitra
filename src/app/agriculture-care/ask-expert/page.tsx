import React from 'react';

export default function AskExpertPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Ask Expert</h1>
          <p className="text-lg text-gray-600">Get professional advice from agricultural specialists</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Ask Your Question</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                    <option>Select Category</option>
                    <option>Crop Production</option>
                    <option>Plant Protection</option>
                    <option>Soil Management</option>
                    <option>Irrigation</option>
                    <option>Livestock Management</option>
                    <option>Animal Health</option>
                    <option>Farm Machinery</option>
                    <option>Marketing</option>
                    <option>Government Schemes</option>
                    <option>Climate & Weather</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Question Title</label>
                  <input 
                    type="text" 
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Brief title of your question"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Detailed Question</label>
                  <textarea 
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                    rows={6}
                    placeholder="Provide detailed information about your question. Include relevant details like crop type, location, symptoms, etc."
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                    <input 
                      type="text" 
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="City, State"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Urgency</label>
                    <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                      <option>Normal</option>
                      <option>Moderate</option>
                      <option>High</option>
                      <option>Emergency</option>
                    </select>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 text-green-600 focus:ring-green-500" />
                    <span className="ml-2 text-sm text-gray-700">Include photos</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 text-green-600 focus:ring-green-500" />
                    <span className="ml-2 text-sm text-gray-700">Make it public</span>
                  </label>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  Submit Question
                </button>
              </form>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Questions</h3>
              <div className="space-y-4">
                {[
                  {
                    id: 1,
                    title: 'My tomato plants are turning yellow and wilting',
                    category: 'Crop Production',
                    user: 'Ramesh Kumar',
                    location: 'Pune, Maharashtra',
                    time: '2 hours ago',
                    answers: 3,
                    views: 45,
                    status: 'answered',
                    expert: 'Dr. Priya Sharma'
                  },
                  {
                    id: 2,
                    title: 'Which fertilizer is best for paddy during flowering stage?',
                    category: 'Soil Management',
                    user: 'Suresh Patel',
                    location: 'Ahmedabad, Gujarat',
                    time: '4 hours ago',
                    answers: 2,
                    views: 32,
                    status: 'pending',
                    expert: null
                  },
                  {
                    id: 3,
                    title: 'My cow is not eating properly and has loose motion',
                    category: 'Animal Health',
                    user: 'Vijay Singh',
                    location: 'Jaipur, Rajasthan',
                    time: '6 hours ago',
                    answers: 1,
                    views: 28,
                    status: 'answered',
                    expert: 'Dr. Anil Verma'
                  },
                  {
                    id: 4,
                    title: 'How to control aphids in organic farming?',
                    category: 'Plant Protection',
                    user: 'Meena Devi',
                    location: 'Bangalore, Karnataka',
                    time: '1 day ago',
                    answers: 5,
                    views: 78,
                    status: 'answered',
                    expert: 'Dr. Rajesh Kumar'
                  },
                  {
                    id: 5,
                    title: 'Government subsidy for drip irrigation system',
                    category: 'Government Schemes',
                    user: 'Arjun Reddy',
                    location: 'Hyderabad, Telangana',
                    time: '2 days ago',
                    answers: 2,
                    views: 156,
                    status: 'answered',
                    expert: 'Shri. Sanjay Gupta'
                  }
                ].map((question) => (
                  <div key={question.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-800 mb-1">{question.title}</h4>
                        <div className="flex items-center space-x-3 text-sm text-gray-600 mb-2">
                          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                            {question.category}
                          </span>
                          <span>by {question.user}</span>
                          <span>{question.location}</span>
                          <span>{question.time}</span>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="flex items-center">
                            <span className="text-blue-600 mr-1">💬</span>
                            {question.answers} answers
                          </span>
                          <span className="flex items-center">
                            <span className="text-green-600 mr-1">👁</span>
                            {question.views} views
                          </span>
                          {question.status === 'answered' && question.expert && (
                            <span className="flex items-center text-green-600 font-medium">
                              <span className="mr-1">✅</span>
                              Answered by {question.expert}
                            </span>
                          )}
                          {question.status === 'pending' && (
                            <span className="flex items-center text-yellow-600 font-medium">
                              <span className="mr-1">⏳</span>
                              Pending expert response
                            </span>
                          )}
                        </div>
                      </div>
                      <button className="px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors text-sm">
                        View
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center mt-6">
                <button className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  View All Questions
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Available Experts</h3>
              <div className="space-y-4">
                {[
                  {
                    name: 'Dr. Priya Sharma',
                    specialty: 'Crop Production & Management',
                    experience: '15 years',
                    rating: 4.8,
                    answered: 234,
                    online: true,
                    avatar: '👩‍🔬'
                  },
                  {
                    name: 'Dr. Anil Verma',
                    specialty: 'Animal Health & Nutrition',
                    experience: '12 years',
                    rating: 4.9,
                    answered: 189,
                    online: true,
                    avatar: '👨‍⚕️'
                  },
                  {
                    name: 'Dr. Rajesh Kumar',
                    specialty: 'Plant Protection & IPM',
                    experience: '18 years',
                    rating: 4.7,
                    answered: 312,
                    online: false,
                    avatar: '👨‍🌾'
                  },
                  {
                    name: 'Shri. Sanjay Gupta',
                    specialty: 'Government Schemes & Subsidies',
                    experience: '20 years',
                    rating: 4.6,
                    answered: 156,
                    online: true,
                    avatar: '👨‍💼'
                  },
                  {
                    name: 'Dr. Meena Patel',
                    specialty: 'Soil Science & Fertility',
                    experience: '14 years',
                    rating: 4.8,
                    answered: 278,
                    online: true,
                    avatar: '👩‍🔬'
                  }
                ].map((expert) => (
                  <div key={expert.name} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <div className="text-2xl">{expert.avatar}</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium text-gray-800">{expert.name}</h4>
                          <div className="flex items-center">
                            <span className="text-yellow-500 mr-1">⭐</span>
                            <span className="text-sm font-medium">{expert.rating}</span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{expert.specialty}</p>
                        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                          <span>{expert.experience} experience</span>
                          <span>{expert.answered} answered</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className={`w-2 h-2 rounded-full mr-2 ${
                              expert.online ? 'bg-green-500' : 'bg-gray-400'
                            }`}></div>
                            <span className={`text-xs ${
                              expert.online ? 'text-green-600' : 'text-gray-500'
                            }`}>
                              {expert.online ? 'Online' : 'Offline'}
                            </span>
                          </div>
                          <button className="px-3 py-1 bg-green-600 text-white rounded text-xs hover:bg-green-700 transition-colors">
                            Ask
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center mt-4">
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                  View All Experts
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Popular Topics</h3>
              <div className="space-y-3">
                {[
                  { topic: 'Organic Farming', questions: 234, experts: 12 },
                  { topic: 'Drip Irrigation', questions: 189, experts: 8 },
                  { topic: 'Pest Control', questions: 156, experts: 15 },
                  { topic: 'Dairy Farming', questions: 145, experts: 9 },
                  { topic: 'Soil Testing', questions: 123, experts: 7 },
                  { topic: 'Greenhouse Farming', questions: 98, experts: 6 },
                  { topic: 'Poultry Farming', questions: 87, experts: 8 },
                  { topic: 'Composting', questions: 76, experts: 5 }
                ].map((item) => (
                  <div key={item.topic} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                    <div>
                      <h4 className="font-medium text-gray-800">{item.topic}</h4>
                      <p className="text-xs text-gray-600">{item.questions} questions • {item.experts} experts</p>
                    </div>
                    <span className="text-gray-400">→</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Question Guidelines</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-green-600 text-sm font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">Be Specific</h4>
                    <p className="text-sm text-gray-600">Provide clear details about your problem, location, and circumstances.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-green-600 text-sm font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">Include Photos</h4>
                    <p className="text-sm text-gray-600">Upload clear photos of affected plants, animals, or farm conditions.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-green-600 text-sm font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">Mention Location</h4>
                    <p className="text-sm text-gray-600">Include your location for region-specific advice and solutions.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-green-600 text-sm font-bold">4</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">Be Patient</h4>
                    <p className="text-sm text-gray-600">Experts typically respond within 2-4 hours during business days.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}