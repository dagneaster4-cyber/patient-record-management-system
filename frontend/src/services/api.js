import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials) => api.post('/login', credentials),
  register: (userData) => api.post('/register', userData),
  logout: () => api.post('/logout'),
  me: () => api.get('/me'),
};

export const adminAPI = {
  registerDoctor: (doctorData) => api.post('/admin/register-doctor', doctorData),
  registerStaff: (staffData) => api.post('/admin/register-staff', staffData),
  getDoctors: () => api.get('/admin/doctors'),
  getStaff: () => api.get('/admin/staff'),
  deleteStaff: (staffId) => api.delete(`/admin/staff/${staffId}`),
  deleteDoctor: (doctorId) => api.delete(`/admin/doctor/${doctorId}`),
};

export const doctorAPI = {
  getSchedule: () => api.get('/doctor/schedule'),
  getPatientHistory: (patientId) => api.get(`/doctor/patient/${patientId}/history`),
  createMedicalRecord: (recordData) => api.post('/doctor/medical-record', recordData),
  updateMedicalRecord: (recordId, recordData) => api.put(`/doctor/medical-record/${recordId}`, recordData),
};

export const patientAPI = {
  getDoctors: () => api.get('/patient/doctors'),
  bookAppointment: (appointmentData) => api.post('/patient/appointment', appointmentData),
  getAppointments: () => api.get('/patient/appointments'),
  cancelAppointment: (appointmentId) => api.put(`/patient/appointment/${appointmentId}/cancel`),
  makePayment: (paymentData) => api.post('/patient/payment', paymentData),
  getPayments: () => api.get('/patient/payments'),
  getMedicalHistory: () => api.get('/patient/medical-history'),
  getPrescriptions: () => api.get('/patient/prescriptions'),
};

export const staffAPI = {
  getPendingPayments: () => api.get('/staff/payments/pending'),
  processPayment: (paymentId, data) => api.put(`/staff/payment/${paymentId}/process`, data),
  getAllPayments: () => api.get('/staff/payments'),
  getPaymentStats: () => api.get('/staff/payments/stats'),
};

export const ehoAPI = {
  getDashboard: () => api.get('/eho/dashboard'),
  getPatients: () => api.get('/eho/patients'),
  getChatHistory: (patientId) => api.get(`/eho/chat/${patientId}`),
  sendMessage: (patientId, message) => api.post(`/eho/chat/${patientId}`, { message }),
  getActiveChats: () => api.get('/eho/chats'),
  getAppointments: () => api.get('/eho/appointments'),
  cancelAppointment: (appointmentId) => api.put(`/eho/appointment/${appointmentId}/cancel`),
  getPatientMedicalHistory: (patientId) => api.get(`/eho/patient/${patientId}/medical-history`),
  getReferrals: () => api.get('/eho/referrals'),
  createReferral: (referralData) => api.post('/eho/referrals', referralData),
  getPatientRecords: (patientId) => api.get(`/eho/patient/${patientId}/records`),
};

export default api;