import React, { useState, useEffect } from 'react';
import { ehoAPI } from '../../services/api';

const PatientRecords = () => {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [records, setRecords] = useState(null);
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

  const fetchPatientRecords = async (patientId) => {
    try {
      const response = await ehoAPI.getPatientRecords(patientId);
      setRecords(response.data);
      setSelectedPatient(patients.find(p => p.id === patientId));
    } catch (error) {
      console.error('Error fetching patient records:', error);
      setRecords(null);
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
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Access Patient Records</h2>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Patient
          </label>
          <select
            onChange={(e) => fetchPatientRecords(parseInt(e.target.value))}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md"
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

      {selectedPatient && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Patient Information: {selectedPatient.name}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="font-medium">{selectedPatient.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Phone</p>
              <p className="font-medium">{selectedPatient.phone || 'Not provided'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Date of Birth</p>
              <p className="font-medium">{selectedPatient.date_of_birth || 'Not provided'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Gender</p>
              <p className="font-medium">{selectedPatient.gender || 'Not provided'}</p>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="font-medium text-gray-900 mb-3">Medical Records</h4>
            {records && records.length > 0 ? (
              <div className="space-y-4">
                {records.map((record, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg">
                    <p className="font-medium">{record.diagnosis}</p>
                    <p className="text-sm text-gray-600">{record.date}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No medical records available.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientRecords;
