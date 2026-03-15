import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MainPortal = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };
  const systems = [
    {
      title: 'Patient System',
      description: 'Assign patients to doctors, manage appointments, process payments',
      icon: '/pat.jpg', // Using your patient photo
      color: 'indigo',
      loginPath: '/patient/dashboard',
      registerPath: '/register',
      features: ['Assign Patient to Doctor', 'Manage Appointments', 'Payment Process']
    },
    {
      title: 'Doctor System',
      description: 'View patient history, manage schedule, update records, assign patients',
      icon: '/doc.jnp.jpg', // Using your doctor photo
      color: 'blue',
      loginPath: '/doctor/dashboard',
      registerPath: '/doctor/register',
      features: ['View Patient History', 'View Schedule', 'Update Record', 'Assign Patient to Doctor', 'Manage Appointments', 'Write Prescription']
    },
    {
      title: 'Staff System',
      description: 'Process payments, manage appointments, cancel appointments, view medical history',
      icon: '/staff.jpg', // Using your staff photo
      color: 'green',
      loginPath: '/staff/dashboard',
      registerPath: '/staff/register',
      features: ['Payment Process', 'Manage Appointments', 'Cancel Appointments', 'View Medical History', 'View Prescription']
    },
    {
      title: 'EHO System',
      description: 'Chat with patients, manage referrals, access patient records, view notifications',
      icon: '/eho.jpg', // Using your EHO photo
      color: 'purple',
      loginPath: '/eho/dashboard',
      registerPath: '/eho/register',
      features: ['Chat with Patients', 'Manage Referrals', 'Access Patient Records', 'Manage Office Profile', 'View Notifications']
    },
    {
      title: 'Admin System',
      description: 'Register doctors and staff, manage users, view system reports, manage settings',
      icon: '/admin.jpg', // Using your admin photo
      color: 'red',
      loginPath: '/admin/dashboard',
      registerPath: '/admin/register',
      features: ['Register Doctor', 'Register Staff', 'View System Report', 'Manage System Setting', 'View Audit Logs', 'Manage Users']
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      indigo: {
        bg: 'bg-indigo-50',
        border: 'border-indigo-200',
        text: 'text-indigo-900',
        button: 'bg-indigo-600 hover:bg-indigo-700',
        accent: 'text-indigo-600'
      },
      blue: {
        bg: 'bg-blue-50',
        border: 'border-blue-200',
        text: 'text-blue-900',
        button: 'bg-blue-600 hover:bg-blue-700',
        accent: 'text-blue-600'
      },
      green: {
        bg: 'bg-green-50',
        border: 'border-green-200',
        text: 'text-green-900',
        button: 'bg-green-600 hover:bg-green-700',
        accent: 'text-green-600'
      },
      purple: {
        bg: 'bg-purple-50',
        border: 'border-purple-200',
        text: 'text-purple-900',
        button: 'bg-purple-600 hover:bg-purple-700',
        accent: 'text-purple-600'
      },
      red: {
        bg: 'bg-red-50',
        border: 'border-red-200',
        text: 'text-red-900',
        button: 'bg-red-600 hover:bg-red-700',
        accent: 'text-red-600'
      }
    };
    return colors[color];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 via-blue-100 to-blue-300 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-end mb-4">
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-200"
          >
            Logout
          </button>
        </div>
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-blue-900 mb-4">
            Patient Record Management System
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-800 mx-auto rounded"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {systems.map((system, index) => {
            const colors = getColorClasses(system.color);
            return (
              <div
                key={index}
                className={`${colors.bg} ${colors.border} border-2 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}
              >
                <div className="text-center mb-6">
                  {/* Check if icon is emoji or image path */}
                  {system.icon.startsWith('/') ? (
                    <div className="mb-4">
                      <img 
                        src={system.icon} 
                        alt={`${system.title} Icon`} 
                        className={`mx-auto rounded-full object-cover shadow-lg border-4 ${
                          system.color === 'blue' ? 'border-blue-300' : 
                          system.color === 'indigo' ? 'border-indigo-300' :
                          system.color === 'green' ? 'border-green-300' :
                          system.color === 'purple' ? 'border-purple-300' :
                          system.color === 'red' ? 'border-red-300' :
                          'border-gray-300'
                        }`}
                        style={{ width: '150px', height: '150px' }}
                      />
                    </div>
                  ) : (
                    <div className="mb-4">
                      <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full border-4 ${
                        system.color === 'blue' ? 'border-blue-300 bg-blue-50' : 
                        system.color === 'indigo' ? 'border-indigo-300 bg-indigo-50' :
                        system.color === 'green' ? 'border-green-300 bg-green-50' :
                        system.color === 'purple' ? 'border-purple-300 bg-purple-50' :
                        system.color === 'red' ? 'border-red-300 bg-red-50' :
                        'border-gray-300 bg-gray-50'
                      } shadow-lg`}>
                        <span className="text-4xl">{system.icon}</span>
                      </div>
                    </div>
                  )}
                  <h2 className={`text-2xl font-bold ${colors.text} mb-2`}>
                    {system.title}
                  </h2>
                  <p className="text-gray-600 text-sm">
                    {system.description}
                  </p>
                </div>

                <div className="mb-6">
                  <h3 className={`text-sm font-semibold ${colors.accent} mb-3`}>
                    Key Features:
                  </h3>
                  <ul className="space-y-1">
                    {system.features.map((feature, idx) => (
                      <li key={idx} className="text-xs text-gray-600 flex items-center">
                        <span className={`w-1.5 h-1.5 ${colors.button} rounded-full mr-2`}></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <Link
                    to={system.loginPath}
                    className={`w-full ${colors.button} text-white py-2 px-4 rounded-lg font-medium text-sm transition-colors duration-200 block text-center`}
                  >
                    Access {system.title}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MainPortal;