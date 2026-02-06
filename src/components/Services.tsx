import React from 'react';
import '../styles/Services.css';

interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
}

const Services: React.FC = () => {
  const services: Service[] = [
    {
      id: 'wealth',
      icon: 'fas fa-wallet',
      title: 'Wealth Management',
      description: 'Personalized wealth strategies designed to grow and protect your assets with professional expertise.',
    },
    {
      id: 'portfolio',
      icon: 'fas fa-chart-pie',
      title: 'Portfolio Advisory',
      description: 'Strategic portfolio construction with diversification across multiple asset classes and markets.',
    },
    {
      id: 'investment',
      icon: 'fas fa-briefcase',
      title: 'Investment Planning',
      description: 'Comprehensive planning services to achieve your financial goals with clear roadmaps and milestones.',
    },
    {
      id: 'consulting',
      icon: 'fas fa-handshake',
      title: 'Consulting Services',
      description: 'Expert consultation on market trends, risk management, and optimal investment opportunities.',
    },
    {
      id: 'education',
      icon: 'fas fa-graduation-cap',
      title: 'Financial Education',
      description: 'Empowering clients with knowledge through workshops, webinars, and personalized training sessions.',
    },
    {
      id: 'risk',
      icon: 'fas fa-shield-alt',
      title: 'Risk Management',
      description: 'Sophisticated risk assessment and mitigation strategies to protect your investment portfolio.',
    },
  ];

  return (
    <section className="services">
      <div className="container">
        <div className="section-header">
          <h2>
            Our <span className="gradient-text">Services</span>
          </h2>
          <p>Comprehensive solutions tailored to your investment needs</p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">
                <i className={service.icon}></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href={`#${service.id}`} className="service-link">
                Learn More <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
