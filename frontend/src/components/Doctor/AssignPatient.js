import React, { useState, useEffect } from 'react';
import { doctorAPI } from '../../services/api';

const AssignPatient = () => {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [assignmentReason, setAssignmentReason] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Mock data for now
      setPatients([
        { id: 1, name: 'Almaz Tadesse', email: 'almaz@example.com', phone: '+251911234567' },
        { id: 2, name: 'Dawit Bekele', email: 'dawit@example.com', phone: '+251911234568' },
        { id: 3, name: 'Hanan Mohammed', email: 'hanan@example.com', phone: '+251911234569' },
        { id: 4, name: 'Tesfaye Girma', email: 'tesfaye@example.com', phone: '+251911234570' }
      ]);

      setDoctors([
        { id: 1, name: 'Dr. Hakim Yohannes', specialization: 'Cardiology' },
        { id: 2, name: 'Dr. Meron Assefa', specialization: 'General Medicine' },
        { id: 3, name: 'Dr. Yonas Kebede', specialization: 'Pediatrics' },
        { id: 4, name: 'Dr. Sara Ahmed', specialization: 'Dermatology' }
      ]);

      setAssignments([
        {
          id: 1,
          patient_name: 'Almaz Tadesse',
          doctor_name: 'Dr. Hakim Yohannes',
          reason: 'Cardiac consultation',
          assigned_date: '2024-01-25',
          status: 'active'
        },
        {
          id: 2,
          patient_name: 'Dawit Bekele',
          doctor_name: 'Dr. Meron Assefa',
          reason: 'General check-up',
          assigned_date: '2024-01-24',
          status: 'active'
        }
      ]);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAssignPatient = async (e) => {
    e.preventDefault();
    if (!selectedPatient || !selectedDoctor || !assignmentReason) {
      alert('Please fill in all fields');
      return;
    }

    try {
      const patient = patients.find(p => p.id === parseInt(selectedPatient));
      const doctor = doctors.find(d => d.id === parseInt(selectedDoctor));

      const newAssignment = {
        id: assignments.length + 1,
        patient_name: patient.name,
        doctor_name: doctor.name,
        reason: assignmentReason,
        assigned_date: new Date().toISOString().split('T')[0],
        status: 'active'
      };

      setAssignments([newAssignment, ...assignments]);
      setSelectedPatient('');
      setSelectedDoctor('');
      setAssignmentReason('');
      
      alert('Patient assigned successfully!');
    } catch (error) {
      console.error('Error assigning patient:', error);
      alert('Error assigning patient. Please try again.');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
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
      {/* Assignment Form */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Assign Patient to Doctor</h2>
          <p className="text-sm text-gray-600">Assign patients to appropriate doctors for specialized care</p>
        </div>

        <div className="p-6">
          <form onSubmit={handleAssignPatient} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Patient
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

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Assign to Doctor
                </label>
                <select
                  value={selectedDoctor}
                  onChange={(e) => setSelectedDoctor(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Choose a doctor...</option>
                  {doctors.map((doctor) => (
                    <option key={doctor.id} value={doctor.id}>
                      {doctor.name} - {doctor.specialization}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Assignment Reason
              </label>
              <textarea
                value={assignmentReason}
                onChange={(e) => setAssignmentReason(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Reason for assignment (e.g., specialized consultation, follow-up care, etc.)"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full md:w-auto px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
            >
              Assign Patient
            </button>
          </form>
        </div>
      </div>

      {/* Current Assignments */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Current Assignments</h3>
        </div>

        <div className="p-6">
          {assignments.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No patient assignments found.</p>
          ) : (
            <div className="space-y-4">
              {assignments.map((assignment) => (
                <div key={assignment.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4">
                        <div>
                          <h4 className="font-medium text-gray-900">{assignment.patient_name}</h4>
                          <p className="text-sm text-gray-600">Assigned to {assignment.doctor_name}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-900">{assignment.reason}</p>
                          <p className="text-sm text-gray-500">
                            Assigned on {new Date(assignment.assigned_date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(assignment.status)}`}>
                        {assignment.status}
                      </span>
                      <button className="text-blue-500 hover:text-blue-700 text-sm">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Assignment Statistics */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Assignment Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Total Assignments</h4>
            <p className="text-2xl font-bold text-blue-600">{assignments.length}</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <h4 className="font-medium text-green-900 mb-2">Active Assignments</h4>
            <p className="text-2xl font-bold text-green-600">
              {assignments.filter(a => a.status === 'active').length}
            </p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <h4 className="font-medium text-purple-900 mb-2">Available Doctors</h4>
            <p className="text-2xl font-bold text-purple-600">{doctors.length}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignPatient;