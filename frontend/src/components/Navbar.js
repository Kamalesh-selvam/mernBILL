// Navigation Header Component
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/navbar.css';

const Navbar = () => {
  const { isAuthenticated, user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          💳 Billing App
        </Link>

        <div className="navbar-menu">
          {isAuthenticated ? (
            <>
              <span className="user-info">
                {user?.name} ({user?.role})
              </span>

              {isAdmin && (
                <>
                  <Link to="/dashboard" className="nav-link">
                    Dashboard
                  </Link>
                  <Link to="/products" className="nav-link">
                    Products
                  </Link>
                  <Link to="/reports" className="nav-link">
                    Reports
                  </Link>
                </>
              )}

              {!isAdmin && (
                <Link to="/billing" className="nav-link">
                  Billing
                </Link>
              )}

              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Login
              </Link>
              <Link to="/signup" className="nav-link">
                Signup
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
