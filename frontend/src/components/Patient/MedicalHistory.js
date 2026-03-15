import React, { useState, useEffect } from 'react';
import { patientAPI } from '../../services/api';

const MedicalHistory = () => {
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMedicalHistory();
  }, []);

  const fetchMedicalHistory = async () => {
    try {
      const response = await patientAPI.getMedicalHistory();
      setMedicalRecords(response.data);
    } catch (error) {
      console.error('Error fetching medical history:', error);
      // Fallback to mock data if API fails
      setMedicalRecords([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center">Loading medical history...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Medical History</h2>
          <p className="text-sm text-gray-600">Your complete medical records and treatment history</p>
        </div>

        <div className="p-6">
          {medicalRecords.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No medical records found.</p>
          ) : (
            <div className="space-y-6">
              {medicalRecords.map((record) => (
                <div key={record.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">{record.diagnosis}</h3>
                      <p className="text-sm text-gray-600">Dr. {record.doctor_name}</p>
                    </div>
                    <span className="text-sm text-gray-500">
                      {new Date(record.date).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Treatment</h4>
                      <p className="text-sm text-gray-700">{record.treatment}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Prescription</h4>
                      <p className="text-sm text-gray-700">{record.prescription}</p>
                    </div>
                  </div>

                  {record.notes && (
                    <div className="mt-4">
                      <h4 className="font-medium text-gray-900 mb-2">Doctor's Notes</h4>
                      <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded">{record.notes}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Health Summary */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Health Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Total Visits</h4>
            <p className="text-2xl font-bold text-blue-600">{medicalRecords.length}</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <h4 className="font-medium text-green-900 mb-2">Last Visit</h4>
            <p className="text-sm text-green-700">
              {medicalRecords.length > 0 
                ? new Date(medicalRecords[0].date).toLocaleDateString()
                : 'No visits'
              }
            </p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <h4 className="font-medium text-purple-900 mb-2">Current Status</h4>
            <p className="text-sm text-purple-700">Under Treatment</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedicalHistory;