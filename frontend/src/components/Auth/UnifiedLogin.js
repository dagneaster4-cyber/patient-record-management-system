import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const UnifiedLogin = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await login(formData);
      
      if (result.success) {
        // Get user data from localStorage to determine role
        const userData = JSON.parse(localStorage.getItem('user'));
        const userRole = userData?.role;
        
        // Redirect based on user role
        if (userRole === 'patient') {
          navigate('/patient/dashboard');
        } else if (userRole === 'doctor') {
          navigate('/doctor/dashboard');
        } else if (userRole === 'staff') {
          navigate('/staff/dashboard');
        } else if (userRole === 'eho') {
          navigate('/eho/dashboard');
        } else if (userRole === 'admin') {
          navigate('/admin/dashboard');
        } else {
          // Fallback to portal if role is not recognized
          navigate('/portal');
        }
      } else {
        setError(result.error || 'Login failed');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Network error: Unable to connect to server');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-br from-blue-100 to-blue-200">
      {/* Background Image - 100x100 and Centered */}
      <img 
        src="/pa.jpg" 
        alt="Background" 
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-20"
        style={{ width: '100px', height: '100px' }}
      />
      
      <div className="max-w-md w-full space-y-8 relative z-10">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-blue-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
            <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome Back
          </h1>
          <h2 className="text-xl font-semibold text-gray-700 mb-1">
            Patient Record Management System
          </h2>
          <p className="text-sm text-gray-600">
            Sign in with your credentials
          </p>
        </div>
        
        <form className="mt-8 space-y-6 bg-white rounded-xl shadow-2xl p-8" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
              <div className="flex">
                <svg className="h-5 w-5 text-red-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <span className="text-sm">{error}</span>
              </div>
            </div>
          )}
          
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="appearance-none relative block w-full pl-10 pr-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                  placeholder="Enter your email address"
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="appearance-none relative block w-full pl-10 pr-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                  placeholder="Enter your password"
                />
              </div>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {loading && (
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              )}
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </div>

          <div className="text-center mt-6">
            <p className="text-sm text-gray-600 mb-3">Don't have an account? Register below:</p>
            <div className="overflow-hidden rounded-lg border border-gray-200 shadow-sm">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Role
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-3 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <img 
                            src="/admin.jpg" 
                            alt="Admin" 
                            className="h-10 w-10 rounded-full object-cover border-2 border-red-300"
                          />
                        </div>
                        <span className="ml-3 text-sm font-medium text-gray-900">Admin</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap text-sm">
                      <Link
                        to="/admin/register"
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Register as Admin →
                      </Link>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-3 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <img 
                            src="/doc.jnp.jpg" 
                            alt="Doctor" 
                            className="h-10 w-10 rounded-full object-cover border-2 border-green-300"
                          />
                        </div>
                        <span className="ml-3 text-sm font-medium text-gray-900">Doctor</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap text-sm">
                      <Link
                        to="/doctor/register"
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Register as Doctor →
                      </Link>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-3 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <img 
                            src="/staff.jpg" 
                            alt="Staff" 
                            className="h-10 w-10 rounded-full object-cover border-2 border-purple-300"
                          />
                        </div>
                        <span className="ml-3 text-sm font-medium text-gray-900">Staff</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap text-sm">
                      <Link
                        to="/staff/register"
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Register as Staff →
                      </Link>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-3 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <img 
                            src="/eho.jpg" 
                            alt="EHO" 
                            className="h-10 w-10 rounded-full object-cover border-2 border-orange-300"
                          />
                        </div>
                        <span className="ml-3 text-sm font-medium text-gray-900">EHO</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap text-sm">
                      <Link
                        to="/eho/register"
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Register as EHO →
                      </Link>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-3 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <img 
                            src="/pat.jpg" 
                            alt="Patient" 
                            className="h-10 w-10 rounded-full object-cover border-2 border-blue-300"
                          />
                        </div>
                        <span className="ml-3 text-sm font-medium text-gray-900">Patient</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap text-sm">
                      <Link
                        to="/register"
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Register as Patient →
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UnifiedLogin;