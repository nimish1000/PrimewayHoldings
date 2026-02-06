import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>About Us</h4>
            <p>
              PrimeWayHoldings is a premier investment firm dedicated to delivering exceptional returns and financial security for our clients.
            </p>
            <div className="social-links">
              <a href="#" className="social-icon">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li>
                <a href="#wealth">Wealth Management</a>
              </li>
              <li>
                <a href="#portfolio">Portfolio Advisory</a>
              </li>
              <li>
                <a href="#investment">Investment Planning</a>
              </li>
              <li>
                <a href="#risk">Risk Management</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <p>
              <i className="fas fa-map-marker-alt"></i> 123 Finance Boulevard, NY 10001
            </p>
            <p>
              <i className="fas fa-phone"></i> +1 (555) 123-4567
            </p>
            <p>
              <i className="fas fa-envelope"></i> support@primewayholdings.online
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} PrimeWayHoldings. All rights reserved.</p>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#cookies">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
