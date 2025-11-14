import React from 'react';

export default function VeterinaryDoctorPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Veterinary Doctor</h1>
          <p className="text-lg text-gray-600">Expert veterinary care and livestock health management</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Book Appointment</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Animal Type</label>
                <select className="w-full p-3 border border-gray-300 rounded-lg">
                  <option>Select Animal</option>
                  <option>Cattle</option>
                  <option>Buffalo</option>
                  <option>Goat</option>
                  <option>Sheep</option>
                  <option>Poultry</option>
                  <option>Pig</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Symptoms</label>
                <textarea 
                  className="w-full p-3 border border-gray-300 rounded-lg resize-none" 
                  rows={3}
                  placeholder="Describe symptoms or health issues..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date</label>
                <input type="date" className="w-full p-3 border border-gray-300 rounded-lg" />
              </div>
              <button className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                Book Appointment
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Available Veterinarians</h3>
            <div className="space-y-3">
              {[
                { name: 'Dr. Rajesh Kumar', specialty: 'Cattle & Buffalo', rating: 4.8, experience: '15 years' },
                { name: 'Dr. Priya Sharma', specialty: 'Small Ruminants', rating: 4.9, experience: '12 years' },
                { name: 'Dr. Sanjay Patel', specialty: 'Poultry & Birds', rating: 4.7, experience: '18 years' },
                { name: 'Dr. Anita Desai', specialty: 'Mixed Practice', rating: 4.6, experience: '20 years' }
              ].map((doctor) => (
                <div key={doctor.name} className="p-3 border border-gray-200 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h5 className="font-medium text-gray-800">{doctor.name}</h5>
                      <p className="text-sm text-gray-600">{doctor.specialty}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center mb-1">
                        <span className="text-yellow-500 mr-1">⭐</span>
                        <span className="text-sm font-medium">{doctor.rating}</span>
                      </div>
                      <p className="text-xs text-gray-500">{doctor.experience}</p>
                    </div>
                  </div>
                  <button className="w-full px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
                    Consult Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">Common Animal Health Issues</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                category: 'Cattle & Buffalo',
                issues: [
                  { name: 'Foot and Mouth Disease', symptoms: 'Fever, blisters in mouth', urgency: 'high' },
                  { name: 'Mastitis', symptoms: 'Swollen udder, reduced milk', urgency: 'medium' },
                  { name: 'Acidosis', symptoms: 'Reduced appetite, lethargy', urgency: 'medium' }
                ]
              },
              {
                category: 'Small Ruminants',
                issues: [
                  { name: 'Peste des Petits', symptoms: 'Fever, nasal discharge', urgency: 'high' },
                  { name: 'Foot Rot', symptoms: 'Lameness, swollen foot', urgency: 'medium' },
                  { name: 'Internal Parasites', symptoms: 'Weight loss, anemia', urgency: 'low' }
                ]
              },
              {
                category: 'Poultry',
                issues: [
                  { name: 'Newcastle Disease', symptoms: 'Respiratory distress', urgency: 'high' },
                  { name: 'Coccidiosis', symptoms: 'Bloody diarrhea', urgency: 'high' },
                  { name: 'Avian Influenza', symptoms: 'Swelling, purple discoloration', urgency: 'high' }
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
                          issue.urgency === 'high' ? 'bg-red-100 text-red-800' :
                          issue.urgency === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {issue.urgency}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600">{issue.symptoms}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Treatment Guidelines</h3>
            <div className="space-y-4">
              {[
                {
                  condition: 'Mastitis in Cattle',
                  treatment: 'Antibiotic therapy, frequent milking',
                  prevention: 'Proper milking hygiene, teat dipping'
                },
                {
                  condition: 'Foot Rot in Sheep',
                  treatment: 'Antibiotics, foot bathing',
                  prevention: 'Clean dry bedding, regular hoof trimming'
                },
                {
                  condition: 'Coccidiosis in Poultry',
                  treatment: 'Anticoccidial drugs, supportive care',
                  prevention: 'Good sanitation, clean water'
                }
              ].map((item) => (
                <div key={item.condition} className="p-4 bg-gray-50 rounded-lg">
                  <h5 className="font-medium text-gray-800 mb-2">{item.condition}</h5>
                  <div className="mb-2">
                    <p className="text-sm font-medium text-green-700 mb-1">Treatment:</p>
                    <p className="text-sm text-gray-700">{item.treatment}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-blue-700 mb-1">Prevention:</p>
                    <p className="text-sm text-gray-700">{item.prevention}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Vaccination Schedule</h3>
            <div className="space-y-3">
              {[
                { animal: 'Cattle', vaccine: 'FMD', age: '4 months', booster: 'Every 6 months' },
                { animal: 'Buffalo', vaccine: 'Hemorrhagic Septicemia', age: '3 months', booster: 'Annual' },
                { animal: 'Sheep', vaccine: 'PPR', age: '3 months', booster: 'Every 3 years' },
                { animal: 'Goat', vaccine: 'ET Vaccine', age: '4 months', booster: 'Annual' },
                { animal: 'Poultry', vaccine: 'Ranikhet Disease', age: 'Day 1', booster: 'Every 3 months' }
              ].map((item) => (
                <div key={`${item.animal}-${item.vaccine}`} className="p-3 border border-gray-200 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h5 className="font-medium text-gray-800">{item.animal}</h5>
                      <p className="text-sm text-gray-600">{item.vaccine}</p>
                    </div>
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">Required</span>
                  </div>
                  <div className="text-sm space-y-1">
                    <p><span className="text-gray-600">First Dose:</span> {item.age}</p>
                    <p><span className="text-gray-600">Booster:</span> {item.booster}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Emergency Veterinary Services</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-2xl mb-2">🚨</div>
              <h5 className="font-semibold text-red-800 mb-2">24/7 Emergency</h5>
              <p className="text-sm text-red-700 mb-3">Emergency veterinary assistance</p>
              <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                Call: 1800-VET-HELP
              </button>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl mb-2">🏥</div>
              <h5 className="font-semibold text-green-800 mb-2">Nearest Clinic</h5>
              <p className="text-sm text-green-700 mb-3">Find nearest veterinary clinic</p>
              <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                Locate Clinic
              </button>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl mb-2">📱</div>
              <h5 className="font-semibold text-blue-800 mb-2">Video Consultation</h5>
              <p className="text-sm text-blue-700 mb-3">Instant video consultation</p>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Start Video Call
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Livestock Health Monitoring</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 border border-gray-200 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-3">Daily Health Check</h4>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span className="text-sm text-gray-700">Check body temperature</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span className="text-sm text-gray-700">Observe feeding behavior</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span className="text-sm text-gray-700">Check for abnormal discharge</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span className="text-sm text-gray-700">Monitor milk production</span>
                </label>
              </div>
              <button className="mt-3 w-full px-3 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors">
                Submit Health Report
              </button>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-3">Health Records</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="text-sm text-gray-700">Total Animals</span>
                  <span className="font-medium">45</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="text-sm text-gray-700">Healthy Animals</span>
                  <span className="font-medium text-green-600">42</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="text-sm text-gray-700">Under Treatment</span>
                  <span className="font-medium text-yellow-600">3</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="text-sm text-gray-700">Vaccination Due</span>
                  <span className="font-medium text-blue-600">7</span>
                </div>
              </div>
              <button className="mt-3 w-full px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
                View Detailed Records
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}