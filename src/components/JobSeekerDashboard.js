import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isAuthenticated, getUserRole } from '../api';
import './JobSeekerDashboard.css';

function JobSeekerDashboard() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check authentication
    if (!isAuthenticated() || getUserRole() !== 'seeker') {
      navigate('/login?role=seeker');
      return;
    }
    // For now, just show placeholder - full implementation would fetch from API
    setLoading(false);
  }, [navigate]);

  return (
    <div className="job-seeker-dashboard">
      <header>
        <h1>Job Seeker Dashboard</h1>
        <Link to="/" className="back-link">Back to Home</Link>
      </header>
      <div className="dashboard-content">
        <div className="actions-section">
          <Link to="/jobs" className="action-btn">Browse Jobs</Link>
          <Link to="/applications" className="action-btn">My Applications</Link>
        </div>
        <div className="applications-section">
          <h2>My Applications</h2>
          <div className="applications-list">
            {loading ? (
              <p>Loading...</p>
            ) : (
              <>
                <p>Connect to backend to view your applications.</p>
                <p>API endpoint: GET /api/seeker/applications/ (to be implemented)</p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobSeekerDashboard;
