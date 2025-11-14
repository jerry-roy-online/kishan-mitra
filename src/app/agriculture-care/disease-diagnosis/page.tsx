import React from 'react';

export default function DiseaseDiagnosisPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Disease Diagnosis</h1>
          <p className="text-lg text-gray-600">AI-powered disease detection for crops and livestock</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Crop Disease Diagnosis</h3>
            <div className="space-y-4">
              <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center">
                <div className="text-4xl mb-2">🌱</div>
                <p className="text-gray-600 mb-2">Upload crop image for disease detection</p>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  Choose Image
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <div className="text-2xl mb-1">📸</div>
                  <p className="text-sm text-gray-600">Take Photo</p>
                </button>
                <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <div className="text-2xl mb-1">🎥</div>
                  <p className="text-sm text-gray-600">Live Scan</p>
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Livestock Disease Diagnosis</h3>
            <div className="space-y-4">
              <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center">
                <div className="text-4xl mb-2">🐄</div>
                <p className="text-gray-600 mb-2">Upload animal photo or video</p>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Choose Media
                </button>
              </div>
              <div className="space-y-3">
                <select className="w-full p-3 border border-gray-300 rounded-lg">
                  <option>Select Animal Type</option>
                  <option>Cattle</option>
                  <option>Buffalo</option>
                  <option>Goat</option>
                  <option>Sheep</option>
                  <option>Poultry</option>
                </select>
                <textarea 
                  className="w-full p-3 border border-gray-300 rounded-lg resize-none" 
                  rows={3}
                  placeholder="Describe symptoms, behavior changes, appetite, etc."
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">Recent Diagnoses</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                type: 'Crop',
                name: 'Tomato',
                disease: 'Bacterial Spot',
                confidence: '92%',
                date: '2 hours ago',
                status: 'confirmed'
              },
              {
                type: 'Livestock',
                name: 'Dairy Cow',
                disease: 'Mastitis',
                confidence: '88%',
                date: '5 hours ago',
                status: 'treatment'
              },
              {
                type: 'Crop',
                name: 'Rice',
                disease: 'Blast Disease',
                confidence: '95%',
                date: '1 day ago',
                status: 'prevented'
              },
              {
                type: 'Livestock',
                name: 'Goat',
                disease: 'Foot Rot',
                confidence: '85%',
                date: '2 days ago',
                status: 'recovering'
              },
              {
                type: 'Crop',
                name: 'Wheat',
                disease: 'Rust Disease',
                confidence: '90%',
                date: '3 days ago',
                status: 'monitoring'
              },
              {
                type: 'Livestock',
                name: 'Poultry',
                disease: 'Coccidiosis',
                confidence: '93%',
                date: '4 days ago',
                status: 'treated'
              }
            ].map((diagnosis) => (
              <div key={`${diagnosis.name}-${diagnosis.date}`} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="flex items-center mb-1">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium mr-2 ${
                        diagnosis.type === 'Crop' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {diagnosis.type}
                      </span>
                      <h5 className="font-medium text-gray-800">{diagnosis.name}</h5>
                    </div>
                    <p className="text-sm text-gray-600">{diagnosis.disease}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-blue-600">{diagnosis.confidence}</p>
                    <p className="text-xs text-gray-500">{diagnosis.date}</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    diagnosis.status === 'confirmed' ? 'bg-yellow-100 text-yellow-800' :
                    diagnosis.status === 'treatment' ? 'bg-red-100 text-red-800' :
                    diagnosis.status === 'prevented' ? 'bg-green-100 text-green-800' :
                    diagnosis.status === 'recovering' ? 'bg-blue-100 text-blue-800' :
                    diagnosis.status === 'monitoring' ? 'bg-purple-100 text-purple-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {diagnosis.status}
                  </span>
                  <button className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded hover:bg-gray-200 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Crop Disease Database</h3>
            <div className="space-y-4">
              {[
                {
                  category: 'Fungal Diseases',
                  diseases: [
                    { name: 'Powdery Mildew', crops: 'Wheat, Cucurbits', severity: 'high' },
                    { name: 'Downy Mildew', crops: 'Grapes, Lettuce', severity: 'medium' },
                    { name: 'Anthracnose', crops: 'Mango, Beans', severity: 'high' }
                  ]
                },
                {
                  category: 'Bacterial Diseases',
                  diseases: [
                    { name: 'Bacterial Blight', crops: 'Rice, Cotton', severity: 'high' },
                    { name: 'Bacterial Spot', crops: 'Tomato, Pepper', severity: 'medium' },
                    { name: 'Crown Gall', crops: 'Fruit trees', severity: 'low' }
                  ]
                },
                {
                  category: 'Viral Diseases',
                  diseases: [
                    { name: 'Mosaic Virus', crops: 'Tomato, Cucumber', severity: 'high' },
                    { name: 'Leaf Curl Virus', crops: 'Tomato, Cotton', severity: 'high' },
                    { name: 'Yellow Vein Mosaic', crops: 'Okra', severity: 'medium' }
                  ]
                }
              ].map((category) => (
                <div key={category.category} className="p-4 border border-gray-200 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-3">{category.category}</h4>
                  <div className="space-y-2">
                    {category.diseases.map((disease) => (
                      <div key={disease.name} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <div>
                          <h5 className="font-medium text-gray-700 text-sm">{disease.name}</h5>
                          <p className="text-xs text-gray-600">{disease.crops}</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          disease.severity === 'high' ? 'bg-red-100 text-red-800' :
                          disease.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {disease.severity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Livestock Disease Database</h3>
            <div className="space-y-4">
              {[
                {
                  category: 'Cattle & Buffalo',
                  diseases: [
                    { name: 'Foot and Mouth', symptoms: 'Fever, blisters', severity: 'high' },
                    { name: 'Mastitis', symptoms: 'Swollen udder', severity: 'medium' },
                    { name: 'Brucellosis', symptoms: 'Abortion, infertility', severity: 'high' }
                  ]
                },
                {
                  category: 'Small Ruminants',
                  diseases: [
                    { name: 'PPR', symptoms: 'Fever, discharge', severity: 'high' },
                    { name: 'Foot Rot', symptoms: 'Lameness', severity: 'medium' },
                    { name: 'Blue Tongue', symptoms: 'Swelling, ulcers', severity: 'high' }
                  ]
                },
                {
                  category: 'Poultry',
                  diseases: [
                    { name: 'Newcastle Disease', symptoms: 'Respiratory distress', severity: 'high' },
                    { name: 'Avian Influenza', symptoms: 'Swelling, purple skin', severity: 'high' },
                    { name: 'Coccidiosis', symptoms: 'Bloody diarrhea', severity: 'high' }
                  ]
                }
              ].map((category) => (
                <div key={category.category} className="p-4 border border-gray-200 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-3">{category.category}</h4>
                  <div className="space-y-2">
                    {category.diseases.map((disease) => (
                      <div key={disease.name} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <div>
                          <h5 className="font-medium text-gray-700 text-sm">{disease.name}</h5>
                          <p className="text-xs text-gray-600">{disease.symptoms}</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          disease.severity === 'high' ? 'bg-red-100 text-red-800' :
                          disease.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {disease.severity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Treatment Protocols</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-700 mb-3">Crop Diseases</h4>
              <div className="space-y-3">
                {[
                  {
                    disease: 'Powdery Mildew',
                    treatment: 'Spray with wettable sulfur or potassium bicarbonate',
                    preventive: 'Ensure proper air circulation and spacing'
                  },
                  {
                    disease: 'Bacterial Spot',
                    treatment: 'Apply copper-based bactericides',
                    preventive: 'Use disease-free seeds and crop rotation'
                  },
                  {
                    disease: 'Mosaic Virus',
                    treatment: 'Remove infected plants, control vectors',
                    preventive: 'Use resistant varieties, control aphids'
                  }
                ].map((item) => (
                  <div key={item.disease} className="p-3 bg-gray-50 rounded-lg">
                    <h5 className="font-medium text-gray-800 mb-1">{item.disease}</h5>
                    <div className="mb-2">
                      <p className="text-xs font-medium text-green-700">Treatment:</p>
                      <p className="text-xs text-gray-700">{item.treatment}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-blue-700">Prevention:</p>
                      <p className="text-xs text-gray-700">{item.preventive}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700 mb-3">Livestock Diseases</h4>
              <div className="space-y-3">
                {[
                  {
                    disease: 'Mastitis',
                    treatment: 'Antibiotic therapy, frequent milking',
                    preventive: 'Proper milking hygiene, teat dipping'
                  },
                  {
                    disease: 'Foot Rot',
                    treatment: 'Antibiotics, foot bathing with zinc sulfate',
                    preventive: 'Clean dry bedding, regular hoof trimming'
                  },
                  {
                    disease: 'Coccidiosis',
                    treatment: 'Anticoccidial drugs in water',
                    preventive: 'Good sanitation, clean water, rotation'
                  }
                ].map((item) => (
                  <div key={item.disease} className="p-3 bg-gray-50 rounded-lg">
                    <h5 className="font-medium text-gray-800 mb-1">{item.disease}</h5>
                    <div className="mb-2">
                      <p className="text-xs font-medium text-green-700">Treatment:</p>
                      <p className="text-xs text-gray-700">{item.treatment}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-blue-700">Prevention:</p>
                      <p className="text-xs text-gray-700">{item.preventive}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Diagnostic Tools</h3>
            <div className="space-y-4">
              <div className="p-4 border border-gray-200 rounded-lg">
                <h5 className="font-medium text-gray-800 mb-2">Image Analysis</h5>
                <p className="text-sm text-gray-600 mb-3">Upload high-quality images for accurate diagnosis</p>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>• Ensure good lighting conditions</li>
                  <li>• Capture multiple angles</li>
                  <li>• Include close-up of affected areas</li>
                  <li>• Use high resolution (minimum 1MB)</li>
                </ul>
              </div>
              <div className="p-4 border border-gray-200 rounded-lg">
                <h5 className="font-medium text-gray-800 mb-2">Symptom Checker</h5>
                <p className="text-sm text-gray-600 mb-3">Answer questions about symptoms for preliminary diagnosis</p>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Start Symptom Checker
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Emergency Support</h3>
            <div className="space-y-3">
              <div className="p-4 bg-red-50 rounded-lg">
                <div className="flex items-center mb-2">
                  <span className="text-red-600 mr-2">🚨</span>
                  <h5 className="font-semibold text-red-800">24/7 Emergency Line</h5>
                </div>
                <p className="text-sm text-red-700 mb-3">Immediate assistance for disease outbreaks</p>
                <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                  Call: 1800-DISEASE
                </button>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="flex items-center mb-2">
                  <span className="text-green-600 mr-2">📍</span>
                  <h5 className="font-semibold text-green-800">Find Specialist</h5>
                </div>
                <p className="text-sm text-green-700 mb-3">Locate disease specialists near you</p>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  Find Expert
                </button>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center mb-2">
                  <span className="text-blue-600 mr-2">📚</span>
                  <h5 className="font-semibold text-blue-800">Disease Library</h5>
                </div>
                <p className="text-sm text-blue-700 mb-3">Comprehensive disease information database</p>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Browse Library
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}