import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuditLogs = () => {
  const navigate = useNavigate();
  const [logs, setLogs] = useState([
    {
      id: 1,
      timestamp: new Date().toISOString(),
      user: 'admin@hospital.com',
      action: 'LOGIN',
      details: 'User logged in successfully',
      ipAddress: '192.168.1.1',
    },
    {
      id: 2,
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      user: 'doctor@hospital.com',
      action: 'CREATE_RECORD',
      details: 'Created medical record for patient Jane Doe',
      ipAddress: '192.168.1.2',
    },
    {
      id: 3,
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      user: 'patient@hospital.com',
      action: 'BOOK_APPOINTMENT',
      details: 'Booked appointment with Dr. John Smith',
      ipAddress: '192.168.1.3',
    },
  ]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (!token || !userStr) {
      navigate('/login');
      return;
    }
    
    const user = JSON.parse(userStr);
    if (user.role !== 'admin') {
      alert('Access Denied: Only administrators can view audit logs.');
      navigate('/dashboard');
    }
  }, [navigate]);

  const getActionBadgeColor = (action) => {
    switch (action) {
      case 'LOGIN':
        return 'bg-blue-100 text-blue-800';
      case 'LOGOUT':
        return 'bg-gray-100 text-gray-800';
      case 'CREATE_RECORD':
        return 'bg-green-100 text-green-800';
      case 'UPDATE_RECORD':
        return 'bg-yellow-100 text-yellow-800';
      case 'DELETE_RECORD':
        return 'bg-red-100 text-red-800';
      case 'BOOK_APPOINTMENT':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredLogs = filter === 'all' 
    ? logs 
    : logs.filter(log => log.action === filter);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Audit Logs</h2>
        <p className="mt-1 text-sm text-gray-600">
          View system activity and user actions
        </p>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-lg shadow p-4">
        <label htmlFor="filter" className="block text-sm font-medium text-gray-700 mb-2">
          Filter by Action
        </label>
        <select
          id="filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="block w-full md:w-64 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
        >
          <option value="all">All Actions</option>
          <option value="LOGIN">Login</option>
          <option value="LOGOUT">Logout</option>
          <option value="CREATE_RECORD">Create Record</option>
          <option value="UPDATE_RECORD">Update Record</option>
          <option value="DELETE_RECORD">Delete Record</option>
          <option value="BOOK_APPOINTMENT">Book Appointment</option>
        </select>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Timestamp
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Action
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  IP Address
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-4 text-center text-sm text-gray-500">
                    No logs found
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(log.timestamp).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {log.user}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getActionBadgeColor(log.action)}`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {log.details}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {log.ipAddress}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-gray-600">Total Logs</p>
            <p className="text-2xl font-semibold text-gray-900">{logs.length}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Filtered Logs</p>
            <p className="text-2xl font-semibold text-gray-900">{filteredLogs.length}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Last Activity</p>
            <p className="text-sm font-medium text-gray-900">
              {logs.length > 0 ? new Date(logs[0].timestamp).toLocaleString() : 'N/A'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditLogs;
