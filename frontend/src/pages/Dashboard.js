import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Calendar, CheckCircle, XCircle, TrendingUp } from 'lucide-react';
import { dashboardAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';
import './Dashboard.css';

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await dashboardAPI.getStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
      toast.error('Failed to load dashboard statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading dashboard..." />;
  }

  return (
    <div className="dashboard fade-in">
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Welcome to HRMS Lite - Overview of your workforce</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card stat-card-blue">
          <div className="stat-icon">
            <Users size={32} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Total Employees</p>
            <h2 className="stat-value">{stats?.total_employees || 0}</h2>
          </div>
          <Link to="/employees" className="stat-link">
            View All →
          </Link>
        </div>

        <div className="stat-card stat-card-purple">
          <div className="stat-icon">
            <Calendar size={32} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Total Attendance Records</p>
            <h2 className="stat-value">{stats?.total_attendance_records || 0}</h2>
          </div>
          <Link to="/attendance" className="stat-link">
            View Records →
          </Link>
        </div>

        <div className="stat-card stat-card-green">
          <div className="stat-icon">
            <CheckCircle size={32} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Present Today</p>
            <h2 className="stat-value">{stats?.present_today || 0}</h2>
          </div>
        </div>

        <div className="stat-card stat-card-red">
          <div className="stat-icon">
            <XCircle size={32} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Absent Today</p>
            <h2 className="stat-value">{stats?.absent_today || 0}</h2>
          </div>
        </div>
      </div>

      <div className="dashboard-actions">
        <div className="action-card">
          <div className="action-icon">
            <Users size={40} />
          </div>
          <div className="action-content">
            <h3 className="action-title">Manage Employees</h3>
            <p className="action-description">
              Add, view, and manage employee records. Keep your workforce data up to date.
            </p>
            <Link to="/employees" className="btn btn-primary">
              Go to Employees
            </Link>
          </div>
        </div>

        <div className="action-card">
          <div className="action-icon">
            <Calendar size={40} />
          </div>
          <div className="action-content">
            <h3 className="action-title">Track Attendance</h3>
            <p className="action-description">
              Mark daily attendance and view attendance history for all employees.
            </p>
            <Link to="/attendance" className="btn btn-primary">
              Go to Attendance
            </Link>
          </div>
        </div>
      </div>

      <div className="info-section">
        <TrendingUp size={24} />
        <div>
          <h3>Quick Insights</h3>
          <p>
            {stats?.total_employees === 0 
              ? "Get started by adding your first employee." 
              : `You have ${stats?.total_employees} employee${stats?.total_employees !== 1 ? 's' : ''} in the system. ${stats?.present_today > 0 ? `${stats?.present_today} marked present today.` : 'No attendance marked for today yet.'}`
            }
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
