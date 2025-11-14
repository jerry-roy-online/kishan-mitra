import React from 'react';

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Help & Support</h1>
          <p className="text-lg text-gray-600">How can we help you today?</p>
        </div>

        <div className="max-w-3xl mx-auto mb-8">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for help articles..."
              className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-full focus:outline-none focus:border-green-500"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition-colors">
              Search
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {[
            {
              title: 'Getting Started',
              description: 'Learn the basics of our platform and how to get started.',
              icon: '🚀'
            },
            {
              title: 'Account & Profile',
              description: 'Manage your account settings, profile, and notifications.',
              icon: '👤'
            },
            {
              title: 'Using Our Services',
              description: 'Detailed guides on how to use our various services.',
              icon: '🛠️'
            },
            {
              title: 'Troubleshooting',
              description: 'Find solutions to common problems and issues.',
              icon: '🔧'
            },
            {
              title: 'FAQs',
              description: 'Frequently asked questions about our platform.',
              icon: '❓'
            },
            {
              title: 'Contact Us',
              description: 'Get in touch with our support team for further assistance.',
              icon: '📧'
            }
          ].map((item, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="font-bold text-xl text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              {
                question: 'How do I reset my password?',
                answer: 'You can reset your password by going to the login page and clicking on the \'Forgot Password\' link. You will receive an email with instructions on how to reset your password.'
              },
              {
                question: 'How do I update my profile information?',
                answer: 'You can update your profile information by going to your account settings and clicking on the \'Edit Profile\' button. You can update your name, email, and other personal information.'
              },
              {
                question: 'How do I contact customer support?',
                answer: 'You can contact customer support by sending an email to support@example.com or by calling our toll-free number at 1-800-123-4567. Our support team is available 24/7 to assist you.'
              }
            ].map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-2">{faq.question}</h4>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}