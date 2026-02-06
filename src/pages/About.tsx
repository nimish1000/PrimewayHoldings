import React from 'react';
import '../styles/Pages.css';

const About: React.FC = () => {
  return (
    <div className="page about-page">
      <section className="page-header">
        <div className="container">
          <h1>About Us</h1>
          <p>Learn more about PrimeWayHoldings and our commitment to your financial success</p>
        </div>
      </section>

      <section className="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>Committed to Your Success</h2>
              <p>
                With over a decade of experience in financial investments and wealth management, PrimeWayHoldings has established itself as a trusted partner for investors seeking growth and stability. Our team of expert advisors is dedicated to understanding your unique financial goals and creating personalized strategies to achieve them.
              </p>
              <p style={{ marginTop: '1rem' }}>
                We believe in transparent operations, continuous innovation, and a customer-centric approach that puts your interests first. Our commitment to excellence has earned the trust of over 500 clients managing billions in assets.
              </p>
              <ul className="about-list">
                <li>
                  <i className="fas fa-check-circle"></i> Expert Financial Advisory
                </li>
                <li>
                  <i className="fas fa-check-circle"></i> Diversified Investment Portfolio
                </li>
                <li>
                  <i className="fas fa-check-circle"></i> Transparent Operations
                </li>
                <li>
                  <i className="fas fa-check-circle"></i> Customer-Centric Approach
                </li>
              </ul>
            </div>
            <div className="about-stats">
              <div className="stat-card">
                <h4>500+</h4>
                <p>Active Clients</p>
              </div>
              <div className="stat-card">
                <h4>$2B+</h4>
                <p>Assets Managed</p>
              </div>
              <div className="stat-card">
                <h4>25%</h4>
                <p>Average Growth</p>
              </div>
              <div className="stat-card">
                <h4>15+</h4>
                <p>Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="team">
        <div className="container">
          <div className="section-header">
            <h2>
              Our <span className="gradient-text">Team</span>
            </h2>
            <p>Experienced professionals dedicated to your financial success</p>
          </div>
          <div className="team-grid">
            {[
              { name: 'John Mitchell', role: 'Chief Investment Officer', icon: 'fas fa-user-tie' },
              { name: 'Sarah Anderson', role: 'Senior Wealth Manager', icon: 'fas fa-user-tie' },
              { name: 'Michael Chen', role: 'Portfolio Strategist', icon: 'fas fa-user-tie' },
              { name: 'Emily Rodriguez', role: 'Risk Management Expert', icon: 'fas fa-user-tie' },
            ].map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-avatar">
                  <i className={member.icon}></i>
                </div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="our-values">
        <div className="container">
          <div className="section-header">
            <h2>Our Values</h2>
            <p>Guiding principles that define our company culture</p>
          </div>
          <div className="values-grid">
            {[
              {
                icon: 'fas fa-handshake',
                title: 'Integrity',
                description: 'We conduct business with the highest ethical standards and transparency.',
              },
              {
                icon: 'fas fa-target',
                title: 'Excellence',
                description: 'We strive for excellence in every aspect of our operations and services.',
              },
              {
                icon: 'fas fa-lightbulb',
                title: 'Innovation',
                description: 'We embrace innovation to provide cutting-edge financial solutions.',
              },
              {
                icon: 'fas fa-users',
                title: 'Client Focus',
                description: 'Our clients success is our ultimate measure of success.',
              },
            ].map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">
                  <i className={value.icon}></i>
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
