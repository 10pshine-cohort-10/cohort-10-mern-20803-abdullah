import React, { useState, useEffect } from 'react';
import './App.css';
import api from './services/api';

function App() {
  const [healthStatus, setHealthStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    checkBackendHealth();
  }, []);

  const checkBackendHealth = async () => {
    try {
      setLoading(true);
      const response = await api.get('/health');
      setHealthStatus(response.data);
      setError(null);
    } catch (err) {
      setError('Unable to connect to backend server');
      console.error('Backend health check failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>📝 Notes Application</h1>
        <p>Full-Stack MERN Project - 10P SHINE Cohort 10</p>
      </header>

      <div className="container">
        <div className="status-card">
          <h2>Backend Status</h2>
          {loading ? (
            <p>Checking backend connection...</p>
          ) : error ? (
            <div className="error">
              <p>❌ {error}</p>
              <button onClick={checkBackendHealth}>Retry</button>
            </div>
          ) : (
            <div className="success">
              <p>✅ Backend is running</p>
              <p><strong>Status:</strong> {healthStatus?.status}</p>
              <p><strong>Message:</strong> {healthStatus?.message}</p>
              <p><strong>Time:</strong> {new Date(healthStatus?.timestamp).toLocaleString()}</p>
            </div>
          )}
        </div>

        <div className="info-card">
          <h2>Getting Started</h2>
          <ol>
            <li>Backend is running at <code>http://localhost:5000</code></li>
            <li>Frontend is running at <code>http://localhost:3000</code></li>
            <li>Start building your notes features!</li>
          </ol>
        </div>
      </div>
    </div>
  );
}

export default App;
