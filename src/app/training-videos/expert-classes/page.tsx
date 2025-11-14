import React from 'react';

export default function ExpertClassesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Expert Classes & Workshops</h1>
          <p className="text-lg text-gray-600">Learn from industry experts and agricultural scientists</p>
        </div>

        <div className="mb-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {[
              'All Classes', 'Live Sessions', 'Recorded', 'Upcoming', 'Free Classes',
              'Paid Courses', 'Agronomy', 'Horticulture', 'Animal Husbandry', 'Agri-Business'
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg shadow-lg p-6 text-white mb-6">
              <div className="flex items-center justify-between mb-4">
                <span className="bg-yellow-500 text-black text-sm px-3 py-1 rounded-full font-medium">🔴 LIVE NOW</span>
                <span className="text-sm">2,847 watching</span>
              </div>
              <h2 className="text-2xl font-bold mb-3">Modern Precision Agriculture Techniques</h2>
              <p className="text-purple-100 mb-4">Dr. Sarah Johnson demonstrates the latest in precision farming technology, including drone mapping, soil sensors, and automated irrigation systems.</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-purple-600 font-bold">SJ</div>
                  <span className="text-sm">Dr. Sarah Johnson</span>
                </div>
                <button className="bg-white text-purple-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Join Live Session
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {[
                {
                  title: 'Soil Health Management',
                  instructor: 'Prof. Michael Chen',
                  date: 'Tomorrow, 3:00 PM',
                  duration: '2 hours',
                  price: 'Free',
                  rating: 4.9,
                  students: 1250,
                  level: 'Intermediate',
                  type: 'Live',
                  image: '🌱'
                },
                {
                  title: 'Organic Pest Control',
                  instructor: 'Dr. Emily Rodriguez',
                  date: 'Dec 15, 2024',
                  duration: '1.5 hours',
                  price: '₹299',
                  rating: 4.8,
                  students: 890,
                  level: 'Beginner',
                  type: 'Recorded',
                  image: '🐛'
                },
                {
                  title: 'Greenhouse Technology',
                  instructor: 'Prof. David Kumar',
                  date: 'Dec 18, 2024',
                  duration: '3 hours',
                  price: '₹599',
                  rating: 4.9,
                  students: 2100,
                  level: 'Advanced',
                  type: 'Live',
                  image: '🏠'
                },
                {
                  title: 'Farm Business Management',
                  instructor: 'Dr. Lisa Thompson',
                  date: 'Dec 20, 2024',
                  duration: '2.5 hours',
                  price: '₹399',
                  rating: 4.7,
                  students: 1560,
                  level: 'Intermediate',
                  type: 'Recorded',
                  image: '💼'
                }
              ].map((classItem, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="bg-gradient-to-br from-green-400 to-blue-500 h-32 flex items-center justify-center text-4xl">
                    {classItem.image}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        classItem.type === 'Live'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {classItem.type}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        classItem.price === 'Free'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {classItem.price}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-800 mb-2">{classItem.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{classItem.date} • {classItem.duration}</p>
                    <div className="flex items-center space-x-2 mb-3">
                      <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center text-xs font-bold">{classItem.instructor.split(' ').map(n => n[0]).join('')}</div>
                      <span className="text-sm text-gray-700">{classItem.instructor}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                      <span className="flex items-center">
                        <span className="mr-1">⭐</span>
                        {classItem.rating} ({classItem.students})
                      </span>
                      <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {classItem.level}
                      </span>
                    </div>
                    <button className={`w-full py-2 rounded-lg font-medium transition-colors ${
                      classItem.type === 'Live'
                        ? 'bg-green-600 text-white hover:bg-green-700'
                        : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                    }`}>
                      {classItem.type === 'Live' ? 'Register Now' : 'Watch Recording'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Workshop Series</h3>
              <div className="space-y-4">
                {[
                  {
                    title: 'Complete Rice Cultivation Workshop',
                    sessions: 5,
                    totalDuration: '10 hours',
                    startDate: 'Jan 5, 2025',
                    instructor: 'Dr. Rajesh Patel',
                    price: '₹1,299',
                    enrolled: 450,
                    description: 'Comprehensive workshop covering all aspects of rice farming from seed selection to harvest'
                  },
                  {
                    title: 'Dairy Farm Management Series',
                    sessions: 4,
                    totalDuration: '8 hours',
                    startDate: 'Jan 12, 2025',
                    instructor: 'Dr. Maria Santos',
                    price: '₹999',
                    enrolled: 320,
                    description: 'Learn modern dairy farming techniques including breeding, nutrition, and health management'
                  },
                  {
                    title: 'Agri-Tech Innovation Bootcamp',
                    sessions: 6,
                    totalDuration: '15 hours',
                    startDate: 'Jan 20, 2025',
                    instructor: 'Prof. James Wilson',
                    price: '₹2,499',
                    enrolled: 180,
                    description: 'Hands-on training with latest agricultural technologies and IoT solutions'
                  }
                ].map((series, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-green-300 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-800 mb-1">{series.title}</h4>
                        <p className="text-sm text-gray-600 mb-2">{series.description}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>📅 {series.sessions} sessions</span>
                          <span>⏱️ {series.totalDuration}</span>
                          <span>👥 {series.enrolled} enrolled</span>
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-lg font-bold text-green-600 mb-2">{series.price}</div>
                        <div className="text-xs text-gray-500 mb-2">Starts {series.startDate}</div>
                        <button className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700 transition-colors">
                          Enroll Now
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center text-xs font-bold">{series.instructor.split(' ').map(n => n[0]).join('')}</div>
                      <span className="text-sm text-gray-700">{series.instructor}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Expert Instructors</h3>
              <div className="space-y-4">
                {[
                  {
                    name: 'Dr. Sarah Johnson',
                    specialty: 'Precision Agriculture',
                    classes: 45,
                    rating: 4.9,
                    students: 12500,
                    avatar: 'SJ',
                    color: 'bg-purple-500'
                  },
                  {
                    name: 'Prof. Michael Chen',
                    specialty: 'Soil Science',
                    classes: 38,
                    rating: 4.8,
                    students: 9800,
                    avatar: 'MC',
                    color: 'bg-green-500'
                  },
                  {
                    name: 'Dr. Emily Rodriguez',
                    specialty: 'Organic Farming',
                    classes: 52,
                    rating: 4.9,
                    students: 15600,
                    avatar: 'ER',
                    color: 'bg-blue-500'
                  },
                  {
                    name: 'Prof. David Kumar',
                    specialty: 'Greenhouse Technology',
                    classes: 29,
                    rating: 4.7,
                    students: 8900,
                    avatar: 'DK',
                    color: 'bg-orange-500'
                  }
                ].map((expert, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                    <div className={`w-12 h-12 ${expert.color} rounded-full flex items-center justify-center text-white font-bold`}>
                      {expert.avatar}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800">{expert.name}</h4>
                      <p className="text-sm text-gray-600">{expert.specialty}</p>
                      <div className="flex items-center space-x-3 text-xs text-gray-500 mt-1">
                        <span>⭐ {expert.rating}</span>
                        <span>{expert.classes} classes</span>
                        <span>{expert.students.toLocaleString()} students</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 text-green-600 font-medium hover:text-green-700 transition-colors">
                View All Instructors →
              </button>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Upcoming Live Classes</h3>
              <div className="space-y-3">
                {[
                  {
                    title: 'Climate-Smart Agriculture',
                    time: 'Today, 6:00 PM',
                    instructor: 'Dr. Anna Smith',
                    duration: '90 min',
                    spots: 45
                  },
                  {
                    title: 'Water Conservation Techniques',
                    time: 'Tomorrow, 4:30 PM',
                    instructor: 'Prof. Robert Lee',
                    duration: '2 hours',
                    spots: 23
                  },
                  {
                    title: 'Crop Disease Management',
                    time: 'Dec 16, 11:00 AM',
                    instructor: 'Dr. Priya Sharma',
                    duration: '75 min',
                    spots: 67
                  }
                ].map((upcoming, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-3">
                    <h4 className="font-semibold text-gray-800 text-sm mb-1">{upcoming.title}</h4>
                    <p className="text-xs text-gray-600 mb-2">{upcoming.time} • {upcoming.duration}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">{upcoming.instructor}</span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        upcoming.spots < 30
                          ? 'bg-red-100 text-red-800'
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {upcoming.spots} spots left
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-3">Earn Certificates</h3>
              <div className="text-center">
                <div className="text-4xl mb-3">🏆</div>
                <p className="text-sm text-gray-700 mb-4">Complete courses to earn industry-recognized certificates</p>
                <button className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700 transition-colors">
                  View Certificates
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg shadow-lg p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Become an Expert Instructor</h2>
          <p className="text-lg mb-6">Share your knowledge with thousands of farmers and earn income</p>
          <div className="flex justify-center space-x-4">
            <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Apply as Instructor
            </button>
            <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}