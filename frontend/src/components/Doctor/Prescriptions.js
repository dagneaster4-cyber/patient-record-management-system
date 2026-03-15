import React, { useState, useEffect } from 'react';
import { doctorAPI } from '../../services/api';

const Prescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState('');
  const [medications, setMedications] = useState([{ name: '', dosage: '', frequency: '', duration: '' }]);
  const [instructions, setInstructions] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Mock data for now
      setPatients([
        { id: 1, name: 'Almaz Tadesse', email: 'almaz@example.com' },
        { id: 2, name: 'Dawit Bekele', email: 'dawit@example.com' },
        { id: 3, name: 'Hanan Mohammed', email: 'hanan@example.com' },
        { id: 4, name: 'Tesfaye Girma', email: 'tesfaye@example.com' }
      ]);

      setPrescriptions([
        {
          id: 1,
          patient_name: 'Almaz Tadesse',
          date: '2024-01-25',
          medications: [
            { name: 'Amlodipine', dosage: '5mg', frequency: 'Once daily', duration: '30 days' },
            { name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', duration: '30 days' }
          ],
          instructions: 'Take with food. Monitor blood pressure regularly.',
          status: 'active'
        },
        {
          id: 2,
          patient_name: 'Dawit Bekele',
          date: '2024-01-20',
          medications: [
            { name: 'Paracetamol', dosage: '500mg', frequency: 'As needed', duration: '7 days' }
          ],
          instructions: 'Take when experiencing fever or pain. Do not exceed 4 doses per day.',
          status: 'completed'
        }
      ]);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const addMedication = () => {
    setMedications([...medications, { name: '', dosage: '', frequency: '', duration: '' }]);
  };

  const removeMedication = (index) => {
    if (medications.length > 1) {
      setMedications(medications.filter((_, i) => i !== index));
    }
  };

  const updateMedication = (index, field, value) => {
    const updatedMedications = medications.map((med, i) => 
      i === index ? { ...med, [field]: value } : med
    );
    setMedications(updatedMedications);
  };

  const handleSubmitPrescription = async (e) => {
    e.preventDefault();
    if (!selectedPatient || !instructions) {
      alert('Please fill in all required fields');
      return;
    }

    const validMedications = medications.filter(med => 
      med.name && med.dosage && med.frequency && med.duration
    );

    if (validMedications.length === 0) {
      alert('Please add at least one complete medication');
      return;
    }

    try {
      const patient = patients.find(p => p.id === parseInt(selectedPatient));
      const newPrescription = {
        id: prescriptions.length + 1,
        patient_name: patient.name,
        date: new Date().toISOString().split('T')[0],
        medications: validMedications,
        instructions,
        status: 'active'
      };

      setPrescriptions([newPrescription, ...prescriptions]);
      setSelectedPatient('');
      setMedications([{ name: '', dosage: '', frequency: '', duration: '' }]);
      setInstructions('');
      
      alert('Prescription created successfully!');
    } catch (error) {
      console.error('Error creating prescription:', error);
      alert('Error creating prescription. Please try again.');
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
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Write Prescription Form */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Write Prescription</h2>
          <p className="text-sm text-gray-600">Create new prescription for patients</p>
        </div>

        <div className="p-6">
          <form onSubmit={handleSubmitPrescription} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Patient *
              </label>
              <select
                value={selectedPatient}
                onChange={(e) => setSelectedPatient(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Choose a patient...</option>
                {patients.map((patient) => (
                  <option key={patient.id} value={patient.id}>
                    {patient.name} - {patient.email}
                  </option>
                ))}
              </select>
            </div>

            {/* Medications */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Medications *
                </label>
                <button
                  type="button"
                  onClick={addMedication}
                  className="px-3 py-1 bg-green-500 text-white text-sm rounded hover:bg-green-600 transition-colors"
                >
                  Add Medication
                </button>
              </div>

              <div className="space-y-4">
                {medications.map((medication, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-medium text-gray-900">Medication {index + 1}</h4>
                      {medications.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeMedication(index)}
                          className="text-red-500 hover:text-red-700 text-sm"
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Medication Name
                        </label>
                        <input
                          type="text"
                          value={medication.name}
                          onChange={(e) => updateMedication(index, 'name', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="e.g., Paracetamol"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Dosage
                        </label>
                        <input
                          type="text"
                          value={medication.dosage}
                          onChange={(e) => updateMedication(index, 'dosage', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="e.g., 500mg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Frequency
                        </label>
                        <input
                          type="text"
                          value={medication.frequency}
                          onChange={(e) => updateMedication(index, 'frequency', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="e.g., Twice daily"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Duration
                        </label>
                        <input
                          type="text"
                          value={medication.duration}
                          onChange={(e) => updateMedication(index, 'duration', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="e.g., 7 days"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Instructions *
              </label>
              <textarea
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Special instructions for the patient (e.g., take with food, avoid alcohol, etc.)"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full md:w-auto px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
            >
              Create Prescription
            </button>
          </form>
        </div>
      </div>

      {/* Recent Prescriptions */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Recent Prescriptions</h3>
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
                      <h4 className="text-lg font-medium text-gray-900">
                        {prescription.patient_name}
                      </h4>
                      <p className="text-sm text-gray-600">
                        Prescribed on {new Date(prescription.date).toLocaleDateString()}
                      </p>
                    </div>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(prescription.status)}`}>
                      {prescription.status}
                    </span>
                  </div>

                  <div className="mb-4">
                    <h5 className="font-medium text-gray-900 mb-3">Medications</h5>
                    <div className="space-y-2">
                      {prescription.medications.map((med, index) => (
                        <div key={index} className="bg-gray-50 p-3 rounded">
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-2 text-sm">
                            <div><strong>{med.name}</strong></div>
                            <div>{med.dosage}</div>
                            <div>{med.frequency}</div>
                            <div>{med.duration}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h5 className="font-medium text-gray-900 mb-2">Instructions</h5>
                    <p className="text-sm text-gray-700 bg-blue-50 p-3 rounded">
                      {prescription.instructions}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Prescriptions;