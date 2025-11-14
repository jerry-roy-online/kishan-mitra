import React from 'react';

export default function LocalGroupsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Local Farmer Groups</h1>
          <p className="text-lg text-gray-600 mb-8">
            Connect with local farmer groups in your area
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Sample local group cards */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Green Valley Farmers</h3>
            <p className="text-gray-600 mb-4">A community of organic farmers in Green Valley</p>
            <div className="flex items-center text-sm text-gray-500">
              <span>📍 Green Valley, CA</span>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Sustainable Agriculture Network</h3>
            <p className="text-gray-600 mb-4">Promoting sustainable farming practices</p>
            <div className="flex items-center text-sm text-gray-500">
              <span>📍 Multiple Locations</span>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Young Farmers Coalition</h3>
            <p className="text-gray-600 mb-4">Supporting the next generation of farmers</p>
            <div className="flex items-center text-sm text-gray-500">
              <span>📍 Nationwide</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}