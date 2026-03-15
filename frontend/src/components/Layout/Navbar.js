import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  // Function to get display name
  const getDisplayName = () => {
    return user?.name || 'User';
  };

  return (
    <nav className="bg-gradient-to-r from-slate-700 to-gray-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-bold">Patient Management System</h1>
            <Link
              to="/portal"
              className="bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Back to Portal
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-sm">
              Welcome, {getDisplayName()} ({user?.role})
            </span>
            <button
              onClick={handleLogout}
              className="bg-slate-800 hover:bg-slate-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;