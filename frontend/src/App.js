import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout/Layout';
import MainPortal from './components/MainPortal';
import TestLogin from './components/TestLogin';
import SimpleLogin from './components/SimpleLogin';
import SimplePatientDashboard from './components/SimplePatientDashboard';
import UnifiedLogin from './components/Auth/UnifiedLogin';

// Patient Components
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';

// Doctor Components
import DoctorLogin from './components/Auth/DoctorLogin';
import DoctorRegister from './components/Auth/DoctorRegister';

// Staff Components
import StaffLogin from './components/Auth/StaffLogin';
import StaffRegister from './components/Auth/StaffRegister';

// EHO Components
import EHOLogin from './components/Auth/EHOLogin';
import EHORegister from './components/Auth/EHORegister';

// Admin Components
import AdminLogin from './components/Auth/AdminLogin';
import AdminRegister from './components/Auth/AdminRegister';

// Dashboard Components
import AdminDashboard from './components/Admin/AdminDashboard';
import AdminProfile from './components/Admin/AdminProfile';
import RegisterDoctor from './components/Admin/RegisterDoctor';
import RegisterStaff from './components/Admin/RegisterStaff';
import DoctorsList from './components/Admin/DoctorsList';
import StaffList from './components/Admin/StaffList';
import SystemReports from './components/Admin/SystemReports';
import SystemSettings from './components/Admin/SystemSettings';
import ManageUsers from './components/Admin/ManageUsers';
import AuditLogs from './components/Admin/AuditLogs';

import DoctorDashboard from './components/Doctor/DoctorDashboard';
import Schedule from './components/Doctor/Schedule';
import PatientHistory from './components/Doctor/PatientHistory';
import PatientsList from './components/Doctor/PatientsList';
import MedicalRecords from './components/Doctor/MedicalRecords';
import AssignPatient from './components/Doctor/AssignPatient';
import Prescriptions from './components/Doctor/Prescriptions';
import DoctorProfile from './components/Doctor/DoctorProfile';

import PatientDashboard from './components/Patient/PatientDashboard';
import PatientProfile from './components/Patient/PatientProfile';
import BookAppointment from './components/Patient/BookAppointment';
import Appointments from './components/Patient/Appointments';
import Payments from './components/Patient/Payments';
import ChatWithEHO from './components/Patient/ChatWithEHO';
import MedicalHistory from './components/Patient/MedicalHistory';
import PatientPrescriptions from './components/Patient/Prescriptions';
import Receipts from './components/Patient/Receipts';

import StaffDashboard from './components/Staff/StaffDashboard';
import StaffProfile from './components/Staff/StaffProfile';
import ProcessPayments from './components/Staff/ProcessPayments';
import PaymentHistory from './components/Staff/PaymentHistory';
import ManageAppointments from './components/Staff/ManageAppointments';
import CancelAppointments from './components/Staff/CancelAppointments';
import StaffMedicalHistory from './components/Staff/StaffMedicalHistory';
import StaffPrescriptions from './components/Staff/StaffPrescriptions';

import EHODashboard from './components/EHO/EHODashboard';
import EHOProfile from './components/EHO/EHOProfile';
import PatientList from './components/EHO/PatientList';
import PatientChat from './components/EHO/PatientChat';
import ChatList from './components/EHO/ChatList';
import EHOAppointments from './components/EHO/Appointments';
import EHOMedicalHistory from './components/EHO/MedicalHistory';
import EHOReferrals from './components/EHO/Referrals';
import EHOPatientRecords from './components/EHO/PatientRecords';
import EHOOfficeProfile from './components/EHO/OfficeProfile';
import EHONotifications from './components/EHO/Notifications';

// Dashboard components (role-based routing)
const Dashboard = () => {
  const { user } = useAuth();
  
  // Redirect based on user role
  if (user?.role === 'patient') {
    return <Navigate to="/patient/dashboard" replace />;
  } else if (user?.role === 'doctor') {
    return <Navigate to="/doctor/dashboard" replace />;
  } else if (user?.role === 'staff') {
    return <Navigate to="/staff/dashboard" replace />;
  } else if (user?.role === 'eho') {
    return <Navigate to="/eho/dashboard" replace />;
  } else if (user?.role === 'admin') {
    return <Navigate to="/admin/dashboard" replace />;
  }
  
  // Fallback to portal if role is not recognized
  return <Navigate to="/portal" replace />;
};

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }
  
  return isAuthenticated ? children : <Navigate to="/login" />;
};

const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }
  
  return !isAuthenticated ? children : <Navigate to="/dashboard" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Redirect root to login */}
            <Route path="/" element={<Navigate to="/login" />} />
            
            {/* Main Portal - shown after login */}
            <Route 
              path="/portal" 
              element={
                <ProtectedRoute>
                  <MainPortal />
                </ProtectedRoute>
              } 
            />
            
            {/* Test Route */}
            <Route path="/test" element={<TestLogin />} />
            
            {/* Simple Login Route */}
            <Route path="/simple-login" element={<SimpleLogin />} />
            
            {/* Simple Patient Dashboard */}
            <Route path="/simple-dashboard" element={<SimplePatientDashboard />} />
            
            {/* Unified Login for All Users */}
            <Route 
              path="/login" 
              element={
                <PublicRoute>
                  <UnifiedLogin />
                </PublicRoute>
              } 
            />
            
            {/* Legacy Login Routes - redirect to unified login */}
            <Route path="/patient/login" element={<Navigate to="/login" />} />
            <Route path="/doctor/login" element={<Navigate to="/login" />} />
            <Route path="/admin/login" element={<Navigate to="/login" />} />
            <Route path="/staff/login" element={<Navigate to="/login" />} />
            <Route path="/eho/login" element={<Navigate to="/login" />} />
            {/* Registration Routes */}
            <Route 
              path="/register" 
              element={
                <PublicRoute>
                  <Register />
                </PublicRoute>
              } 
            />
            
            {/* Doctor System Routes */}
            {/* Doctor Registration */}
            <Route 
              path="/doctor/register" 
              element={
                <PublicRoute>
                  <DoctorRegister />
                </PublicRoute>
              } 
            />
            
            {/* Staff Registration */}
            {/* Staff Registration */}
            <Route 
              path="/staff/register" 
              element={
                <PublicRoute>
                  <StaffRegister />
                </PublicRoute>
              } 
            />
            
            {/* EHO Registration */}
            {/* EHO Registration */}
            <Route 
              path="/eho/register" 
              element={
                <PublicRoute>
                  <EHORegister />
                </PublicRoute>
              } 
            />
            
            {/* Admin Registration */}
            {/* Admin Registration */}
            <Route 
              path="/admin/register" 
              element={
                <PublicRoute>
                  <AdminRegister />
                </PublicRoute>
              } 
            />
            
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <Dashboard />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            
            {/* Admin Routes */}
            <Route 
              path="/admin/dashboard" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <AdminDashboard />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/profile" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <AdminProfile />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/register-doctor" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <RegisterDoctor />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/register-staff" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <RegisterStaff />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/doctors" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <DoctorsList />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/staff" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <StaffList />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/system-reports" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <SystemReports />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/system-settings" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <SystemSettings />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/manage-users" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <ManageUsers />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/audit-logs" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <AuditLogs />
                  </Layout>
                </ProtectedRoute>
              } 
            />

            {/* Doctor Routes */}
            <Route 
              path="/doctor/dashboard" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <DoctorDashboard />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/doctor/profile" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <DoctorProfile />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/doctor/patients" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <PatientsList />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/doctor/schedule" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <Schedule />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/doctor/records" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <MedicalRecords />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/doctor/assign-patient" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <AssignPatient />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/doctor/prescriptions" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <Prescriptions />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/doctor/patient/:patientId/history" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <PatientHistory />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/doctor/records/create" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <MedicalRecords />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            
            {/* Patient Routes */}
            <Route 
              path="/patient/dashboard" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <PatientDashboard />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/patient/profile" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <PatientProfile />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/patient/book-appointment" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <BookAppointment />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/patient/payments" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <Payments />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/patient/chat" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <ChatWithEHO />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/patient/medical-history" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <MedicalHistory />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/patient/prescriptions" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <PatientPrescriptions />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/patient/receipts" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <Receipts />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/patient/appointments" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <Appointments />
                  </Layout>
                </ProtectedRoute>
              } 
            />

            {/* Staff Routes */}
            <Route 
              path="/staff/dashboard" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <StaffDashboard />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/staff/profile" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <StaffProfile />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/staff/payments" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <ProcessPayments />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/staff/payment-history" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <PaymentHistory />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/staff/appointments" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <ManageAppointments />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/staff/cancel-appointments" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <CancelAppointments />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/staff/medical-history" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <StaffMedicalHistory />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/staff/prescriptions" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <StaffPrescriptions />
                  </Layout>
                </ProtectedRoute>
              } 
            />

            {/* EHO Routes */}
            <Route 
              path="/eho/dashboard" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <EHODashboard />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/eho/profile" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <EHOProfile />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/eho/patients" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <PatientList />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/eho/chats" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <ChatList />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/eho/chat/:patientId" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <PatientChat />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/eho/appointments" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <EHOAppointments />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/eho/medical-history" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <EHOMedicalHistory />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/eho/referrals" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <EHOReferrals />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/eho/patient-records" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <EHOPatientRecords />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/eho/office-profile" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <EHOOfficeProfile />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/eho/notifications" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <EHONotifications />
                  </Layout>
                </ProtectedRoute>
              } 
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;