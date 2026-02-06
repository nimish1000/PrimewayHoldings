import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Header.css';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <nav className="navbar">
        <div className="container">
          <div className="nav-wrapper">
            <Link to="/" className="logo" onClick={closeMenu}>
              <i className="fas fa-chart-line"></i>
              <span>PrimeWay<strong>Holdings</strong></span>
            </Link>
            <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
              <li>
                <Link to="/" className="nav-link" onClick={closeMenu}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="nav-link" onClick={closeMenu}>
                  About
                </Link>
              </li>
              <li>
                <Link to="/blog" className="nav-link" onClick={closeMenu}>
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="nav-link" onClick={closeMenu}>
                  Contact
                </Link>
              </li>
            </ul>
            <div
              className={`hamburger ${isMenuOpen ? 'active' : ''}`}
              onClick={toggleMenu}
            >
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
