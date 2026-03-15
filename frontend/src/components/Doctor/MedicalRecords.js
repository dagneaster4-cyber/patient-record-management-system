import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { doctorAPI, patientAPI } from '../../services/api';

const MedicalRecords = () => {
  const [searchParams] = useSearchParams();
  const patientId = searchParams.get('patient');
  const appointmentId = searchParams.get('appointment');
  
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({
    patient_id: patientId || '',
    appointment_id: appointmentId || '',
    diagnosis: '',
    treatment: '',
    prescription: '',
    notes: '',
    vital_signs: {
      blood_pressure: '',
      heart_rate: '',
      temperature: '',
      weight: '',
      height: '',
    },
    allergies: [],
    medical_history: [],
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [newAllergy, setNewAllergy] = useState('');
  const [newHistory, setNewHistory] = useState('');

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      // This would need to be implemented in the backend to get all patients for the doctor
      const response = await patientAPI.getDoctors(); // Reusing this endpoint temporarily
      setPatients(response.data);
    } catch (error) {
      console.error('Error fetching patients:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('vital_signs.')) {
      const vitalSign = name.split('.')[1];
      setFormData({
        ...formData,
        vital_signs: {
          ...formData.vital_signs,
          [vitalSign]: value,
        },
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const addAllergy = () => {
    if (newAllergy.trim()) {
      setFormData({
        ...formData,
        allergies: [...formData.allergies, newAllergy.trim()],
      });
      setNewAllergy('');
    }
  };

  const removeAllergy = (index) => {
    setFormData({
      ...formData,
      allergies: formData.allergies.filter((_, i) => i !== index),
    });
  };

  const addHistory = () => {
    if (newHistory.trim()) {
      setFormData({
        ...formData,
        medical_history: [...formData.medical_history, newHistory.trim()],
      });
      setNewHistory('');
    }
  };

  const removeHistory = (index) => {
    setFormData({
      ...formData,
      medical_history: formData.medical_history.filter((_, i) => i !== index),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await doctorAPI.createMedicalRecord(formData);
      setMessage('Medical record created successfully!');
      // Reset form
      setFormData({
        patient_id: '',
        appointment_id: '',
        diagnosis: '',
        treatment: '',
        prescription: '',
        notes: '',
        vital_signs: {
          blood_pressure: '',
          heart_rate: '',
          temperature: '',
          weight: '',
          height: '',
        },
        allergies: [],
        medical_history: [],
      });
    } catch (error) {
      setMessage('Error creating medical record: ' + (error.response?.data?.message || error.message));
    }

    setLoading(false);
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Create Medical Record</h2>

      {message && (
        <div className={`mb-4 p-4 rounded-md ${
          message.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
        }`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Patient Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="patient_id" className="block text-sm font-medium text-gray-700">
              Patient
            </label>
            <select
              id="patient_id"
              name="patient_id"
              required
              value={formData.patient_id}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">Select a patient</option>
              {patients.map((patient) => (
                <option key={patient.id} value={patient.id}>
                  {patient.name} - {patient.email}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="appointment_id" className="block text-sm font-medium text-gray-700">
              Related Appointment (Optional)
            </label>
            <input
              type="text"
              id="appointment_id"
              name="appointment_id"
              value={formData.appointment_id}
              onChange={handleChange}
              placeholder="Appointment ID"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
        </div>

        {/* Medical Information */}
        <div className="space-y-4">
          <div>
            <label htmlFor="diagnosis" className="block text-sm font-medium text-gray-700">
              Diagnosis
            </label>
            <textarea
              id="diagnosis"
              name="diagnosis"
              rows={3}
              value={formData.diagnosis}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            />
          </div>

          <div>
            <label htmlFor="treatment" className="block text-sm font-medium text-gray-700">
              Treatment
            </label>
            <textarea
              id="treatment"
              name="treatment"
              rows={3}
              value={formData.treatment}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            />
          </div>

          <div>
            <label htmlFor="prescription" className="block text-sm font-medium text-gray-700">
              Prescription
            </label>
            <textarea
              id="prescription"
              name="prescription"
              rows={3}
              value={formData.prescription}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            />
          </div>

          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700">
              Additional Notes
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              value={formData.notes}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
        </div>

        {/* Vital Signs */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-3">Vital Signs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Blood Pressure</label>
              <input
                type="text"
                name="vital_signs.blood_pressure"
                value={formData.vital_signs.blood_pressure}
                onChange={handleChange}
                placeholder="120/80"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Heart Rate</label>
              <input
                type="text"
                name="vital_signs.heart_rate"
                value={formData.vital_signs.heart_rate}
                onChange={handleChange}
                placeholder="72 bpm"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Temperature</label>
              <input
                type="text"
                name="vital_signs.temperature"
                value={formData.vital_signs.temperature}
                onChange={handleChange}
                placeholder="98.6°F"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Weight</label>
              <input
                type="text"
                name="vital_signs.weight"
                value={formData.vital_signs.weight}
                onChange={handleChange}
                placeholder="70 kg"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Height</label>
              <input
                type="text"
                name="vital_signs.height"
                value={formData.vital_signs.height}
                onChange={handleChange}
                placeholder="175 cm"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
          </div>
        </div>

        {/* Allergies */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-3">Allergies</h3>
          <div className="flex space-x-2 mb-3">
            <input
              type="text"
              value={newAllergy}
              onChange={(e) => setNewAllergy(e.target.value)}
              placeholder="Add allergy"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            />
            <button
              type="button"
              onClick={addAllergy}
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.allergies.map((allergy, index) => (
              <span
                key={index}
                className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-red-100 text-red-800"
              >
                {allergy}
                <button
                  type="button"
                  onClick={() => removeAllergy(index)}
                  className="ml-2 text-red-600 hover:text-red-800"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Medical History */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-3">Medical History</h3>
          <div className="flex space-x-2 mb-3">
            <input
              type="text"
              value={newHistory}
              onChange={(e) => setNewHistory(e.target.value)}
              placeholder="Add medical history item"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            />
            <button
              type="button"
              onClick={addHistory}
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Add
            </button>
          </div>
          <div className="space-y-2">
            {formData.medical_history.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-md"
              >
                <span className="text-sm text-gray-900">{item}</span>
                <button
                  type="button"
                  onClick={() => removeHistory(index)}
                  className="text-red-600 hover:text-red-800"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
          >
            {loading ? 'Creating...' : 'Create Medical Record'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MedicalRecords;