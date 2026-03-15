import React, { useState } from 'react';

const StaffPrescriptions = () => {
  const [patientId, setPatientId] = useState('');
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // TODO: Fetch prescriptions from API
    // Mock data for now
    setTimeout(() => {
      setPrescriptions([
        {
          id: 1,
          date: '2026-02-10',
          doctor: 'Dr. Smith',
          medication: 'Amoxicillin 500mg',
          dosage: '3 times daily',
          duration: '7 days',
          instructions: 'Take with food'
        },
        {
          id: 2,
          date: '2026-01-20',
          doctor: 'Dr. Johnson',
          medication: 'Ibuprofen 400mg',
          dosage: 'As needed',
          duration: '14 days',
          instructions: 'For pain relief'
        }
      ]);
      setLoading(false);
    }, 500);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">View Prescriptions</h2>
        
        <form onSubmit={handleSearch} className="mb-6">
          <div className="flex gap-4">
            <input
              type="text"
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
              required
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter Patient ID or Name"
            />
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Search
            </button>
          </div>
        </form>

        {loading && (
          <div className="text-center py-8">Loading prescriptions...</div>
        )}

        {!loading && prescriptions.length > 0 && (
          <div className="space-y-4">
            {prescriptions.map((prescription) => (
              <div key={prescription.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {prescription.medication}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Prescribed by {prescription.doctor} on {prescription.date}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Dosage</p>
                    <p className="font-medium">{prescription.dosage}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Duration</p>
                    <p className="font-medium">{prescription.duration}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Instructions</p>
                    <p className="font-medium">{prescription.instructions}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && prescriptions.length === 0 && patientId && (
          <div className="text-center py-8 text-gray-500">
            No prescriptions found for this patient.
          </div>
        )}
      </div>
    </div>
  );
};

export default StaffPrescriptions;
