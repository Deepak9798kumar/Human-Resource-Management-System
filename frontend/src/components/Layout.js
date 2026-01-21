import React from 'react';
import { NavLink } from 'react-router-dom';
import { Users, Calendar, LayoutDashboard } from 'lucide-react';
import './Layout.css';

function Layout({ children }) {
  return (
    <div className="layout">
      <nav className="navbar">
        <div className="container">
          <div className="navbar-content">
            <div className="navbar-brand">
              <Users size={28} />
              <span>HRMS Lite</span>
            </div>
            <div className="navbar-menu">
              <NavLink to="/dashboard" className="nav-link">
                <LayoutDashboard size={18} />
                Dashboard
              </NavLink>
              <NavLink to="/employees" className="nav-link">
                <Users size={18} />
                Employees
              </NavLink>
              <NavLink to="/attendance" className="nav-link">
                <Calendar size={18} />
                Attendance
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
      <main className="main-content">
        <div className="container">
          {children}
        </div>
      </main>
    </div>
  );
}

export default Layout;
