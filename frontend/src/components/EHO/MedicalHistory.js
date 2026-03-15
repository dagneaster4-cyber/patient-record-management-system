import React, { useState, useEffect } from 'react';
import { ehoAPI } from '../../services/api';

const MedicalHistory = () => {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await ehoAPI.getPatients();
      setPatients(response.data);
    } catch (error) {
      console.error('Error fetching patients:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMedicalHistory = async (patientId) => {
    try {
      const response = await ehoAPI.getPatientMedicalHistory(patientId);
      setMedicalRecords(response.data);
      setSelectedPatient(patients.find(p => p.id === patientId));
    } catch (error) {
      console.error('Error fetching medical history:', error);
      setMedicalRecords([]);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Patient Selection */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">View Medical History</h2>
        <div>
          <label htmlFor="patient" className="block text-sm font-medium text-gray-700 mb-2">
            Select Patient
          </label>
          <select
            id="patient"
            onChange={(e) => fetchMedicalHistory(parseInt(e.target.value))}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="">Choose a patient</option>
            {patients.map((patient) => (
              <option key={patient.id} value={patient.id}>
                {patient.name} - {patient.email}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Medical Records */}
      {selectedPatient && (
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900">
              Medical History for {selectedPatient.name}
            </h3>
            <p className="text-sm text-gray-600">{selectedPatient.email}</p>
          </div>

          <div className="p-6">
            {medicalRecords.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No medical records found for this patient.</p>
            ) : (
              <div className="space-y-6">
                {medicalRecords.map((record) => (
                  <div key={record.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-lg font-medium text-gray-900">{record.diagnosis}</h4>
                        <p className="text-sm text-gray-600">Dr. {record.doctor_name}</p>
                      </div>
                      <span className="text-sm text-gray-500">
                        {new Date(record.date).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h5 className="font-medium text-gray-900 mb-2">Treatment</h5>
                        <p className="text-sm text-gray-700">{record.treatment}</p>
                      </div>
                      <div>
                        <h5 className="font-medium text-gray-900 mb-2">Prescription</h5>
                        <p className="text-sm text-gray-700">{record.prescription}</p>
                      </div>
                    </div>

                    {record.notes && (
                      <div className="mt-4">
                        <h5 className="font-medium text-gray-900 mb-2">Doctor's Notes</h5>
                        <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded">{record.notes}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Statistics */}
      {selectedPatient && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Patient Health Summary</h3>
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
              <h4 className="font-medium text-purple-900 mb-2">Status</h4>
              <p className="text-sm text-purple-700">Active Patient</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MedicalHistory;
