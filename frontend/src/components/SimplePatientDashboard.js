import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SimplePatientDashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      navigate('/login');
      return;
    }
    
    try {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
    } catch (error) {
      console.error('Error parsing user data:', error);
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center' 
      }}>
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f3f4f6' }}>
      {/* Header */}
      <header style={{
        backgroundColor: '#1f2937',
        color: 'white',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem' }}>
          Patient Management System
        </h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span>Welcome, {user.name} ({user.role})</span>
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: '#374151',
              color: 'white',
              border: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ padding: '2rem' }}>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          padding: '2rem',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
        }}>
          <h2 style={{ color: '#1f2937', marginBottom: '1rem' }}>
            Patient Dashboard
          </h2>
          
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#374151', marginBottom: '0.5rem' }}>
              Your Information:
            </h3>
            <div style={{ 
              backgroundColor: '#f9fafb', 
              padding: '1rem', 
              borderRadius: '4px',
              border: '1px solid #e5e7eb'
            }}>
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Role:</strong> {user.role}</p>
              <p><strong>Phone:</strong> {user.phone || 'Not provided'}</p>
              <p><strong>Date of Birth:</strong> {user.date_of_birth || 'Not provided'}</p>
              <p><strong>Gender:</strong> {user.gender || 'Not provided'}</p>
            </div>
          </div>

          <div style={{
            padding: '1rem',
            backgroundColor: '#dcfce7',
            border: '1px solid #bbf7d0',
            borderRadius: '4px',
            color: '#166534'
          }}>
            <h4 style={{ margin: '0 0 0.5rem 0' }}>🎉 Login Successful!</h4>
            <p style={{ margin: 0 }}>
              You have successfully logged in to the Patient Management System. 
              The authentication is now working correctly!
            </p>
          </div>

          <div style={{ marginTop: '2rem' }}>
            <h3 style={{ color: '#374151', marginBottom: '1rem' }}>
              Quick Actions:
            </h3>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '1rem' 
            }}>
              <button style={{
                backgroundColor: '#3b82f6',
                color: 'white',
                border: 'none',
                padding: '1rem',
                borderRadius: '4px',
                cursor: 'pointer'
              }}>
                Book Appointment
              </button>
              <button style={{
                backgroundColor: '#10b981',
                color: 'white',
                border: 'none',
                padding: '1rem',
                borderRadius: '4px',
                cursor: 'pointer'
              }}>
                View Medical History
              </button>
              <button style={{
                backgroundColor: '#f59e0b',
                color: 'white',
                border: 'none',
                padding: '1rem',
                borderRadius: '4px',
                cursor: 'pointer'
              }}>
                Make Payment
              </button>
              <button style={{
                backgroundColor: '#8b5cf6',
                color: 'white',
                border: 'none',
                padding: '1rem',
                borderRadius: '4px',
                cursor: 'pointer'
              }}>
                Chat with EHO
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SimplePatientDashboard;