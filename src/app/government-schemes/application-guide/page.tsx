import React from 'react';

export default function ApplicationGuidePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Application Guide</h1>
          <p className="text-lg text-gray-600">Step-by-step guide for applying to agricultural schemes and subsidies</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center mb-4">
              <div className="text-4xl mb-3">📋</div>
              <h3 className="text-lg font-semibold text-gray-800">Document Preparation</h3>
            </div>
            <p className="text-gray-600 mb-4">Prepare all required documents before starting your application process.</p>
            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
              View Checklist
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center mb-4">
              <div className="text-4xl mb-3">💻</div>
              <h3 className="text-lg font-semibold text-gray-800">Online Application</h3>
            </div>
            <p className="text-gray-600 mb-4">Step-by-step process for filling online applications for various schemes.</p>
            <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
              Start Application
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center mb-4">
              <div className="text-4xl mb-3">📱</div>
              <h3 className="text-lg font-semibold text-gray-800">Track Status</h3>
            </div>
            <p className="text-gray-600 mb-4">Monitor your application status and get updates on processing.</p>
            <button className="w-full bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors">
              Track Status
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">Application Process Steps</h3>
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mr-4 mt-1">1</div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Research and Select Scheme</h4>
                <p className="text-gray-600 mb-3">Identify the most suitable scheme based on your farming needs, location, and eligibility criteria.</p>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h5 className="font-medium text-blue-800 mb-2">Tips:</h5>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Check eligibility criteria carefully</li>
                    <li>• Compare benefits of similar schemes</li>
                    <li>• Consider application deadlines</li>
                    <li>• Read scheme guidelines thoroughly</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-bold mr-4 mt-1">2</div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Gather Required Documents</h4>
                <p className="text-gray-600 mb-3">Collect all necessary documents as per scheme requirements. Different schemes require different documents.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h5 className="font-medium text-green-800 mb-2">Basic Documents:</h5>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>• Aadhaar Card</li>
                      <li>• PAN Card</li>
                      <li>• Bank Account Details</li>
                      <li>• Land Documents</li>
                      <li>• Passport Size Photographs</li>
                    </ul>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h5 className="font-medium text-green-800 mb-2">Additional Documents:</h5>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>• Caste Certificate (if applicable)</li>
                      <li>• Income Certificate</li>
                      <li>• Soil Health Card</li>
                      <li>• 7/12 Extract</li>
                      <li>• Quotation/Proforma Invoice</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-10 h-10 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold mr-4 mt-1">3</div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Online Registration</h4>
                <p className="text-gray-600 mb-3">Register on the official portal and create your farmer profile with accurate information.</p>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <h5 className="font-medium text-orange-800 mb-2">Registration Steps:</h5>
                  <ol className="text-sm text-orange-700 space-y-1">
                    <li>1. Visit the official scheme portal</li>
                    <li>2. Click on "New Registration" or "Register"</li>
                    <li>3. Fill personal and farm details accurately</li>
                    <li>4. Upload required documents</li>
                    <li>5. Verify mobile number and email</li>
                    <li>6. Create secure password</li>
                    <li>7. Save registration number</li>
                  </ol>
                </div>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold mr-4 mt-1">4</div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Fill Application Form</h4>
                <p className="text-gray-600 mb-3">Complete the application form with all required details and upload supporting documents.</p>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h5 className="font-medium text-purple-800 mb-2">Important Points:</h5>
                  <ul className="text-sm text-purple-700 space-y-1">
                    <li>• Fill all mandatory fields</li>
                    <li>• Double-check information accuracy</li>
                    <li>• Upload clear, readable documents</li>
                    <li>• Keep file sizes within limits</li>
                    <li>• Save draft frequently</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center font-bold mr-4 mt-1">5</div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Submit Application</h4>
                <p className="text-gray-600 mb-3">Review all details carefully before final submission. Once submitted, changes may not be possible.</p>
                <div className="bg-red-50 p-4 rounded-lg">
                  <h5 className="font-medium text-red-800 mb-2">Before Submission:</h5>
                  <ul className="text-sm text-red-700 space-y-1">
                    <li>• Review all entered information</li>
                    <li>• Check document uploads</li>
                    <li>• Verify bank account details</li>
                    <li>• Note down application number</li>
                    <li>• Save/print acknowledgment receipt</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Common Mistakes to Avoid</h3>
            <div className="space-y-4">
              {[
                {
                  mistake: 'Incorrect Personal Information',
                  solution: 'Double-check all personal details against official documents'
                },
                {
                  mistake: 'Wrong Bank Account Details',
                  solution: 'Verify account number, IFSC code, and account holder name'
                },
                {
                  mistake: 'Unclear Document Uploads',
                  solution: 'Ensure documents are clear, readable, and within file size limits'
                },
                {
                  mistake: 'Missing Deadlines',
                  solution: 'Keep track of application deadlines and submit early'
                },
                {
                  mistake: 'Incomplete Information',
                  solution: 'Fill all mandatory fields and provide complete details'
                },
                {
                  mistake: 'Wrong Scheme Selection',
                  solution: 'Research thoroughly and choose the most suitable scheme'
                }
              ].map((item, index) => (
                <div key={index} className="p-4 border border-red-200 rounded-lg bg-red-50">
                  <h4 className="font-medium text-red-800 mb-2">❌ {item.mistake}</h4>
                  <p className="text-sm text-red-600">✅ {item.solution}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Application Status Tracking</h3>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-800 mb-3">Track Your Application</h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Application Number</label>
                    <input 
                      type="text" 
                      className="w-full p-3 border border-gray-300 rounded-lg"
                      placeholder="Enter your application number"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Number</label>
                    <input 
                      type="text" 
                      className="w-full p-3 border border-gray-300 rounded-lg"
                      placeholder="Enter registered mobile number"
                    />
                  </div>
                  <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                    Check Status
                  </button>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-medium text-gray-800">Status Meanings:</h4>
                {[
                  { status: 'Pending', color: 'yellow', meaning: 'Application under initial review' },
                  { status: 'Verified', color: 'blue', meaning: 'Documents verified successfully' },
                  { status: 'Approved', color: 'green', meaning: 'Application approved for benefit' },
                  { status: 'Rejected', color: 'red', meaning: 'Application rejected - check reason' },
                  { status: 'Disbursed', color: 'purple', meaning: 'Benefit amount transferred' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium">{item.status}</span>
                    <span className={`text-xs px-2 py-1 bg-${item.color}-100 text-${item.color}-600 rounded`}>
                      {item.meaning}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">Scheme-Specific Application Guides</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                scheme: 'PM-KISAN',
                icon: '👨‍🌾',
                steps: ['Farmer registration', 'Land verification', 'Bank linking', 'Installment release'],
                portal: 'pmkisan.gov.in'
              },
              {
                scheme: 'PM-KUSUM',
                icon: '☀️',
                steps: ['Site assessment', 'Vendor selection', 'Installation', 'Commissioning'],
                portal: 'pmkusum.mnre.gov.in'
              },
              {
                scheme: 'PM-FBY',
                icon: '🌾',
                steps: ['Crop registration', 'Premium payment', 'Loss assessment', 'Claim settlement'],
                portal: 'pmfby.gov.in'
              },
              {
                scheme: 'SMAM',
                icon: '🚜',
                steps: ['Equipment selection', 'Dealer quotation', 'Subsidy approval', 'Purchase'],
                portal: 'agricoop.nic.in'
              },
              {
                scheme: 'PMKSY',
                icon: '💧',
                steps: ['Field survey', 'System design', 'Installation', 'Performance test'],
                portal: 'pmksy.gov.in'
              },
              {
                scheme: 'Soil Health Card',
                icon: '🧪',
                steps: ['Sample collection', 'Lab testing', 'Report generation', 'Card distribution'],
                portal: 'soilhealth.dac.gov.in'
              }
            ].map((scheme, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-center mb-3">
                  <span className="text-2xl mr-3">{scheme.icon}</span>
                  <h4 className="font-semibold text-gray-800">{scheme.scheme}</h4>
                </div>
                <div className="space-y-2 mb-3">
                  {scheme.steps.map((step, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-600">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      {step}
                    </div>
                  ))}
                </div>
                <div className="text-xs text-blue-600 mb-3">
                  Portal: {scheme.portal}
                </div>
                <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                  View Detailed Guide
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg shadow-md p-6 text-white">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Need Help with Applications?</h3>
            <p className="mb-6">Get personalized assistance from our agricultural experts for successful applications.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-6 py-3 bg-white text-green-600 rounded-lg hover:bg-gray-100 transition-colors font-medium">
                Chat with Expert
              </button>
              <button className="px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors font-medium">
                Schedule Call
              </button>
              <button className="px-6 py-3 bg-white text-purple-600 rounded-lg hover:bg-gray-100 transition-colors font-medium">
                Download Guide
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}