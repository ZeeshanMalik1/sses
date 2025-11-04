import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/UserAuthContext';
import '../styles/Nav.css';

function Nav() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };
  return (
    <div className="mainContainer">
      <div className={`navContainer ${open ? 'navContainer--open' : ''}`}>
        <a href="/"><img src="/logo.png" alt="Logo" className="logo" /></a>

        <button
          className={`nav-toggle ${open ? 'open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          <span className="hamburger" />
        </button>

        <ul className={`navigation ${open ? 'navigation--open' : ''}`} onClick={() => setOpen(false)}>
          <li><NavLink to="/" end className={({isActive}) => isActive ? 'active' : ''}>Home</NavLink></li>
          <li><NavLink to="/events" className={({isActive}) => isActive ? 'active' : ''}>Events</NavLink></li>
          <li><NavLink to="/gallery" className={({isActive}) => isActive ? 'active' : ''}>Gallery</NavLink></li>
          <li><NavLink to="/team" className={({isActive}) => isActive ? 'active' : ''}>Team</NavLink></li>
          <li><NavLink to="/contact" className={({isActive}) => isActive ? 'active' : ''}>Contact</NavLink></li>
          {user ? (
            <li className="auth-buttons">
              <button onClick={handleLogout} className="auth-btn logout-btn">
                Logout
              </button>
            </li>
          ) : (
            <li className="auth-buttons">
              <NavLink to="/login" className="auth-btn login-btn">
                Login
              </NavLink>
              <NavLink to="/register" className="auth-btn signup-btn">
                Sign Up
              </NavLink>
            </li>
          )}
        </ul>
      </div>

      {/* backdrop for mobile when sidebar is open */}
      {open && <div className="nav-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />}
    </div>
  );
}

export default Nav;
