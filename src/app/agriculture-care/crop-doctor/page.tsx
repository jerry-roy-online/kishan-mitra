import React from 'react';

export default function CropDoctorPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Crop Doctor</h1>
          <p className="text-lg text-gray-600">AI-powered crop health diagnosis and treatment recommendations</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Quick Diagnosis</h3>
            <div className="space-y-4">
              <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center">
                <div className="text-4xl mb-2">📷</div>
                <p className="text-gray-600 mb-2">Upload crop image for instant diagnosis</p>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  Choose Image
                </button>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-500 mb-2">Or describe symptoms</p>
                <textarea 
                  className="w-full p-3 border border-gray-300 rounded-lg resize-none" 
                  rows={3}
                  placeholder="Describe the symptoms you observe in your crop..."
                />
                <button className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Analyze Symptoms
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Diagnoses</h3>
            <div className="space-y-3">
              {[
                { crop: 'Tomato', issue: 'Bacterial Spot', date: '2 hours ago', status: 'identified' },
                { crop: 'Rice', issue: 'Blast Disease', date: '5 hours ago', status: 'treated' },
                { crop: 'Wheat', issue: 'Rust Disease', date: '1 day ago', status: 'monitoring' },
                { crop: 'Cotton', issue: 'Bollworm', date: '2 days ago', status: 'prevented' }
              ].map((diagnosis) => (
                <div key={`${diagnosis.crop}-${diagnosis.date}`} className="p-3 border border-gray-200 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h5 className="font-medium text-gray-800">{diagnosis.crop}</h5>
                      <p className="text-sm text-gray-600">{diagnosis.issue}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      diagnosis.status === 'identified' ? 'bg-yellow-100 text-yellow-800' :
                      diagnosis.status === 'treated' ? 'bg-green-100 text-green-800' :
                      diagnosis.status === 'monitoring' ? 'bg-blue-100 text-blue-800' :
                      'bg-purple-100 text-purple-800'
                    }`}>
                      {diagnosis.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">{diagnosis.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">Common Crop Issues</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                category: 'Fungal Diseases',
                issues: [
                  { name: 'Powdery Mildew', crops: 'Wheat, Cucurbits', severity: 'high' },
                  { name: 'Downy Mildew', crops: 'Grapes, Lettuce', severity: 'medium' },
                  { name: 'Rust Diseases', crops: 'Wheat, Barley', severity: 'high' }
                ]
              },
              {
                category: 'Bacterial Diseases',
                issues: [
                  { name: 'Bacterial Blight', crops: 'Rice, Cotton', severity: 'high' },
                  { name: 'Bacterial Spot', crops: 'Tomato, Pepper', severity: 'medium' },
                  { name: 'Crown Gall', crops: 'Fruit trees', severity: 'low' }
                ]
              },
              {
                category: 'Pest Infestations',
                issues: [
                  { name: 'Aphids', crops: 'Most crops', severity: 'medium' },
                  { name: 'Bollworm', crops: 'Cotton', severity: 'high' },
                  { name: 'Stem Borer', crops: 'Rice, Sugarcane', severity: 'high' }
                ]
              }
            ].map((category) => (
              <div key={category.category} className="p-4 border border-gray-200 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-3">{category.category}</h4>
                <div className="space-y-2">
                  {category.issues.map((issue) => (
                    <div key={issue.name} className="p-2 bg-gray-50 rounded">
                      <div className="flex justify-between items-start mb-1">
                        <h5 className="font-medium text-gray-700 text-sm">{issue.name}</h5>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          issue.severity === 'high' ? 'bg-red-100 text-red-800' :
                          issue.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {issue.severity}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600">{issue.crops}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Treatment Recommendations</h3>
            <div className="space-y-4">
              {[
                {
                  issue: 'Powdery Mildew',
                  treatment: 'Spray with wettable sulfur or potassium bicarbonate',
                  preventive: 'Ensure proper air circulation'
                },
                {
                  issue: 'Aphid Infestation',
                  treatment: 'Use neem oil spray or insecticidal soap',
                  preventive: 'Introduce beneficial insects'
                },
                {
                  issue: 'Bacterial Blight',
                  treatment: 'Apply copper-based bactericides',
                  preventive: 'Use disease-free seeds'
                }
              ].map((item) => (
                <div key={item.issue} className="p-4 bg-gray-50 rounded-lg">
                  <h5 className="font-medium text-gray-800 mb-2">{item.issue}</h5>
                  <div className="mb-2">
                    <p className="text-sm font-medium text-green-700 mb-1">Treatment:</p>
                    <p className="text-sm text-gray-700">{item.treatment}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-blue-700 mb-1">Prevention:</p>
                    <p className="text-sm text-gray-700">{item.preventive}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Seasonal Care Calendar</h3>
            <div className="space-y-3">
              {[
                { month: 'January', tasks: ['Winter crop care', 'Pest monitoring', 'Soil preparation'] },
                { month: 'February', tasks: ['Seed selection', 'Fertilizer planning', 'Equipment maintenance'] },
                { month: 'March', tasks: ['Summer crop planting', 'Irrigation setup', 'Weed control'] },
                { month: 'April', tasks: ['Pest control', 'Nutrient management', 'Disease prevention'] }
              ].map((month) => (
                <div key={month.month} className="p-3 border border-gray-200 rounded-lg">
                  <h5 className="font-medium text-gray-800 mb-2">{month.month}</h5>
                  <div className="space-y-1">
                    {month.tasks.map((task) => (
                      <p key={task} className="text-sm text-gray-600">• {task}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Emergency Support</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-2xl mb-2">🚨</div>
              <h5 className="font-semibold text-red-800 mb-2">24/7 Helpline</h5>
              <p className="text-sm text-red-700 mb-3">Emergency crop disease support</p>
              <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                Call Now: 1800-XXX-XXXX
              </button>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl mb-2">📍</div>
              <h5 className="font-semibold text-green-800 mb-2">Find Expert</h5>
              <p className="text-sm text-green-700 mb-3">Locate nearby agricultural experts</p>
              <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                Find Experts
              </button>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl mb-2">📚</div>
              <h5 className="font-semibold text-blue-800 mb-2">Knowledge Base</h5>
              <p className="text-sm text-blue-700 mb-3">Access crop care resources</p>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Browse Articles
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}