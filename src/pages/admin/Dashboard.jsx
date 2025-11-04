import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    events: 0,
    team: 0,
    gallery: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await api.getDashboardStats();
      setStats(data);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <a href="/" target="_blank" className="view-site-button">
          View Website
        </a>
      </div>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Events</h3>
          {isLoading ? (
            <p className="stat-loading">Loading...</p>
          ) : (
            <p className="stat-number">{stats.events}</p>
          )}
        </div>
        <div className="stat-card">
          <h3>Team Members</h3>
          {isLoading ? (
            <p className="stat-loading">Loading...</p>
          ) : (
            <p className="stat-number">{stats.team}</p>
          )}
        </div>
        <div className="stat-card">
          <h3>Gallery Items</h3>
          {isLoading ? (
            <p className="stat-loading">Loading...</p>
          ) : (
            <p className="stat-number">{stats.gallery}</p>
          )}
        </div>
      </div>
      
      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="action-buttons">
          <button onClick={() => navigate('/admin/events')}>
            Manage Events
          </button>
          <button onClick={() => navigate('/admin/team')}>
            Manage Team
          </button>
          <button onClick={() => navigate('/admin/gallery')}>
            Manage Gallery
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;