import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './AdminLayout.css';

const AdminLayout = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <h2>Admin Panel</h2>
        </div>
        <nav className="admin-nav">
          <NavLink to="/admin/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>
            Dashboard
          </NavLink>
          <NavLink to="/admin/events" className={({ isActive }) => isActive ? 'active' : ''}>
            Manage Events
          </NavLink>
          <NavLink to="/admin/team" className={({ isActive }) => isActive ? 'active' : ''}>
            Manage Team
          </NavLink>
          <NavLink to="/admin/gallery" className={({ isActive }) => isActive ? 'active' : ''}>
            Manage Gallery
          </NavLink>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </nav>
      </aside>
      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;