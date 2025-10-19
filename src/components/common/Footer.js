import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>À propos</h3>
          <p>Notre e-commerce est votre destination pour des produits de qualité à des prix compétitifs.</p>
        </div>
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: contact@ecommerce.com</p>
          <p>Téléphone: +33 1 23 45 67 89</p>
        </div>
        <div className="footer-section">
          <h3>Suivez-nous</h3>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">Facebook</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">Twitter</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">Instagram</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} E-Commerce. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;