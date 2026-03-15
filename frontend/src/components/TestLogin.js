import React, { useState } from 'react';
import axios from 'axios';

const TestLogin = () => {
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const testCors = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:8000/api/test-cors');
      setResult('CORS Test: ' + JSON.stringify(response.data, null, 2));
    } catch (error) {
      setResult('CORS Error: ' + error.message + '\n' + JSON.stringify(error.response?.data, null, 2));
    }
    setLoading(false);
  };

  const testAuth = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:8000/api/test-auth');
      setResult('Auth Test: ' + JSON.stringify(response.data, null, 2));
    } catch (error) {
      setResult('Auth Error: ' + error.message + '\n' + JSON.stringify(error.response?.data, null, 2));
    }
    setLoading(false);
  };

  const testLogin = async () => {
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8000/api/login', {
        email: 'patient@hospital.com',
        password: 'patient123'
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      setResult('Login Test: SUCCESS\n' + JSON.stringify(response.data, null, 2));
    } catch (error) {
      setResult('Login Error: ' + error.message + '\n' + JSON.stringify(error.response?.data, null, 2));
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'monospace' }}>
      <h2>API Test Page</h2>
      <div style={{ marginBottom: '20px' }}>
        <button onClick={testCors} disabled={loading} style={{ marginRight: '10px' }}>
          Test CORS
        </button>
        <button onClick={testAuth} disabled={loading} style={{ marginRight: '10px' }}>
          Test Auth
        </button>
        <button onClick={testLogin} disabled={loading}>
          Test Login
        </button>
      </div>
      <pre style={{ 
        background: '#f5f5f5', 
        padding: '10px', 
        border: '1px solid #ccc',
        whiteSpace: 'pre-wrap',
        minHeight: '200px'
      }}>
        {loading ? 'Loading...' : result || 'Click a button to test'}
      </pre>
    </div>
  );
};

export default TestLogin;