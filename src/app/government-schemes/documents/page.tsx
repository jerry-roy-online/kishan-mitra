import React from 'react';

export default function DocumentsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Required Documents</h1>
          <p className="text-lg text-gray-600">Complete list of documents needed for various agricultural schemes and applications</p>
        </div>

        <div className="mb-8">
          <div className="flex flex-wrap gap-4 justify-center mb-6">
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              All Documents
            </button>
            <button className="px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Identity Documents
            </button>
            <button className="px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Land Documents
            </button>
            <button className="px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Financial Documents
            </button>
            <button className="px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Caste/Income Certificates
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Identity & Personal Documents</h3>
            <div className="space-y-4">
              {[
                {
                  document: 'Aadhaar Card',
                  required: 'Mandatory',
                  description: 'Proof of identity and address',
                  tips: 'Ensure Aadhaar is linked with mobile number'
                },
                {
                  document: 'PAN Card',
                  required: 'Mandatory',
                  description: 'Income tax identification',
                  tips: 'Required for schemes above ₹50,000'
                },
                {
                  document: 'Voter ID Card',
                  required: 'Optional',
                  description: 'Alternative identity proof',
                  tips: 'Can be used if Aadhaar not available'
                },
                {
                  document: 'Passport Size Photographs',
                  required: 'Mandatory',
                  description: 'Recent photographs (6 months)',
                  tips: 'Keep 4-6 copies ready'
                },
                {
                  document: 'Mobile Number',
                  required: 'Mandatory',
                  description: 'Registered mobile number',
                  tips: 'Should be linked with Aadhaar'
                }
              ].map((item, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-gray-800">{item.document}</h4>
                    <span className={`text-xs px-2 py-1 rounded ${
                      item.required === 'Mandatory' 
                        ? 'bg-red-100 text-red-600' 
                        : 'bg-yellow-100 text-yellow-600'
                    }`}>
                      {item.required}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                  <p className="text-xs text-blue-600">💡 {item.tips}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Land & Property Documents</h3>
            <div className="space-y-4">
              {[
                {
                  document: '7/12 Extract',
                  required: 'Mandatory',
                  description: 'Land ownership and cultivation details',
                  tips: 'Should be recent (within 6 months)'
                },
                {
                  document: '8A Extract',
                  required: 'Mandatory',
                  description: 'Land revenue records',
                  tips: 'Shows land area and ownership'
                },
                {
                  document: 'Land Ownership Documents',
                  required: 'Mandatory',
                  description: 'Sale deed, gift deed, or inheritance papers',
                  tips: 'Must be registered and legal'
                },
                {
                  document: 'Survey Map/Sketch',
                  required: 'Optional',
                  description: 'Land location and boundaries',
                  tips: 'Required for large land holdings'
                },
                {
                  document: 'Khatauni/Record of Rights',
                  required: 'Mandatory',
                  description: 'Complete land record document',
                  tips: 'Shows all land parcels owned'
                }
              ].map((item, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-gray-800">{item.document}</h4>
                    <span className={`text-xs px-2 py-1 rounded ${
                      item.required === 'Mandatory' 
                        ? 'bg-red-100 text-red-600' 
                        : 'bg-yellow-100 text-yellow-600'
                    }`}>
                      {item.required}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                  <p className="text-xs text-blue-600">💡 {item.tips}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Financial & Bank Documents</h3>
            <div className="space-y-4">
              {[
                {
                  document: 'Bank Passbook',
                  required: 'Mandatory',
                  description: 'First page with account details',
                  tips: 'Account should be in farmer\'s name'
                },
                {
                  document: 'Cancelled Cheque',
                  required: 'Mandatory',
                  description: 'For bank account verification',
                  tips: 'Shows MICR and IFSC details clearly'
                },
                {
                  document: 'Bank Account Statement',
                  required: 'Optional',
                  description: 'Last 6 months transaction history',
                  tips: 'Required for loan-related schemes'
                },
                {
                  document: 'Income Certificate',
                  required: 'Mandatory',
                  description: 'Annual income proof from competent authority',
                  tips: 'Issued by Tehsildar or SDM'
                },
                {
                  document: 'Income Tax Return',
                  required: 'Optional',
                  description: 'Last 2-3 years ITR (if applicable)',
                  tips: 'Required for large subsidy amounts'
                }
              ].map((item, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-gray-800">{item.document}</h4>
                    <span className={`text-xs px-2 py-1 rounded ${
                      item.required === 'Mandatory' 
                        ? 'bg-red-100 text-red-600' 
                        : 'bg-yellow-100 text-yellow-600'
                    }`}>
                      {item.required}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                  <p className="text-xs text-blue-600">💡 {item.tips}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Caste & Category Certificates</h3>
            <div className="space-y-4">
              {[
                {
                  document: 'Caste Certificate',
                  required: 'Conditional',
                  description: 'For SC/ST/OBC category benefits',
                  tips: 'Must be issued by competent authority'
                },
                {
                  document: 'BPL Card',
                  required: 'Optional',
                  description: 'Below Poverty Line identification',
                  tips: 'For additional benefits in some schemes'
                },
                {
                  document: 'Farmer Certificate',
                  required: 'Mandatory',
                  description: 'Proof of being a farmer',
                  tips: 'Issued by Patwari or Agriculture Officer'
                },
                {
                  document: 'Small/Marginal Farmer Certificate',
                  required: 'Conditional',
                  description: 'For special category schemes',
                  tips: 'Based on land holding size'
                },
                {
                  document: 'Women Farmer Certificate',
                  required: 'Conditional',
                  description: 'For women-specific schemes',
                  tips: 'Required if applying in women\'s category'
                }
              ].map((item, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-gray-800">{item.document}</h4>
                    <span className={`text-xs px-2 py-1 rounded ${
                      item.required === 'Mandatory' 
                        ? 'bg-red-100 text-red-600' 
                        : item.required === 'Conditional'
                        ? 'bg-orange-100 text-orange-600'
                        : 'bg-yellow-100 text-yellow-600'
                    }`}>
                      {item.required}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                  <p className="text-xs text-blue-600">💡 {item.tips}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">Scheme-Specific Document Requirements</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                scheme: 'PM-KISAN',
                icon: '👨‍🌾',
                documents: [
                  'Aadhaar Card',
                  'Land Ownership Documents',
                  'Bank Account Details',
                  '7/12 Extract',
                  'Self-declaration Form'
                ],
                color: 'border-green-500'
              },
              {
                scheme: 'PM-KUSUM',
                icon: '☀️',
                documents: [
                  'Land Ownership Documents',
                  'Electricity Bill',
                  'Bank Account Details',
                  'Quotation from Vendor',
                  'Site Survey Report'
                ],
                color: 'border-blue-500'
              },
              {
                scheme: 'PM-FBY',
                icon: '🌾',
                documents: [
                  '7/12 Extract',
                  'Crop Sowing Certificate',
                  'Bank Account Details',
                  'Previous Crop Insurance (if any)',
                  'Land Revenue Receipt'
                ],
                color: 'border-orange-500'
              },
              {
                scheme: 'SMAM',
                icon: '🚜',
                documents: [
                  'Quotation/Proforma Invoice',
                  'Land Documents',
                  'Bank Account Details',
                  'Income Certificate',
                  'Caste Certificate (if applicable)'
                ],
                color: 'border-purple-500'
              },
              {
                scheme: 'PMKSY',
                icon: '💧',
                documents: [
                  'Land Ownership Documents',
                  'Water Source Certificate',
                  'Soil Test Report',
                  'Crop Pattern Details',
                  'Bank Account Details'
                ],
                color: 'border-cyan-500'
              },
              {
                scheme: 'Soil Health Card',
                icon: '🧪',
                documents: [
                  'Land Ownership Documents',
                  'Previous Soil Health Card',
                  'Crop Details',
                  'Farm Location GPS Coordinates',
                  'Application Form'
                ],
                color: 'border-yellow-500'
              }
            ].map((scheme, index) => (
              <div key={index} className={`p-4 border-l-4 ${scheme.color} bg-gray-50 rounded-lg`}>
                <div className="flex items-center mb-3">
                  <span className="text-2xl mr-3">{scheme.icon}</span>
                  <h4 className="font-semibold text-gray-800">{scheme.scheme}</h4>
                </div>
                <div className="space-y-2 mb-3">
                  {scheme.documents.map((doc, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-600">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      {doc}
                    </div>
                  ))}
                </div>
                <button className="w-full px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors text-sm">
                  Download Checklist
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Document Preparation Tips</h3>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>Keep all documents updated and recent</span>
              </div>
              <div className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>Scan documents in high resolution (300 DPI)</span>
              </div>
              <div className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>Keep file size under 1MB per document</span>
              </div>
              <div className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>Save documents in PDF or JPEG format</span>
              </div>
              <div className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>Name files clearly (e.g., Aadhaar_YourName.pdf)</span>
              </div>
              <div className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>Keep both original and photocopies safe</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Document Verification</h3>
            <div className="space-y-3">
              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <h4 className="font-medium text-yellow-800 mb-2">⚠️ Important</h4>
                <p className="text-sm text-yellow-700">All documents must be genuine and legally valid</p>
              </div>
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-medium text-blue-800 mb-2">📋 Self-Attestation</h4>
                <p className="text-sm text-blue-700">Write "Self-attested" and sign on all copies</p>
              </div>
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-medium text-green-800 mb-2">✅ Verification</h4>
                <p className="text-sm text-green-700">Get certificates verified by issuing authorities</p>
              </div>
              <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <h4 className="font-medium text-purple-800 mb-2">🔄 Updates</h4>
                <p className="text-sm text-purple-700">Keep documents updated and renew expired ones</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Download Templates</h3>
            <div className="space-y-2">
              {[
                { name: 'Self-Declaration Form', type: 'PDF', size: '45 KB' },
                { name: 'Income Certificate Format', type: 'PDF', size: '38 KB' },
                { name: 'Land Ownership Format', type: 'PDF', size: '52 KB' },
                { name: 'Caste Certificate Format', type: 'PDF', size: '41 KB' },
                { name: 'Bank Account Details Form', type: 'PDF', size: '35 KB' },
                { name: 'Application Form Template', type: 'PDF', size: '67 KB' }
              ].map((doc, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center">
                    <span className="text-red-500 mr-3">📄</span>
                    <div>
                      <h4 className="font-medium text-gray-800 text-sm">{doc.name}</h4>
                      <p className="text-xs text-gray-500">{doc.type} • {doc.size}</p>
                    </div>
                  </div>
                  <button className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm">
                    Download
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg shadow-md p-6 text-white">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Need Help with Documents?</h3>
            <p className="mb-6">Get assistance in preparing and verifying your documents for scheme applications.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-6 py-3 bg-white text-green-600 rounded-lg hover:bg-gray-100 transition-colors font-medium">
                Chat with Expert
              </button>
              <button className="px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors font-medium">
                Document Verification
              </button>
              <button className="px-6 py-3 bg-white text-purple-600 rounded-lg hover:bg-gray-100 transition-colors font-medium">
                Download All Templates
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}