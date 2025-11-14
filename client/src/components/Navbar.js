import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FaLeaf, FaHome, FaChartLine, FaTrophy, FaUser, FaSignOutAlt, FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={() => setMobileMenuOpen(false)}>
          <FaLeaf className="logo-icon" />
          <span>Carbon Tracker</span>
        </Link>
        
        <button className="mobile-menu-toggle" onClick={toggleMobileMenu} aria-label="Toggle menu">
          {mobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className={`navbar-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <Link to="/" className="navbar-link" onClick={() => setMobileMenuOpen(false)}>
            <FaHome className="nav-icon" />
            <span>Home</span>
          </Link>
          {isAuthenticated && (
            <>
              <Link to="/tracker" className="navbar-link" onClick={() => setMobileMenuOpen(false)}>
                <FaChartLine className="nav-icon" />
                <span>Tracker</span>
              </Link>
              <Link to="/leaderboard" className="navbar-link" onClick={() => setMobileMenuOpen(false)}>
                <FaTrophy className="nav-icon" />
                <span>Leaderboard</span>
              </Link>
            </>
          )}
          {isAuthenticated ? (
            <div className="navbar-user">
              <div className="navbar-user-info">
                <FaUser className="user-icon" />
                <span className="navbar-username">{user?.name}</span>
              </div>
              <button onClick={handleLogout} className="btn btn-secondary btn-logout">
                <FaSignOutAlt />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary" onClick={() => setMobileMenuOpen(false)}>
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
