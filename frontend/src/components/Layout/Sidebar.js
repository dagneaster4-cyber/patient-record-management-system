import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const getMenuItems = () => {
    switch (user?.role) {
      case 'admin':
        return [
          { path: '/admin/dashboard', label: 'Dashboard' },
          { path: '/admin/profile', label: 'My Profile' },
          { path: '/admin/register-doctor', label: 'Register Doctor' },
          { path: '/admin/register-staff', label: 'Register Staff' },
          { path: '/admin/doctors', label: 'View Doctors' },
          { path: '/admin/staff', label: 'View Staff' },
          { path: '/admin/system-reports', label: 'View System Report' },
          { path: '/admin/system-settings', label: 'Manage System Setting' },
          { path: '/admin/audit-logs', label: 'View Audit Logs' },
          { path: '/admin/manage-users', label: 'Manage Users' },
        ];
      case 'doctor':
        return [
          { path: '/doctor/dashboard', label: 'Dashboard' },
          { path: '/doctor/profile', label: 'My Profile' },
          { path: '/doctor/patients', label: 'View Patient History' },
          { path: '/doctor/schedule', label: 'View Schedule' },
          { path: '/doctor/records', label: 'Update Record' },
          { path: '/doctor/assign-patient', label: 'Assign Patient to Doctor' },
          { path: '/doctor/appointments', label: 'Manage Appointments' },
          { path: '/doctor/prescriptions', label: 'Write Prescription' },
        ];
      case 'patient':
        return [
          { path: '/patient/dashboard', label: 'Dashboard' },
          { path: '/patient/profile', label: 'My Profile' },
          { path: '/patient/book-appointment', label: 'Book Appointment' },
          { path: '/patient/appointments', label: 'My Appointments' },
          { path: '/patient/payments', label: 'Make Payment' },
          { path: '/patient/chat', label: 'Chat with EHO' },
          { path: '/patient/medical-history', label: 'View Medical History' },
          { path: '/patient/prescriptions', label: 'View Prescription' },
          { path: '/patient/receipts', label: 'Download Receipt' },
        ];
      case 'staff':
        return [
          { path: '/staff/dashboard', label: 'Dashboard' },
          { path: '/staff/profile', label: 'My Profile' },
          { path: '/staff/payments', label: 'Payment Process' },
          { path: '/staff/appointments', label: 'Manage Appointments' },
          { path: '/staff/cancel-appointments', label: 'Cancel Appointments' },
          { path: '/staff/medical-history', label: 'View Medical History' },
          { path: '/staff/prescriptions', label: 'View Prescription' },
        ];
      case 'eho':
        return [
          { path: '/eho/dashboard', label: 'Dashboard' },
          { path: '/eho/profile', label: 'My Profile' },
          { path: '/eho/patients', label: 'View Patients' },
          { path: '/eho/chats', label: 'Chat with Patients' },
          { path: '/eho/appointments', label: 'Manage Appointments' },
          { path: '/eho/medical-history', label: 'View Medical History' },
          { path: '/eho/referrals', label: 'Manage Referrals' },
          { path: '/eho/patient-records', label: 'Access Patient Records' },
          { path: '/eho/office-profile', label: 'Manage Office Profile' },
          { path: '/eho/notifications', label: 'View Notifications' },
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  return (
    <div className="bg-white bg-opacity-90 backdrop-blur-sm w-64 min-h-screen shadow-lg border-r border-slate-200">
      <div className="p-4">
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`block px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                location.pathname === item.path
                  ? 'bg-slate-600 text-white shadow-md'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;