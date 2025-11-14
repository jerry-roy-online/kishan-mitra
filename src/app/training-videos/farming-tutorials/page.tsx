import React from 'react';

export default function FarmingTutorialsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Step-by-Step Farming Tutorials</h1>
          <p className="text-lg text-gray-600">Learn farming techniques with detailed, easy-to-follow guides</p>
        </div>

        <div className="mb-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {[
              'All Tutorials', 'Crop Cultivation', 'Soil Preparation', 'Seed Sowing', 'Irrigation',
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
              difficulty: 'Beginner',
              duration: '45 min',
              steps: 12,
              tools: ['Tractor', 'Seed Drill', 'Sprayer'],
              season: 'Rabi',
              rating: 4.8,
              students: '2.3K',
              featured: true,
              progress: 0
            },
            {
              title: 'Tomato Greenhouse Cultivation',
              description: 'Master greenhouse tomato farming with climate control and hydroponics',
              difficulty: 'Advanced',
              duration: '1.2 hours',
              steps: 18,
              tools: ['Greenhouse', 'Hydroponic System', 'Climate Controller'],
              season: 'All Season',
              rating: 4.9,
              students: '1.8K',
              featured: true,
              progress: 0
            },
            {
              title: 'Organic Compost Making',
              description: 'Create nutrient-rich compost using farm waste and organic materials',
              difficulty: 'Beginner',
              duration: '30 min',
              steps: 8,
              tools: ['Compost Pit', 'Pitchfork', 'Watering Can'],
              season: 'All Season',
              rating: 4.7,
              students: '3.1K',
              featured: false,
              progress: 0
            },
            {
              title: 'Drip Irrigation Installation',
              description: 'Step-by-step guide to install efficient drip irrigation system',
              difficulty: 'Intermediate',
              duration: '55 min',
              steps: 15,
              tools: ['Drip Pipes', 'Emitters', 'Water Pump'],
              season: 'Pre-Season',
              rating: 4.6,
              students: '2.7K',
              featured: false,
              progress: 0
            },
            {
              title: 'Pest Identification & Control',
              description: 'Identify common pests and learn integrated pest management techniques',
              difficulty: 'Intermediate',
              duration: '40 min',
              steps: 10,
              tools: ['Magnifying Glass', 'Spray Equipment', 'Pheromone Traps'],
              season: 'All Season',
              rating: 4.5,
              students: '1.9K',
              featured: false,
              progress: 0
            },
            {
              title: 'Soil Testing & Analysis',
              description: 'Learn professional soil testing methods and interpretation of results',
              difficulty: 'Advanced',
              duration: '35 min',
              steps: 9,
              tools: ['Soil Testing Kit', 'pH Meter', 'Trowel'],
              season: 'Pre-Season',
              rating: 4.8,
              students: '1.5K',
              featured: false,
              progress: 0
            }
          ].map((tutorial, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <div className="bg-gradient-to-br from-green-400 to-blue-500 h-48 flex items-center justify-center text-6xl">
                  📚
                </div>
                {tutorial.featured && (
                  <div className="absolute top-4 left-4 bg-yellow-500 text-white text-sm px-3 py-1 rounded">
                    ⭐ Featured
                  </div>
                )}
                <div className="absolute top-4 right-4 bg-black bg-opacity-75 text-white text-sm px-3 py-1 rounded">
                  {tutorial.duration}
                </div>
                <div className="absolute bottom-4 right-4 bg-green-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-green-700 cursor-pointer">
                  ▶️ Start Tutorial
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    tutorial.difficulty === 'Beginner'
                      ? 'bg-green-100 text-green-800'
                      : tutorial.difficulty === 'Intermediate'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {tutorial.difficulty}
                  </span>
                  <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
                    {tutorial.season}
                  </span>
                </div>

                <h3 className="font-bold text-lg text-gray-800 mb-2">{tutorial.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{tutorial.description}</p>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span className="flex items-center">
                    <span className="mr-1">📝</span>
                    {tutorial.steps} steps
                  </span>
                  <div className="flex items-center">
                    <span className="mr-1">⭐</span>
                    <span className="mr-2">{tutorial.rating}</span>
                    <span className="text-gray-400">({tutorial.students})</span>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Required Tools:</h4>
                  <div className="flex flex-wrap gap-2">
                    {tutorial.tools.map((tool, toolIndex) => (
                      <span key={toolIndex} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {tutorial.progress > 0 && (
                  <div className="border-t pt-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Progress</span>
                      <span className="text-sm text-gray-600">{tutorial.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{width: `${tutorial.progress}%`}}></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Step-by-Step Learning Paths</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: 'Beginner Farmer Path',
                description: 'Start your farming journey with basic techniques',
                courses: 8,
                duration: '6 hours',
                level: 'Beginner',
                icon: '🌱',
                color: 'from-green-100 to-green-200'
              },
              {
                title: 'Advanced Techniques Path',
                description: 'Master complex farming methods and technologies',
                courses: 12,
                duration: '10 hours',
                level: 'Advanced',
                icon: '🚀',
                color: 'from-blue-100 to-blue-200'
              },
              {
                title: 'Organic Farming Path',
                description: 'Learn sustainable and organic farming practices',
                courses: 10,
                duration: '8 hours',
                level: 'Intermediate',
                icon: '🌿',
                color: 'from-emerald-100 to-emerald-200'
              },
              {
                title: 'Commercial Farming Path',
                description: 'Scale up your farming for commercial success',
                courses: 15,
                duration: '12 hours',
                level: 'Advanced',
                icon: '💼',
                color: 'from-purple-100 to-purple-200'
              }
            ].map((path, index) => (
              <div key={index} className={`bg-gradient-to-r ${path.color} rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer`}>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="text-3xl">{path.icon}</div>
                  <div>
                    <h3 className="font-bold text-gray-800">{path.title}</h3>
                    <span className="text-sm text-gray-600">{path.level}</span>
                  </div>
                </div>
                <p className="text-gray-700 text-sm mb-4">{path.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>📚 {path.courses} tutorials</span>
                  <span>⏱️ {path.duration}</span>
                </div>
                <button className="w-full mt-4 px-4 py-2 bg-white text-gray-800 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                  Start Learning Path
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Interactive Tools & Calculators</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  title: 'Seed Rate Calculator',
                  description: 'Calculate optimal seed quantity for your field',
                  icon: '🧮',
                  color: 'bg-blue-100 text-blue-800'
                },
                {
                  title: 'Fertilizer Mixing Tool',
                  description: 'Mix fertilizers in correct proportions',
                  icon: '⚗️',
                  color: 'bg-green-100 text-green-800'
                },
                {
                  title: 'Irrigation Scheduler',
                  description: 'Plan watering schedules based on crop needs',
                  icon: '💧',
                  color: 'bg-cyan-100 text-cyan-800'
                },
                {
                  title: 'Pest Alert System',
                  description: 'Get alerts for seasonal pest outbreaks',
                  icon: '🐛',
                  color: 'bg-red-100 text-red-800'
                }
              ].map((tool, index) => (
                <div key={index} className={`${tool.color} rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer`}>
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="text-2xl">{tool.icon}</div>
                    <h4 className="font-semibold">{tool.title}</h4>
                  </div>
                  <p className="text-sm text-gray-700">{tool.description}</p>
                  <button className="mt-3 text-sm font-medium text-gray-800 hover:text-gray-600">
                    Launch Tool →
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Tutorial Progress</h3>
            <div className="space-y-4">
              <div className="text-center py-8">
                <div className="text-6xl mb-4">📈</div>
                <h4 className="font-semibold text-gray-800 mb-2">Keep Learning!</h4>
                <p className="text-sm text-gray-600 mb-4">Complete tutorials to earn certificates</p>
                <div className="bg-gray-200 rounded-full h-3 mb-4">
                  <div className="bg-green-500 h-3 rounded-full" style={{width: '0%'}}></div>
                </div>
                <p className="text-sm text-gray-600">0% Complete • 0/50 tutorials</p>
              </div>
              
              <div className="border-t pt-4">
                <h5 className="font-semibold text-gray-800 mb-3">Recent Activity</h5>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <span className="text-green-500">✓</span>
                    <span>Started Wheat Farming Guide</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-400">○</span>
                    <span>Completed Soil Testing Tutorial</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-400">○</span>
                    <span>Earned Beginner Badge</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg shadow-md p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Become a Tutorial Creator</h2>
          <p className="text-lg mb-6">Share your farming expertise with thousands of farmers</p>
          <div className="flex justify-center space-x-4">
            <button className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Create Tutorial
            </button>
            <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors">
              Join as Instructor
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}