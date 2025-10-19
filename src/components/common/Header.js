import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  const user = (() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (!storedUser) return null;
      return JSON.parse(storedUser);
    } catch (error) {
      console.error('Error parsing user from localStorage:', error);
      // Clear invalid data from localStorage
      localStorage.removeItem('user');
      return null;
    }
  })();

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <header className="header">
      <nav className="nav">
        <Link to="/" className="logo">E-Commerce</Link>
        <div className="nav-links">
          <Link to="/products" className="nav-link">Produits</Link>
          <Link to="/cart" className="nav-link">Panier</Link>
          <Link to="/orders" className="nav-link">Commandes</Link>
          {user?.role === 'admin' && (
            <Link to="/admin-dashboard" className="nav-link">Admin</Link>
          )}
        </div>
        <div className="auth-buttons">
          {user ? (
            <div className="user-menu">
              <span className="user-name">{user.username}</span>
              <button onClick={handleLogout} className="auth-button logout">
                Déconnexion
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="auth-button login">Connexion</Link>
              <Link to="/register" className="auth-button register">Inscription</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;