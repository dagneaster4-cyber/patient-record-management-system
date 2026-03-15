import React, { useState } from 'react';

const StaffMedicalHistory = () => {
  const [patientId, setPatientId] = useState('');
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // TODO: Fetch medical history from API
    // Mock data for now
    setTimeout(() => {
      setRecords([
        {
          id: 1,
          date: '2026-02-10',
          doctor: 'Dr. Smith',
          diagnosis: 'Common Cold',
          treatment: 'Rest and fluids',
          notes: 'Patient recovering well'
        },
        {
          id: 2,
          date: '2026-01-15',
          doctor: 'Dr. Johnson',
          diagnosis: 'Annual Checkup',
          treatment: 'None required',
          notes: 'All vitals normal'
        }
      ]);
      setLoading(false);
    }, 500);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">View Medical History</h2>
        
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
          <div className="text-center py-8">Loading medical history...</div>
        )}

        {!loading && records.length > 0 && (
          <div className="space-y-4">
            {records.map((record) => (
              <div key={record.id} className="border border-gray-200 rounded-lg p-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Date</p>
                    <p className="font-medium">{record.date}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Doctor</p>
                    <p className="font-medium">{record.doctor}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Diagnosis</p>
                    <p className="font-medium">{record.diagnosis}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Treatment</p>
                    <p className="font-medium">{record.treatment}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-gray-500">Notes</p>
                    <p className="font-medium">{record.notes}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && records.length === 0 && patientId && (
          <div className="text-center py-8 text-gray-500">
            No medical history found for this patient.
          </div>
        )}
      </div>
    </div>
  );
};

export default StaffMedicalHistory;
