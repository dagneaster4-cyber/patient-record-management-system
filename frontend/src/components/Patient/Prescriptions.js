import React, { useState, useEffect } from 'react';
import { patientAPI } from '../../services/api';

const Prescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const fetchPrescriptions = async () => {
    try {
      const response = await patientAPI.getPrescriptions();
      setPrescriptions(response.data);
    } catch (error) {
      console.error('Error fetching prescriptions:', error);
      // Fallback to empty if API fails
      setPrescriptions([]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'expired':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center">Loading prescriptions...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">My Prescriptions</h2>
          <p className="text-sm text-gray-600">View and manage your medication prescriptions</p>
        </div>

        <div className="p-6">
          {prescriptions.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No prescriptions found.</p>
          ) : (
            <div className="space-y-6">
              {prescriptions.map((prescription) => (
                <div key={prescription.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">
                        Prescription #{prescription.id}
                      </h3>
                      <p className="text-sm text-gray-600">Prescribed by Dr. {prescription.doctor_name}</p>
                    </div>
                    <div className="text-right">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(prescription.status)}`}>
                        {prescription.status}
                      </span>
                      <p className="text-sm text-gray-500 mt-1">
                        {new Date(prescription.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {/* Medications */}
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-3">Medications</h4>
                    <div className="space-y-3">
                      {prescription.medications.map((med, index) => (
                        <div key={index} className="bg-gray-50 p-4 rounded-lg">
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div>
                              <p className="font-medium text-gray-900">{med.name}</p>
                              <p className="text-sm text-gray-600">Medication</p>
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{med.dosage}</p>
                              <p className="text-sm text-gray-600">Dosage</p>
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{med.frequency}</p>
                              <p className="text-sm text-gray-600">Frequency</p>
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{med.duration}</p>
                              <p className="text-sm text-gray-600">Duration</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Instructions */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Instructions</h4>
                    <p className="text-sm text-gray-700 bg-blue-50 p-3 rounded">
                      {prescription.instructions}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="mt-4 flex space-x-3">
                    <button className="px-4 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors">
                      Download Prescription
                    </button>
                    {prescription.status === 'active' && (
                      <button className="px-4 py-2 bg-green-500 text-white text-sm rounded hover:bg-green-600 transition-colors">
                        Set Reminder
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Prescription Summary */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Prescription Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-green-50 rounded-lg">
            <h4 className="font-medium text-green-900 mb-2">Active Prescriptions</h4>
            <p className="text-2xl font-bold text-green-600">
              {prescriptions.filter(p => p.status === 'active').length}
            </p>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Completed</h4>
            <p className="text-2xl font-bold text-blue-600">
              {prescriptions.filter(p => p.status === 'completed').length}
            </p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <h4 className="font-medium text-purple-900 mb-2">Total Medications</h4>
            <p className="text-2xl font-bold text-purple-600">
              {prescriptions.reduce((total, p) => total + p.medications.length, 0)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Prescriptions;